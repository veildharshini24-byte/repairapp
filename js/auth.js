// Authentication module for RepairNow

let currentUser = null;

function initAuth() {
  const saved = sessionStorage.getItem('repairnow_user');
  if (saved) {
    currentUser = JSON.parse(saved);
    return true;
  }
  return false;
}

function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById('login-email').value.trim();
  const password = document.getElementById('login-password').value.trim();
  
  if (!email || !password) {
    showToast('Please fill in all fields', 'error');
    return;
  }

  if (email === 'admin@repairnow.com' && password === 'admin123') {
    currentUser = { name: 'Admin', email, role: 'admin', avatar: 'AD' };
  } else if (email === 'tech@repairnow.com') {
    const tech = TECHNICIANS[0];
    currentUser = { name: tech.name, email, role: 'technician', avatar: tech.avatar, techId: tech.id };
  } else {
    currentUser = { name: email.split('@')[0].replace(/[^a-zA-Z]/g, ' ').replace(/\b\w/g, c => c.toUpperCase()), email, role: 'user', avatar: getInitials(email.split('@')[0]) };
  }

  sessionStorage.setItem('repairnow_user', JSON.stringify(currentUser));
  showToast(`Welcome back, ${currentUser.name}!`, 'success');
  
  // Clear sensitive data
  document.getElementById('login-password').value = '';
  
  // "Close" login page by replacing history state
  const target = currentUser.role === 'admin' ? 'admin' : (currentUser.role === 'technician' ? 'tech-dashboard' : 'home');
  navigateTo(target, {}, true);
}

function handleRegister(e) {
  e.preventDefault();
  const name = document.getElementById('reg-name').value.trim();
  const email = document.getElementById('reg-email').value.trim();
  const phone = document.getElementById('reg-phone').value.trim();
  const password = document.getElementById('reg-password').value.trim();
  const roleEls = document.querySelectorAll('.role-option');
  let role = 'user';
  roleEls.forEach(el => { if (el.classList.contains('active')) role = el.dataset.role; });

  if (!name || !email || !password) {
    showToast('Please fill in all required fields', 'error');
    return;
  }

  currentUser = { name, email, phone, role, avatar: getInitials(name) };

  if (role === 'technician') {
    currentUser.techId = TECHNICIANS.length + 1;
    TECHNICIANS.push({
      id: currentUser.techId, name, specialty: 'Electrician', category: 'electrician',
      rating: 0, reviews: 0, experience: 0, price: 399, location: 'New',
      bio: 'New technician on RepairNow', avatar: getInitials(name), verified: false,
      phone: phone || '', skills: [], completedJobs: 0, approved: false
    });
  }

  sessionStorage.setItem('repairnow_user', JSON.stringify(currentUser));
  showToast(`Welcome to RepairNow, ${name}!`, 'success');

  // Clear sensitive data
  document.getElementById('reg-password').value = '';
  
  const target = role === 'technician' ? 'tech-dashboard' : 'home';
  navigateTo(target, {}, true);
}

function logout() {
  currentUser = null;
  sessionStorage.removeItem('repairnow_user');
  showToast('Logged out successfully', 'info');
  navigateTo('welcome');
}

function setupAuthListeners() {
  document.getElementById('login-form')?.addEventListener('submit', handleLogin);
  document.getElementById('register-form')?.addEventListener('submit', handleRegister);

  document.querySelectorAll('.auth-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const target = tab.dataset.tab;
      document.getElementById('login-form-container').style.display = target === 'login' ? 'block' : 'none';
      document.getElementById('register-form-container').style.display = target === 'register' ? 'block' : 'none';
    });
  });

  document.querySelectorAll('.role-option').forEach(opt => {
    opt.addEventListener('click', () => {
      document.querySelectorAll('.role-option').forEach(o => o.classList.remove('active'));
      opt.classList.add('active');
    });
  });
}
