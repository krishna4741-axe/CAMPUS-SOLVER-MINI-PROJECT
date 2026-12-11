/*
 * Campus Solver - Spring Boot backend (single file): admin login + student email verification
 *
 * Dependencies (start.spring.io, Java 17+, Maven): Spring Web, Java Mail Sender
 * Put this file in src/main/java/com/campus/solver/ and run: mvn spring-boot:run
 *
 * src/main/resources/application.properties:
 *   campus.admin.username=admin
 *   campus.admin.password=CHANGE_ME_NOW
 *   campus.admin.invite-code=CHANGE_ME_INVITE   # secret needed to register a new admin
 *   campus.student-domain=              # optional, e.g. @college.edu (empty = any email)
 *   spring.mail.host=smtp.gmail.com
 *   spring.mail.port=587
 *   spring.mail.username=your-sender@gmail.com
 *   spring.mail.password=YOUR_APP_PASSWORD   # Gmail app password, never your real password
 *   spring.mail.properties.mail.smtp.auth=true
 *   spring.mail.properties.mail.smtp.starttls.enable=true
 *
 * Endpoints (all POST, JSON, under /api/auth):
 *   /admin-register {username,password,inviteCode} -> {message}
 *   /admin-login  {username,password}  -> {token}
 *   /send-otp     {email}              -> {message}
 *   /verify-otp   {email,otp}          -> {message}
 */
package com.campus.solver;

import java.security.MessageDigest;
import java.security.SecureRandom;
import java.security.spec.KeySpec;
import java.util.Base64;
import javax.crypto.SecretKeyFactory;
import javax.crypto.spec.PBEKeySpec;
import java.time.Instant;
import java.util.Map;
import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.web.bind.annotation.*;

@SpringBootApplication
public class CampusSolverApplication {
    public static void main(String[] args) {
        SpringApplication.run(CampusSolverApplication.class, args);
    }
}

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*") // restrict to your site's origin in production
class AuthController {

    private record Otp(String code, Instant expires, Instant sentAt, int attempts) {}

    private final Map<String, Otp> otps = new ConcurrentHashMap<>();
    private final Map<String, Instant> adminTokens = new ConcurrentHashMap<>();
    // Registered admins (username -> salt + password hash). In memory: cleared when the server restarts.
    private record Admin(byte[] salt, byte[] hash) {}
    private final Map<String, Admin> admins = new ConcurrentHashMap<>();
    private final SecureRandom random = new SecureRandom();
    private final JavaMailSender mailer;

    @Value("${campus.admin.username}") private String adminUser;
    @Value("${campus.admin.password}") private String adminPass;
    @Value("${campus.admin.invite-code}") private String inviteCode;
    @Value("${campus.student-domain:}") private String studentDomain;
    @Value("${spring.mail.username:noreply@campus.local}") private String from;

    AuthController(JavaMailSender mailer) { this.mailer = mailer; }

    private static ResponseEntity<Map<String, String>> reply(HttpStatus s, String msg) {
        return ResponseEntity.status(s).body(Map.of("message", msg));
    }

    private static boolean same(String a, String b) {
        return MessageDigest.isEqual(a.getBytes(), b.getBytes());
    }

    private static byte[] hash(String password, byte[] salt) {
        try {
            KeySpec spec = new PBEKeySpec(password.toCharArray(), salt, 120_000, 256);
            return SecretKeyFactory.getInstance("PBKDF2WithHmacSHA256").generateSecret(spec).getEncoded();
        } catch (Exception e) {
            throw new IllegalStateException(e);
        }
    }

    @PostMapping("/admin-register")
    ResponseEntity<Map<String, String>> adminRegister(@RequestBody Map<String, String> body) {
        String u = body.getOrDefault("username", "").trim().toLowerCase();
        String p = body.getOrDefault("password", "");
        String code = body.getOrDefault("inviteCode", "");
        if (!same(code, inviteCode)) {
            return reply(HttpStatus.FORBIDDEN, "The invite code is not correct.");
        }
        if (!u.matches("^[a-z0-9_.-]{3,30}$")) {
            return reply(HttpStatus.BAD_REQUEST, "Username must be 3-30 letters, numbers, dots, dashes or underscores.");
        }
        if (p.length() < 8) {
            return reply(HttpStatus.BAD_REQUEST, "Password must be at least 8 characters.");
        }
        byte[] salt = new byte[16];
        random.nextBytes(salt);
        if (u.equalsIgnoreCase(adminUser) || admins.putIfAbsent(u, new Admin(salt, hash(p, salt))) != null) {
            return reply(HttpStatus.CONFLICT, "That username is taken.");
        }
        return reply(HttpStatus.CREATED, "Admin account created.");
    }

    private boolean authenticate(String u, String p) {
        if (same(u, adminUser) & same(p, adminPass)) return true;
        Admin a = admins.get(u.trim().toLowerCase());
        return a != null && MessageDigest.isEqual(a.hash(), hash(p, a.salt()));
    }

    @PostMapping("/admin-login")
    ResponseEntity<Map<String, String>> adminLogin(@RequestBody Map<String, String> body) {
        String u = body.getOrDefault("username", ""), p = body.getOrDefault("password", "");
        if (!authenticate(u, p)) {
            return reply(HttpStatus.UNAUTHORIZED, "Wrong username or password.");
        }
        String token = UUID.randomUUID().toString();
        adminTokens.put(token, Instant.now().plusSeconds(8 * 3600));
        return ResponseEntity.ok(Map.of("token", token));
    }

    // Use this from other controllers to protect admin-only endpoints.
    boolean isAdmin(String token) {
        Instant exp = token == null ? null : adminTokens.get(token);
        return exp != null && exp.isAfter(Instant.now());
    }

    @PostMapping("/send-otp")
    ResponseEntity<Map<String, String>> sendOtp(@RequestBody Map<String, String> body) {
        String email = body.getOrDefault("email", "").trim().toLowerCase();
        if (!email.matches("^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$")) {
            return reply(HttpStatus.BAD_REQUEST, "Enter a valid email address.");
        }
        if (!studentDomain.isBlank() && !email.endsWith(studentDomain.toLowerCase())) {
            return reply(HttpStatus.BAD_REQUEST, "Use your college email (" + studentDomain + ").");
        }
        Otp old = otps.get(email);
        if (old != null && old.sentAt().plusSeconds(30).isAfter(Instant.now())) {
            return reply(HttpStatus.TOO_MANY_REQUESTS, "Wait 30 seconds before asking for another code.");
        }
        String code = String.format("%06d", random.nextInt(1_000_000));
        try {
            SimpleMailMessage m = new SimpleMailMessage();
            m.setFrom(from);
            m.setTo(email);
            m.setSubject("Your CampusSolver verification code");
            m.setText("Your code is " + code + ". It expires in 5 minutes.");
            mailer.send(m);
        } catch (Exception e) {
            return reply(HttpStatus.BAD_GATEWAY, "Could not send the email. Check the mail settings.");
        }
        otps.put(email, new Otp(code, Instant.now().plusSeconds(300), Instant.now(), 0));
        return reply(HttpStatus.OK, "Code sent.");
    }

    @PostMapping("/verify-otp")
    ResponseEntity<Map<String, String>> verifyOtp(@RequestBody Map<String, String> body) {
        String email = body.getOrDefault("email", "").trim().toLowerCase();
        String code = body.getOrDefault("otp", "").trim();
        Otp o = otps.get(email);
        if (o == null || o.expires().isBefore(Instant.now())) {
            otps.remove(email);
            return reply(HttpStatus.BAD_REQUEST, "The code expired. Ask for a new one.");
        }
        if (o.attempts() >= 5) {
            otps.remove(email);
            return reply(HttpStatus.TOO_MANY_REQUESTS, "Too many wrong tries. Ask for a new code.");
        }
        if (!same(code, o.code())) {
            otps.put(email, new Otp(o.code(), o.expires(), o.sentAt(), o.attempts() + 1));
            return reply(HttpStatus.BAD_REQUEST, "That code is not correct.");
        }
        otps.remove(email);
        return reply(HttpStatus.OK, "Email verified.");
    }
}
