<!DOCTYPE html>
<html>
<head>
<title>CampusSolver</title>
<meta name="viewport" content="width=device-width, initial-scale=1">

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Segoe UI', Arial, sans-serif;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
}

/* NAV */
.nav {
  background: #1e3a8a;
  color: white;
  padding: 20px;
  text-align: center;
  font-size: 24px;
  font-weight: bold;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
}

/* PAGES */
.page {
  display: none;
  padding: 40px 20px;
  min-height: calc(100vh - 70px);
}

.active {
  display: block;
}

/* WELCOME PAGE */
.welcome-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: calc(100vh - 150px);
  text-align: center;
}

.welcome-title {
  font-size: 48px;
  color: white;
  margin-bottom: 20px;
  text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
}

.welcome-subtitle {
  font-size: 20px;
  color: rgba(255,255,255,0.9);
  margin-bottom: 40px;
}

.welcome-btn {
  padding: 15px 50px;
  font-size: 18px;
  background: #2563eb;
  color: white;
  border: none;
  border-radius: 30px;
  cursor: pointer;
  transition: all 0.3s;
  box-shadow: 0 4px 15px rgba(37, 99, 235, 0.4);
}

.welcome-btn:hover {
  background: #1d4ed8;
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(37, 99, 235, 0.5);
}

/* BLOCKS */
.blocks {
  display: flex;
  justify-content: center;
  gap: 40px;
  margin-top: 80px;
  flex-wrap: wrap;
}

.block {
  width: 220px;
  height: 180px;
  background: white;
  color: #1e3a8a;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border-radius: 15px;
  cursor: pointer;
  font-size: 20px;
  font-weight: bold;
  transition: all 0.3s;
  box-shadow: 0 10px 30px rgba(0,0,0,0.2);
}

.block:hover {
  transform: translateY(-10px);
  box-shadow: 0 15px 40px rgba(0,0,0,0.3);
}

.block-icon {
  font-size: 50px;
  margin-bottom: 15px;
}

/* USER CATEGORY BLOCKS */
.category-blocks {
  display: flex;
  justify-content: center;
  gap: 30px;
  margin-top: 60px;
  flex-wrap: wrap;
}

.category-block {
  width: 200px;
  height: 200px;
  background: white;
  color: #1e3a8a;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border-radius: 15px;
  cursor: pointer;
  font-size: 18px;
  font-weight: bold;
  transition: all 0.3s;
  box-shadow: 0 8px 25px rgba(0,0,0,0.2);
}

.category-block:hover {
  transform: translateY(-8px);
  background: #2563eb;
  color: white;
}

.category-icon {
  font-size: 45px;
  margin-bottom: 15px;
}

/* PAGE HEADER */
.page-header {
  text-align: center;
  color: white;
  margin-bottom: 30px;
}

.page-header h2 {
  font-size: 32px;
  margin-bottom: 10px;
}

.page-header p {
  font-size: 16px;
  opacity: 0.9;
}

/* BACK BUTTON */
.back-btn {
  padding: 10px 25px;
  background: rgba(255,255,255,0.2);
  color: white;
  border: 2px solid white;
  border-radius: 25px;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.3s;
  margin-bottom: 20px;
}

.back-btn:hover {
  background: white;
  color: #1e3a8a;
}

/* PROBLEM LIST */
.problem-container {
  max-width: 800px;
  margin: 0 auto;
  background: white;
  border-radius: 15px;
  padding: 30px;
  box-shadow: 0 10px 40px rgba(0,0,0,0.2);
}

.problem-title {
  color: #1e3a8a;
  margin-bottom: 20px;
  font-size: 24px;
  border-bottom: 2px solid #eee;
  padding-bottom: 10px;
}

.problem-list {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 25px;
}

.problem-btn {
  padding: 12px 20px;
  background: #f0f4ff;
  color: #1e3a8a;
  border: 2px solid #2563eb;
  border-radius: 25px;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.3s;
}

.problem-btn:hover, .problem-btn.selected {
  background: #2563eb;
  color: white;
}

.custom-problem {
  width: 100%;
  padding: 15px;
  border: 2px solid #ddd;
  border-radius: 10px;
  font-size: 14px;
  resize: vertical;
  min-height: 100px;
  margin-bottom: 15px;
}

.custom-problem:focus {
  outline: none;
  border-color: #2563eb;
}

.submit-btn {
  width: 100%;
  padding: 15px;
  background: #10b981;
  color: white;
  border: none;
  border-radius: 10px;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s;
}

.submit-btn:hover {
  background: #059669;
}

/* ADMIN PANEL */
.admin-container {
  max-width: 1000px;
  margin: 0 auto;
}

.filter-bar {
  display: flex;
  gap: 15px;
  margin-bottom: 20px;
  flex-wrap: wrap;
  justify-content: center;
}

.filter-btn {
  padding: 10px 20px;
  background: white;
  color: #1e3a8a;
  border: none;
  border-radius: 25px;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.3s;
}

.filter-btn:hover, .filter-btn.active {
  background: #1e3a8a;
  color: white;
}

.complaint-card {
  background: white;
  border-radius: 15px;
  padding: 20px;
  margin-bottom: 15px;
  box-shadow: 0 5px 20px rgba(0,0,0,0.1);
}

.complaint-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
}

.complaint-category {
  display: inline-block;
  padding: 5px 15px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: bold;
  text-transform: uppercase;
}

.category-teaching {
  background: #dbeafe;
  color: #1e40af;
}

.category-it {
  background: #fef3c7;
  color: #92400e;
}

.category-cleaning {
  background: #d1fae5;
  color: #065f46;
}

.complaint-issue {
  font-size: 18px;
  font-weight: bold;
  color: #1e3a8a;
  margin-bottom: 10px;
}

.complaint-desc {
  color: #666;
  margin-bottom: 15px;
  line-height: 1.5;
}

.complaint-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-top: 1px solid #eee;
  padding-top: 15px;
}

.complaint-date {
  color: #999;
  font-size: 13px;
}

.status-badge {
  padding: 8px 20px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: bold;
  text-transform: uppercase;
}

.status-pending {
  background: #fef3c7;
  color: #92400e;
}

.status-processing {
  background: #dbeafe;
  color: #1e40af;
}

.status-resolved {
  background: #d1fae5;
  color: #065f46;
}

.status-select {
  padding: 8px 15px;
  border: 2px solid #ddd;
  border-radius: 8px;
  font-size: 13px;
  cursor: pointer;
}

/* EMPTY STATE */
.empty-state {
  text-align: center;
  padding: 60px 20px;
  color: #999;
}

.empty-state-icon {
  font-size: 60px;
  margin-bottom: 20px;
}

/* SUCCESS MESSAGE */
.success-message {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background: white;
  padding: 40px;
  border-radius: 15px;
  text-align: center;
  box-shadow: 0 20px 60px rgba(0,0,0,0.3);
  z-index: 1000;
  display: none;
}

.success-icon {
  font-size: 60px;
  color: #10b981;
  margin-bottom: 20px;
}

.overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0,0,0,0.5);
  z-index: 999;
  display: none;
}

/* LOGIN / VERIFY (new) */
.auth-box {
  max-width: 420px;
  margin: 0 auto;
  background: white;
  border-radius: 15px;
  padding: 30px;
  box-shadow: 0 10px 40px rgba(0,0,0,0.2);
}

.auth-box label {
  display: block;
  color: #1e3a8a;
  font-weight: bold;
  font-size: 14px;
  margin: 12px 0 6px;
}

.auth-box input {
  width: 100%;
  padding: 12px;
  border: 2px solid #ddd;
  border-radius: 10px;
  font-size: 15px;
}

.auth-box input:focus {
  outline: none;
  border-color: #2563eb;
}

.auth-box .submit-btn {
  margin-top: 20px;
}

.auth-msg {
  margin-top: 14px;
  font-size: 14px;
  min-height: 20px;
  color: #666;
}

.auth-msg.error { color: #dc2626; }
.auth-msg.ok { color: #059669; }

.logout-btn {
  float: right;
}
</style>
</head>

<body>

<div class="nav">🎓 CampusSolver</div>

<!-- WELCOME PAGE -->
<div id="page-welcome" class="page active">
  <div class="welcome-container">
    <div class="welcome-title">Welcome to CampusSolver</div>
    <p class="welcome-subtitle">Your one-stop solution for campus complaint management</p>
    <button class="welcome-btn" onclick="showPage('role-select')">Get Started →</button>
  </div>
</div>

<!-- ROLE SELECT PAGE -->
<div id="page-role-select" class="page">
  <div class="page-header">
    <h2>Select Your Role</h2>
    <p>Choose how you want to access the system</p>
  </div>
  <div class="blocks">
    <div class="block" onclick="showPage('admin')">
      <div class="block-icon">👨‍💼</div>
      Admin
    </div>
    <div class="block" onclick="showPage('user-category')">
      <div class="block-icon">👤</div>
      User
    </div>
  </div>
</div>

<!-- ADMIN LOGIN PAGE (new) -->
<div id="page-admin-login" class="page">
  <button class="back-btn" onclick="showPage('role-select')">← Back</button>
  <div class="page-header">
    <h2>👨‍💼 Admin Login</h2>
    <p>Sign in to manage complaints</p>
  </div>
  <div class="auth-box">
    <label for="adm-user">Username</label>
    <input id="adm-user" autocomplete="username">
    <label for="adm-pass">Password</label>
    <input id="adm-pass" type="password" autocomplete="current-password">
    <button class="submit-btn" onclick="adminLogin()">Login</button>
    <div class="auth-msg" id="adm-msg"></div>
  </div>
</div>

<!-- STUDENT EMAIL VERIFICATION PAGE (new) -->
<div id="page-student-verify" class="page">
  <button class="back-btn" onclick="showPage('role-select')">← Back</button>
  <div class="page-header">
    <h2>📧 Verify Your Email</h2>
    <p>We will send a 6-digit code to confirm it is you</p>
  </div>
  <div class="auth-box">
    <label for="stu-email">College email</label>
    <input id="stu-email" type="email" placeholder="name@college.edu" autocomplete="email">
    <button class="submit-btn" onclick="sendOtp()">Send Code</button>
    <div id="otp-step" style="display:none">
      <label for="stu-otp">Enter the 6-digit code</label>
      <input id="stu-otp" inputmode="numeric" maxlength="6">
      <button class="submit-btn" onclick="verifyOtp()">Verify</button>
    </div>
    <div class="auth-msg" id="stu-msg"></div>
  </div>
</div>

<!-- USER CATEGORY PAGE -->
<div id="page-user-category" class="page">
  <button class="back-btn" onclick="showPage('role-select')">← Back</button>
  <div class="page-header">
    <h2>Select Your Department</h2>
    <p>Choose your work category to raise a complaint</p>
  </div>
  <div class="category-blocks">
    <div class="category-block" onclick="openComplaintPage('Teaching')">
      <div class="category-icon">📚</div>
      Teaching Staff
    </div>
    <div class="category-block" onclick="openComplaintPage('IT')">
      <div class="category-icon">💻</div>
      IT Staff
    </div>
    <div class="category-block" onclick="openComplaintPage('Cleaning')">
      <div class="category-icon">🧹</div>
      Cleaning Staff
    </div>
  </div>
</div>

<!-- TEACHING COMPLAINT PAGE -->
<div id="page-teaching" class="page">
  <button class="back-btn" onclick="showPage('user-category')">← Back</button>
  <div class="page-header">
    <h2>📚 Teaching Staff Complaints</h2>
    <p>Select a problem or describe your issue</p>
  </div>
  <div class="problem-container">
    <h3 class="problem-title">Common Issues</h3>
    <div class="problem-list" id="teaching-problems"></div>
    
    <h3 class="problem-title">Describe Your Problem</h3>
    <textarea class="custom-problem" id="teaching-desc" placeholder="Type your problem here in detail..."></textarea>
    <button class="submit-btn" onclick="submitComplaint('Teaching')">Submit Complaint</button>
  </div>
</div>

<!-- IT COMPLAINT PAGE -->
<div id="page-it" class="page">
  <button class="back-btn" onclick="showPage('user-category')">← Back</button>
  <div class="page-header">
    <h2>💻 IT Staff Complaints</h2>
    <p>Select a problem or describe your issue</p>
  </div>
  <div class="problem-container">
    <h3 class="problem-title">Common Issues</h3>
    <div class="problem-list" id="it-problems"></div>
    
    <h3 class="problem-title">Describe Your Problem</h3>
    <textarea class="custom-problem" id="it-desc" placeholder="Type your problem here in detail..."></textarea>
    <button class="submit-btn" onclick="submitComplaint('IT')">Submit Complaint</button>
  </div>
</div>

<!-- CLEANING COMPLAINT PAGE -->
<div id="page-cleaning" class="page">
  <button class="back-btn" onclick="showPage('user-category')">← Back</button>
  <div class="page-header">
    <h2>🧹 Cleaning Staff Complaints</h2>
    <p>Select a problem or describe your issue</p>
  </div>
  <div class="problem-container">
    <h3 class="problem-title">Common Issues</h3>
    <div class="problem-list" id="cleaning-problems"></div>
    
    <h3 class="problem-title">Describe Your Problem</h3>
    <textarea class="custom-problem" id="cleaning-desc" placeholder="Type your problem here in detail..."></textarea>
    <button class="submit-btn" onclick="submitComplaint('Cleaning')">Submit Complaint</button>
  </div>
</div>

<!-- ADMIN PAGE -->
<div id="page-admin" class="page">
  <button class="back-btn" onclick="showPage('role-select')">← Back</button>
  <button class="back-btn logout-btn" onclick="adminLogout()">Logout</button>
  <div class="page-header">
    <h2>👨‍💼 Admin Dashboard</h2>
    <p>View and manage all complaints</p>
  </div>
  <div class="admin-container">
    <div class="filter-bar">
      <button class="filter-btn active" onclick="filterComplaints('all', this)">All</button>
      <button class="filter-btn" onclick="filterComplaints('Teaching', this)">📚 Teaching</button>
      <button class="filter-btn" onclick="filterComplaints('IT', this)">💻 IT</button>
      <button class="filter-btn" onclick="filterComplaints('Cleaning', this)">🧹 Cleaning</button>
      <button class="filter-btn" onclick="filterComplaints('Pending', this)">⏳ Pending</button>
      <button class="filter-btn" onclick="filterComplaints('Processing', this)">🔄 Processing</button>
      <button class="filter-btn" onclick="filterComplaints('Resolved', this)">✅ Resolved</button>
    </div>
    <div id="complaints-list"></div>
  </div>
</div>

<!-- SUCCESS MESSAGE OVERLAY -->
<div class="overlay" id="overlay"></div>
<div class="success-message" id="success-message">
  <div class="success-icon">✅</div>
  <h2 style="color:#1e3a8a; margin-bottom:10px;">Complaint Submitted!</h2>
  <p style="color:#666; margin-bottom:20px;">Your complaint has been registered successfully.</p>
  <button class="submit-btn" style="width:auto; padding:12px 30px;" onclick="closeSuccess()">OK</button>
</div>

<script>
// ---------- Backend settings ----------
// Spring Boot server. If it cannot be reached, the page runs in demo mode.
const API = "http://localhost:8080/api/auth";
let adminToken = null;      // set after a successful admin login
let verifiedEmail = null;   // set after a successful email verification
let demoOtp = null;         // only used in demo mode

// Data Storage
let complaints = [];
let selectedProblems = {
  Teaching: [],
  IT: [],
  Cleaning: []
};

// Problem Lists for Each Category
const problemData = {
  Teaching: [
    "Projector Not Working",
    "AC Not Working",
    "Classroom Not Clean",
    "Furniture Damaged",
    "Whiteboard Markers Needed",
    "Mic/Speaker Issues",
    "Lights Not Working",
    "Fan Not Working",
    "Window/Door Broken",
    "Internet Not Working"
  ],
  IT: [
    "Computer Not Starting",
    "Software Installation Needed",
    "Network/WiFi Issue",
    "Printer Not Working",
    "Password Reset Required",
    "System Running Slow",
    "Virus/Malware Issue",
    "Hardware Replacement Needed",
    "Server Down",
    "Email Issues"
  ],
  Cleaning: [
    "Equipment Needed",
    "Tools Broken",
    "Tools Damaged",
    "Cleaning Supplies Shortage",
    "Protective Gear Needed",
    "Cart/Trolley Damaged",
    "Vacuum Cleaner Not Working",
    "Mop/Bucket Needed",
    "Uniform Required",
    "Safety Equipment Needed"
  ]
};

// Show Page Function (admin and user pages are now guarded)
function showPage(pageId) {
  if (pageId === 'admin' && !adminToken) pageId = 'admin-login';
  if (pageId === 'user-category' && !verifiedEmail) pageId = 'student-verify';

  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-' + pageId).classList.add('active');
  
  if (pageId === 'admin') {
    renderAdminComplaints();
  }
}

// ---------- Admin login ----------
function setMsg(id, text, type) {
  const el = document.getElementById(id);
  el.textContent = text;
  el.className = 'auth-msg ' + (type || '');
}

async function post(path, body) {
  const r = await fetch(API + path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });
  const data = await r.json().catch(() => ({}));
  return { ok: r.ok, data };
}

async function adminLogin() {
  const username = document.getElementById('adm-user').value.trim();
  const password = document.getElementById('adm-pass').value;
  if (!username || !password) return setMsg('adm-msg', 'Enter your username and password.', 'error');
  try {
    const res = await post('/admin-login', { username, password });
    if (!res.ok) return setMsg('adm-msg', res.data.message || 'Wrong username or password.', 'error');
    adminToken = res.data.token;
  } catch (e) {
    // Demo mode: server not running. Demo login is admin / admin123.
    if (username !== 'admin' || password !== 'admin123') {
      return setMsg('adm-msg', 'Server not found (demo mode). Use admin / admin123.', 'error');
    }
    adminToken = 'demo';
  }
  document.getElementById('adm-pass').value = '';
  setMsg('adm-msg', '');
  showPage('admin');
}

function adminLogout() {
  adminToken = null;
  showPage('role-select');
}

// ---------- Student email verification ----------
async function sendOtp() {
  const email = document.getElementById('stu-email').value.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setMsg('stu-msg', 'Enter a valid email address.', 'error');
  try {
    const res = await post('/send-otp', { email });
    if (!res.ok) return setMsg('stu-msg', res.data.message || 'Could not send the code.', 'error');
    demoOtp = null;
    setMsg('stu-msg', 'Code sent. Check your inbox (it expires in 5 minutes).', 'ok');
  } catch (e) {
    // Demo mode: no server, so no email can be sent. Show the code here instead.
    demoOtp = String(Math.floor(100000 + Math.random() * 900000));
    setMsg('stu-msg', 'Demo mode: no email is sent. Your code is ' + demoOtp, 'ok');
  }
  document.getElementById('otp-step').style.display = 'block';
}

async function verifyOtp() {
  const email = document.getElementById('stu-email').value.trim().toLowerCase();
  const otp = document.getElementById('stu-otp').value.trim();
  if (!/^\d{6}$/.test(otp)) return setMsg('stu-msg', 'The code has 6 digits.', 'error');
  if (demoOtp) {
    if (otp !== demoOtp) return setMsg('stu-msg', 'That code is not correct.', 'error');
  } else {
    try {
      const res = await post('/verify-otp', { email, otp });
      if (!res.ok) return setMsg('stu-msg', res.data.message || 'That code is not correct.', 'error');
    } catch (e) {
      return setMsg('stu-msg', 'Could not reach the server. Try again.', 'error');
    }
  }
  verifiedEmail = email;
  document.getElementById('stu-otp').value = '';
  setMsg('stu-msg', '');
  showPage('user-category');
}

// Open Complaint Page
function openComplaintPage(category) {
  showPage(category.toLowerCase());
  renderProblems(category);
}

// Render Problem Buttons
function renderProblems(category) {
  const container = document.getElementById(category.toLowerCase() + '-problems');
  container.innerHTML = problemData[category].map(problem => 
    `<button class="problem-btn" onclick="toggleProblem('${category}', '${problem}', this)">${problem}</button>`
  ).join('');
}

// Toggle Problem Selection
function toggleProblem(category, problem, btn) {
  const index = selectedProblems[category].indexOf(problem);
  if (index > -1) {
    selectedProblems[category].push(problem);
    btn.classList.add('selected');
  }
}

// Submit Complaint
function submitComplaint(category) {
  const desc = document.getElementById(category.toLowerCase() + '-desc').value;
  const problems = selectedProblems[category];
  
  if (problems.length === 0 && desc.trim() === '') {
    alert('Please select at least one problem or describe your issue.');
    return;
  }
  
  const complaint = {
    id: Date.now(),
    category: category,
    issues: [...problems],
    description: desc,
    email: verifiedEmail,
    status: 'Pending',
    date: new Date().toLocaleString()
  };
  
  complaints.push(complaint);
  
  // Reset form
  selectedProblems[category] = [];
  document.getElementById(category.toLowerCase() + '-desc').value = '';
  document.querySelectorAll('#page-' + category.toLowerCase() + ' .problem-btn').forEach(btn => {
    btn.classList.remove('selected');
  });
  
  // Show success message
  document.getElementById('overlay').style.display = 'block';
  document.getElementById('success-message').style.display = 'block';
}

// Close Success Message
function closeSuccess() {
  document.getElementById('overlay').style.display = 'none';
  document.getElementById('success-message').style.display = 'none';
  showPage('user-category');
}

// Render Admin Complaints
function renderAdminComplaints(filter = 'all') {
  const container = document.getElementById('complaints-list');
  
  let filtered = complaints;
  if (filter !== 'all') {
    filtered = complaints.filter(c => 
      c.category === filter || c.status === filter
    );
  }
  
  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">📭</div>
        <h3>No Complaints Found</h3>
        <p>There are no complaints matching your filter.</p>
      </div>
    `;
    return;
  }
  
  container.innerHTML = filtered.map(c => `
    <div class="complaint-card">
      <div class="complaint-header">
        <span class="complaint-category category-${c.category.toLowerCase()}">${getCategoryIcon(c.category)} ${c.category}</span>
        <span class="complaint-date">📅 ${c.date}</span>
      </div>
      <div class="complaint-issue">${c.issues.length > 0 ? c.issues.join(', ') : 'Custom Issue'}</div>
      <div class="complaint-desc">${c.description || 'No additional description provided.'}</div>
      ${c.email ? `<div class="complaint-date" style="margin-bottom:10px">✉️ ${c.email}</div>` : ''}
      <div class="complaint-footer">
        <span class="status-badge status-${c.status.toLowerCase()}">${getStatusIcon(c.status)} ${c.status}</span>
        <select class="status-select" onchange="updateStatus(${c.id}, this.value)">
          <option value="Pending" ${c.status === 'Pending' ? 'selected' : ''}>⏳ Pending</option>
          <option value="Processing" ${c.status === 'Processing' ? 'selected' : ''}>🔄 Processing</option>
          <option value="Resolved" ${c.status === 'Resolved' ? 'selected' : ''}>✅ Resolved</option>
        </select>
      </div>
    </div>
  `).join('');
}

// Get Category Icon
function getCategoryIcon(category) {
  const icons = { Teaching: '📚', IT: '💻', Cleaning: '🧹' };
  return icons[category] || '📋';
}

// Get Status Icon
function getStatusIcon(status) {
  const icons = { Pending: '⏳', Processing: '🔄', Resolved: '✅' };
  return icons[status] || '📋';
}

// Update Status
function updateStatus(id, newStatus) {
  const complaint = complaints.find(c => c.id === id);
  if (complaint) {
    complaint.status = newStatus;
    renderAdminComplaints();
  }
}

// Filter Complaint
function filterComplaints(filter, btn) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderAdminComplaints(filter);
}

// Initialize with sample data
complaints = [
  {
    id: 1,
    category: 'Teaching',
    issues: ['Projector Not Working', 'AC Not Working'],
    description: 'The projector in Room 101 has been malfunctioning for the past week.',
    status: 'Pending',
    date: '1/15/2025, 10:30:00 AM'
  },
  {
    id: 2,
    category: 'IT',
    issues: ['Network/WiFi Issue'],
    description: 'WiFi connectivity is very poor in the server room area.',
    status: 'Processing',
    date: '1/14/2025, 2:15:00 PM'
  },
  {
    id: 3,
    category: 'Cleaning',
    issues: ['Equipment Needed', 'Tools Broken'],
    description: 'Need new mops and the vacuum cleaner is broken.',
    status: 'Resolved',
    date: '1/13/2025, 9:00:00 AM'
  }
];
</script>

</body>
</html>
