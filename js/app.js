// Main application router for RepairNow

let currentScreen = 'welcome';

function navigateTo(screen, params = {}, replace = false) {
  currentScreen = screen;
  
  // Strictly follow user's requested display logic
  document.querySelectorAll('.screen').forEach(function(s) {
    s.style.display = 'none';
    s.classList.remove('active');
  });

  const target = document.getElementById(screen + '-screen');
  if (target) {
    target.style.display = 'flex';
    target.classList.add('active');
    
    // Maintain premium animations as an enhancement
    target.style.animation = 'none';
    target.offsetHeight;
    target.style.animation = 'fadeSlideUp 0.4s ease';
  }

  // Strictly follow user's requested bottom-nav logic
  const nav = document.getElementById('bottom-nav');
  if (nav) {
    if (screen === 'welcome' || screen === 'auth') {
      nav.style.display = 'none';
    } else {
      nav.style.display = 'flex';
    }
  }

  // Enhancement: History API for better UX (as requested earlier)
  const url = `#${screen}`;
  if (replace) history.replaceState({ screen }, '', url);
  else history.pushState({ screen }, '', url);

  // Update navigation UI state
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  const navMap = { 'home': 'nav-home', 'search': 'nav-search', 'bookings': 'nav-bookings', 'chat': 'nav-chat', 'profile-menu': 'nav-profile' };
  const navId = navMap[screen];
  if (navId) document.getElementById(navId)?.classList.add('active');

  // Render dynamic screens
  if (screen === 'home') renderHome();
  if (screen === 'search') renderSearch();
  if (screen === 'bookings') renderBookings();
  if (screen === 'chat') renderChat();
  if (screen === 'tech-dashboard') renderTechDashboard();
  if (screen === 'admin') renderAdminPanel();
  if (screen === 'profile-menu') renderProfileMenu();

  window.scrollTo(0, 0);
}

// Handle browser back button
window.addEventListener('popstate', (e) => {
  if (e.state && e.state.screen) {
    navigateTo(e.state.screen, {}, true);
  }
});

// Strictly follow user's requested initialization
document.addEventListener("DOMContentLoaded", function() {
  setupAuthListeners();
  if (initAuth()) {
    const target = currentUser.role === 'admin' ? 'admin' : (currentUser.role === 'technician' ? 'tech-dashboard' : 'home');
    navigateTo(target, {}, true);
  } else {
    navigateTo("welcome");
  }
});

function renderHome() {
  const container = document.getElementById('home-content');
  if (!container) return;
  const name = currentUser?.name || 'User';
  const activeBookings = BOOKINGS.filter(b => b.status !== 'completed' && b.status !== 'rejected');
  const topTechs = [...TECHNICIANS].filter(t => t.approved).sort((a, b) => b.rating - a.rating).slice(0, 5);

  container.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0 20px">
      <div>
        <p style="color:var(--text-muted);font-size:14px;margin-bottom:4px">Hello, ${name}</p>
        <h1 style="font-size:24px">What do you need<br>fixed today?</h1>
      </div>
      <div style="position:relative;cursor:pointer" onclick="navigateTo('profile-menu')">
        <div class="tech-avatar" style="width:48px;height:48px;font-size:1.2rem;border-radius:16px">${currentUser?.avatar || '👤'}</div>
      </div>
    </div>

    <div class="search-bar animate-in" onclick="navigateTo('search')" style="cursor:pointer">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
      <input type="text" placeholder="Search for services..." readonly style="cursor:pointer">
    </div>

    <div class="section-header animate-in delay-1"><h3>Services</h3></div>
    <div class="category-grid animate-in delay-1">
      <div class="category-card" onclick="searchByCategory('electrician')">
        <div class="cat-icon electrician" style="font-size:24px">⚡</div>
        <h4 style="margin-top:8px">Electrician</h4>
      </div>
      <div class="category-card" onclick="searchByCategory('plumber')">
        <div class="cat-icon plumber" style="font-size:24px">🚰</div>
        <h4 style="margin-top:8px">Plumber</h4>
      </div>
      <div class="category-card" onclick="searchByCategory('carpenter')">
        <div class="cat-icon carpenter" style="font-size:24px">🪚</div>
        <h4 style="margin-top:8px">Carpenter</h4>
      </div>
      <div class="category-card" onclick="searchByCategory('appliance')">
        <div class="cat-icon appliance" style="font-size:24px">❄️</div>
        <h4 style="margin-top:8px">AC Repair</h4>
      </div>
    </div>

    ${activeBookings.length > 0 ? `
      <div class="section-header animate-in delay-2"><h3>Active Bookings</h3><a onclick="navigateTo('bookings')">View All →</a></div>
      ${activeBookings.slice(0, 2).map(b => `
        <div class="booking-card animate-in delay-2" onclick="openBookingDetail(${b.id})">
          <div class="booking-card-header">
            <div><h4>${b.service}</h4><p style="font-size:0.8rem;color:var(--accent)">${b.techName}</p></div>
            ${getStatusBadge(b.status)}
          </div>
          <div class="booking-meta"><span>📅 ${formatDate(b.date)}</span><span>🕐 ${b.time}</span></div>
        </div>
      `).join('')}
    ` : ''}

    <div class="section-header animate-in delay-3"><h3>Featured Technicians</h3><a onclick="navigateTo('search')" style="font-size:14px">See All →</a></div>
    <div class="scroll-h animate-in delay-3" style="padding-bottom:12px">
      ${topTechs.map(t => `
        <div class="card" style="min-width:260px;padding:16px;">
          <div style="display:flex;gap:12px;align-items:center;margin-bottom:12px" onclick="openProfile(${t.id})" style="cursor:pointer">
            <div class="tech-avatar" style="width:56px;height:56px;font-size:1.2rem;border-radius:16px">${t.avatar}</div>
            <div><h4 style="font-size:16px;margin-bottom:4px">${t.name}</h4><div style="display:flex;align-items:center;gap:4px;font-size:12px;color:var(--text-secondary)">⭐ ${t.rating} · ${t.specialty}</div></div>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:16px">
            <span style="font-size:16px;font-weight:700;color:var(--text)">${formatPrice(t.price)}/hr</span>
            <button class="btn btn-primary" style="padding:8px 16px;font-size:14px" onclick="openBooking(${t.id})">Book</button>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

let searchCategory = 'all';
let searchQuery = '';
let searchSort = 'rating';

function searchByCategory(cat) {
  searchCategory = cat;
  navigateTo('search');
}

function renderSearch() {
  const container = document.getElementById('search-content');
  if (!container) return;

  let techs = TECHNICIANS.filter(t => t.approved);
  if (searchCategory !== 'all') techs = techs.filter(t => t.category === searchCategory);
  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    techs = techs.filter(t => t.name.toLowerCase().includes(q) || t.specialty.toLowerCase().includes(q) || t.skills.some(s => s.toLowerCase().includes(q)));
  }
  if (searchSort === 'rating') techs.sort((a, b) => b.rating - a.rating);
  else if (searchSort === 'price-low') techs.sort((a, b) => a.price - b.price);
  else if (searchSort === 'price-high') techs.sort((a, b) => b.price - a.price);

  container.innerHTML = `
    <div class="top-bar"><h2 style="text-align:left">Find Technicians</h2></div>
    <div class="search-bar">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
      <input type="text" id="search-input" placeholder="Search by name, skill..." value="${searchQuery}" oninput="handleSearch(this.value)">
    </div>
    <div class="filter-chips">
      <div class="chip ${searchSort==='rating'?'active':''}" onclick="sortTechs('rating')">⭐ Rating</div>
      <div class="chip ${searchSort.includes('price')?'active':''}" onclick="sortTechs('price-low')">💰 Price</div>
      <div class="chip" onclick="showToast('Location services disabled', 'error')">📍 Distance</div>
      <div class="chip" onclick="searchCategory='all';renderSearch()">🔄 Reset</div>
    </div>
    <p style="font-size:14px;color:var(--text-muted);margin-bottom:12px">${techs.length} technicians found</p>
    ${techs.map(t => `
      <div class="tech-card" onclick="openProfile(${t.id})">
        <div class="tech-avatar">${t.avatar}</div>
        <div class="tech-info" style="flex:1">
          <h4 style="font-size:16px">${t.name} ${t.verified ? '<span style="color:var(--accent);font-size:12px">✓</span>' : ''}</h4>
          <p class="tech-specialty" style="font-size:12px">${t.specialty}</p>
          <div class="tech-meta" style="font-size:12px">
            ⭐ <span>${t.rating}</span> <span>·</span> <span>${t.location}</span>
          </div>
        </div>
        <div style="display:flex;flex-direction:column;align-items:flex-end;gap:8px">
          <div class="tech-price" style="font-size:16px;font-weight:700">${formatPrice(t.price)}/hr</div>
          <button class="btn btn-primary" style="padding:6px 16px;font-size:12px;border-radius:8px" onclick="event.stopPropagation(); openBooking(${t.id})">Book</button>
        </div>
      </div>
    `).join('')}
  `;
}

const handleSearch = debounce((val) => { searchQuery = val; renderSearch(); }, 300);
function filterCategory(cat) { searchCategory = cat; renderSearch(); }
function sortTechs(sort) { searchSort = sort; renderSearch(); }

function openProfile(techId) {
  selectedTechId = techId;
  const tech = TECHNICIANS.find(t => t.id === techId);
  if (!tech) return;
  const reviews = REVIEWS_DATA[techId] || [];

  const container = document.getElementById('profile-screen');
  container.innerHTML = `
    <div class="top-bar">
      <button class="back-btn" onclick="navigateTo('search')">←</button>
      <h2>Profile</h2>
      <button class="btn-icon" style="background:transparent;border:none;color:var(--text);width:auto;height:auto" onclick="this.innerHTML=this.innerHTML==='❤️'?'🤍':'❤️';showToast(this.innerHTML==='❤️'?'Added to Favorites':'Removed from Favorites', 'success')">🤍</button>
    </div>
    <div class="profile-header animate-in">
      <div class="profile-avatar">${tech.avatar}</div>
      <h2>${tech.name} ${tech.verified ? '<span style="color:var(--accent);font-size:0.8rem">✓ Verified</span>' : ''}</h2>
      <p class="specialty">${tech.specialty} · ${tech.experience} years exp.</p>
      <div class="profile-stats">
        <div class="profile-stat"><div class="val">${tech.rating}</div><div class="lbl">Rating</div></div>
        <div class="profile-stat"><div class="val">${tech.completedJobs}</div><div class="lbl">Jobs</div></div>
        <div class="profile-stat"><div class="val">${tech.reviews}</div><div class="lbl">Reviews</div></div>
      </div>
    </div>
    <div class="divider"></div>
    <div class="animate-in delay-1">
      <h3 style="margin-bottom:8px">About</h3>
      <p style="font-size:0.88rem;color:var(--text-secondary);line-height:1.6">${tech.bio}</p>
    </div>
    <div class="animate-in delay-2" style="margin-top:20px">
      <h3 style="margin-bottom:10px">Skills</h3>
      <div style="display:flex;flex-wrap:wrap;gap:8px">
        ${tech.skills.map(s => `<span class="chip active" style="cursor:default">${s}</span>`).join('')}
      </div>
    </div>
    <div class="animate-in delay-3" style="margin-top:20px;padding-bottom:100px">
      <div class="section-header"><h3>Reviews (${reviews.length})</h3></div>
      ${reviews.length > 0 ? reviews.map(r => `
        <div class="review-card">
          <div class="review-header">
            <div class="review-avatar">${r.avatar}</div>
            <div><div class="name">${r.user}</div>${renderStars(r.rating)}</div>
            <div class="date">${r.date}</div>
          </div>
          <p>${r.text}</p>
        </div>
      `).join('') : '<p style="color:var(--text-muted);font-size:0.85rem">No reviews yet</p>'}
    </div>
    
    <div style="position:fixed;bottom:0;left:0;right:0;max-width:900px;margin:auto;padding:20px;background:linear-gradient(transparent, var(--bg) 20%);z-index:50" class="animate-in delay-4">
      <div style="display:flex;gap:12px;width:100%">
        <button class="btn btn-outline" style="flex:1;background:var(--bg)" onclick="navigateTo('chat')">💬 Chat</button>
        <button class="btn btn-primary" style="flex:2" onclick="openBooking(${tech.id})">Book Now · ${formatPrice(tech.price)}</button>
      </div>
    </div>
  `;
  navigateTo('profile');
}

function renderProfileMenu() {
  const container = document.getElementById('profile-menu-content');
  if (!container) return;
  const user = currentUser || { name: 'Guest', email: '', role: 'user', avatar: 'G' };

  container.innerHTML = `
    <div class="profile-header animate-in">
      <div class="profile-avatar">${user.avatar}</div>
      <h2>${user.name}</h2>
      <p style="color:var(--text-muted);font-size:0.88rem">${user.email}</p>
      <span class="badge badge-accepted" style="margin-top:8px">${user.role}</span>
    </div>
    <div class="divider"></div>
    <div class="animate-in delay-1">
      ${[
        { icon: '📋', label: 'My Bookings', action: "navigateTo('bookings')" },
        { icon: '💳', label: 'Payment Methods', action: "showToast('Payment settings coming soon','info')" },
        { icon: '📍', label: 'Saved Addresses', action: "showToast('Address management coming soon','info')" },
        { icon: '🔔', label: 'Notifications', action: "showToast('Notification settings coming soon','info')" },
        { icon: '🛡️', label: 'Privacy & Security', action: "showToast('Privacy settings coming soon','info')" },
        { icon: '❓', label: 'Help & Support', action: "showToast('Support ticket submitted','success')" }
      ].map(item => `
        <div class="card-sm" style="display:flex;align-items:center;gap:14px;padding:16px;margin-bottom:8px;cursor:pointer;background:var(--bg-glass);border:1px solid var(--border);border-radius:var(--radius);transition:var(--transition)" onclick="${item.action}" onmouseenter="this.style.borderColor='var(--accent)'" onmouseleave="this.style.borderColor='var(--border)'">
          <span style="font-size:1.3rem">${item.icon}</span>
          <span style="font-weight:500">${item.label}</span>
          <span style="margin-left:auto;color:var(--text-muted)">→</span>
        </div>
      `).join('')}
    </div>
    <button class="btn btn-outline btn-full animate-in delay-2" style="margin-top:20px;color:var(--danger);border-color:var(--danger)" onclick="logout()">
      Log Out
    </button>
  `;
}

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
  setupAuthListeners();
  if (initAuth()) {
    if (currentUser.role === 'admin') navigateTo('admin');
    else if (currentUser.role === 'technician') navigateTo('tech-dashboard');
    else navigateTo('home');
  } else {
    navigateTo('welcome');
  }
});
