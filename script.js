// ---------- Backend settings ----------
// Spring Boot server. If it cannot be reached, the page runs in demo mode.
const API = "http://localhost:8080/api/auth";
let adminToken = null;      // set after a successful admin login
let verifiedEmail = null;   // set after a successful email verification
let demoOtp = null;         // only used in demo mode
let demoAdmins = {};        // demo mode only: registered admins (username -> password)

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
    if (!(username === 'admin' && password === 'admin123') && demoAdmins[username.toLowerCase()] !== password) {
      return setMsg('adm-msg', 'Server not found (demo mode). Use admin / admin123 or a demo account you registered.', 'error');
    }
    adminToken = 'demo';
  }
  document.getElementById('adm-pass').value = '';
  setMsg('adm-msg', '');
  showPage('admin');
}

async function adminRegister() {
  const username = document.getElementById('reg-user').value.trim();
  const password = document.getElementById('reg-pass').value;
  const confirm = document.getElementById('reg-pass2').value;
  const inviteCode = document.getElementById('reg-code').value.trim();
  if (!/^[A-Za-z0-9_.-]{3,30}$/.test(username)) return setMsg('reg-msg', 'Username must be 3-30 letters, numbers, dots, dashes or underscores.', 'error');
  if (password.length < 8) return setMsg('reg-msg', 'Password must be at least 8 characters.', 'error');
  if (password !== confirm) return setMsg('reg-msg', 'The two passwords do not match.', 'error');
  if (!inviteCode) return setMsg('reg-msg', 'Enter the admin invite code.', 'error');
  try {
    const res = await post('/admin-register', { username, password, inviteCode });
    if (!res.ok) return setMsg('reg-msg', res.data.message || 'Could not create the account.', 'error');
  } catch (e) {
    // Demo mode: no server. The demo invite code is CAMPUS-DEMO; accounts last until the page reloads.
    if (inviteCode !== 'CAMPUS-DEMO') return setMsg('reg-msg', 'Server not found (demo mode). Use invite code CAMPUS-DEMO.', 'error');
    if (username.toLowerCase() === 'admin' || demoAdmins[username.toLowerCase()]) return setMsg('reg-msg', 'That username is taken.', 'error');
    demoAdmins[username.toLowerCase()] = password;
  }
  ['reg-user', 'reg-pass', 'reg-pass2', 'reg-code'].forEach(id => document.getElementById(id).value = '');
  setMsg('reg-msg', '');
  showPage('admin-login');
  setMsg('adm-msg', 'Account created. Log in below.', 'ok');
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
    selectedProblems[category].splice(index, 1);
    btn.classList.remove('selected');
  } else {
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
