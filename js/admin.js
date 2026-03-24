// Admin panel module for RepairNow

let activeAdminTab = 'users';

function renderAdminPanel() {
  const container = document.getElementById('admin-screen');
  if (!container) return;
  container.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;padding:12px 0;margin-bottom:20px">
      <div>
        <p style="color:var(--text-muted);font-size:0.85rem">Admin Panel</p>
        <h2>RepairNow</h2>
      </div>
      <button class="btn-icon" onclick="logout()">⏻</button>
    </div>
    <div class="stats-grid animate-in">
      <div class="stat-card"><div class="stat-value">${ANALYTICS.totalBookings}</div><div class="stat-label">Total Bookings</div></div>
      <div class="stat-card"><div class="stat-value">${ANALYTICS.activeUsers}</div><div class="stat-label">Active Users</div></div>
      <div class="stat-card"><div class="stat-value">${ANALYTICS.totalTechnicians}</div><div class="stat-label">Technicians</div></div>
      <div class="stat-card"><div class="stat-value">${ANALYTICS.revenue}</div><div class="stat-label">Revenue</div></div>
    </div>
    <div class="admin-tabs animate-in delay-1" id="admin-tabs">
      <button class="admin-tab ${activeAdminTab==='users'?'active':''}" onclick="switchAdminTab('users')">Users</button>
      <button class="admin-tab ${activeAdminTab==='technicians'?'active':''}" onclick="switchAdminTab('technicians')">Technicians</button>
      <button class="admin-tab ${activeAdminTab==='bookings'?'active':''}" onclick="switchAdminTab('bookings')">Bookings</button>
      <button class="admin-tab ${activeAdminTab==='analytics'?'active':''}" onclick="switchAdminTab('analytics')">Analytics</button>
      <button class="admin-tab ${activeAdminTab==='complaints'?'active':''}" onclick="switchAdminTab('complaints')">Complaints</button>
    </div>
    <div id="admin-tab-content" class="animate-in delay-2"></div>
  `;
  renderAdminTabContent();
}

function switchAdminTab(tab) {
  activeAdminTab = tab;
  document.querySelectorAll('.admin-tab').forEach(t => t.classList.toggle('active', t.textContent.toLowerCase() === tab));
  renderAdminTabContent();
}

function renderAdminTabContent() {
  const container = document.getElementById('admin-tab-content');
  if (!container) return;

  switch (activeAdminTab) {
    case 'users':
      container.innerHTML = `
        <h3 style="margin-bottom:12px">Manage Users</h3>
        ${ADMIN_USERS.map(u => `
          <div class="card-sm card" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center">
            <div style="display:flex;gap:12px;align-items:center">
              <div class="review-avatar">${getInitials(u.name)}</div>
              <div>
                <h4 style="font-size:0.88rem">${u.name}</h4>
                <p style="font-size:0.75rem;color:var(--text-muted)">${u.email} · ${u.bookings} bookings</p>
              </div>
            </div>
            <span class="badge ${u.status==='active'?'badge-completed':'badge-rejected'}">${u.status}</span>
          </div>
        `).join('')}
      `;
      break;

    case 'technicians':
      container.innerHTML = `
        <h3 style="margin-bottom:12px">Manage Technicians</h3>
        ${TECHNICIANS.map(t => `
          <div class="card-sm card" style="margin-bottom:10px">
            <div style="display:flex;justify-content:space-between;align-items:start">
              <div style="display:flex;gap:12px;align-items:center">
                <div class="tech-avatar" style="width:44px;height:44px;font-size:0.9rem;border-radius:12px">${t.avatar}</div>
                <div>
                  <h4 style="font-size:0.88rem">${t.name}</h4>
                  <p style="font-size:0.75rem;color:var(--accent)">${t.specialty} · ${t.experience}yr exp</p>
                  <p style="font-size:0.72rem;color:var(--text-muted)">${t.completedJobs} jobs · ⭐ ${t.rating}</p>
                </div>
              </div>
              <div style="display:flex;gap:6px;align-items:center">
                ${t.approved ? `<span class="badge badge-completed">Approved</span>` : `
                  <button class="btn btn-success btn-sm" onclick="approveTech(${t.id})" style="padding:6px 12px;font-size:0.75rem">Approve</button>
                  <button class="btn btn-danger btn-sm" onclick="rejectTech(${t.id})" style="padding:6px 12px;font-size:0.75rem">Reject</button>
                `}
              </div>
            </div>
          </div>
        `).join('')}
      `;
      break;

    case 'bookings':
      container.innerHTML = `
        <h3 style="margin-bottom:12px">All Bookings</h3>
        ${BOOKINGS.map(b => `
          <div class="card-sm card" style="margin-bottom:10px">
            <div style="display:flex;justify-content:space-between;align-items:start">
              <div>
                <h4 style="font-size:0.88rem">${b.service}</h4>
                <p style="font-size:0.75rem;color:var(--text-muted)">${b.userName} → ${b.techName}</p>
                <p style="font-size:0.72rem;color:var(--text-muted)">${formatDate(b.date)} · ${b.time} · ${formatPrice(b.price)}</p>
              </div>
              ${getStatusBadge(b.status)}
            </div>
          </div>
        `).join('')}
      `;
      break;

    case 'analytics':
      container.innerHTML = `
        <h3 style="margin-bottom:12px">Service Analytics</h3>
        <div class="chart-container">
          <h4 style="margin-bottom:12px;font-size:0.9rem">Monthly Bookings</h4>
          <canvas id="bookings-chart"></canvas>
        </div>
        <div class="chart-container">
          <h4 style="margin-bottom:12px;font-size:0.9rem">Category Breakdown</h4>
          <div style="display:flex;flex-direction:column;gap:12px">
            ${Object.entries(ANALYTICS.categoryBreakdown).map(([cat, pct]) => `
              <div>
                <div style="display:flex;justify-content:space-between;font-size:0.85rem;margin-bottom:6px">
                  <span>${getCategoryIcon(cat.toLowerCase())} ${cat}</span><span style="font-weight:600">${pct}%</span>
                </div>
                <div style="height:8px;background:var(--bg-glass);border-radius:4px;overflow:hidden">
                  <div style="height:100%;width:${pct}%;background:linear-gradient(90deg,var(--accent),var(--cta));border-radius:4px;transition:width 1s ease"></div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
      setTimeout(drawBookingsChart, 100);
      break;

    case 'complaints':
      container.innerHTML = `
        <h3 style="margin-bottom:12px">Customer Complaints</h3>
        ${ADMIN_COMPLAINTS.map(c => `
          <div class="complaint-card">
            <div class="complaint-header">
              <div>
                <h4 style="font-size:0.88rem">${c.subject}</h4>
                <p style="font-size:0.72rem;color:var(--text-muted)">${c.user} → ${c.tech} · ${c.date}</p>
              </div>
              <span class="badge ${c.status==='open'?'badge-pending':'badge-completed'}">${c.status}</span>
            </div>
            <p>${c.text}</p>
            ${c.status === 'open' ? `<button class="btn btn-sm btn-outline" style="margin-top:10px" onclick="resolveComplaint(${c.id})">Mark Resolved</button>` : ''}
          </div>
        `).join('')}
      `;
      break;
  }
}

function approveTech(id) {
  const t = TECHNICIANS.find(t => t.id === id);
  if (t) { t.approved = true; t.verified = true; showToast(`${t.name} approved!`, 'success'); renderAdminPanel(); }
}

function rejectTech(id) {
  const t = TECHNICIANS.find(t => t.id === id);
  if (t) { t.approved = false; showToast(`${t.name} registration rejected`, 'info'); renderAdminPanel(); }
}

function resolveComplaint(id) {
  const c = ADMIN_COMPLAINTS.find(c => c.id === id);
  if (c) { c.status = 'resolved'; showToast('Complaint resolved', 'success'); renderAdminTabContent(); }
}

function drawBookingsChart() {
  const canvas = document.getElementById('bookings-chart');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const data = ANALYTICS.monthlyBookings;
  const max = Math.max(...data);
  const w = canvas.parentElement.clientWidth - 40;
  const h = 200;
  canvas.width = w; canvas.height = h;
  
  const barWidth = (w - 40) / data.length - 6;
  const months = ['J','F','M','A','M','J','J','A','S','O','N','D'];
  
  ctx.clearRect(0, 0, w, h);
  data.forEach((val, i) => {
    const barH = (val / max) * (h - 40);
    const x = 20 + i * ((w - 40) / data.length);
    const y = h - 30 - barH;
    
    const gradient = ctx.createLinearGradient(x, y, x, h - 30);
    gradient.addColorStop(0, '#4361ee');
    gradient.addColorStop(1, '#ff6b35');
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.roundRect(x, y, barWidth, barH, 4);
    ctx.fill();
    
    ctx.fillStyle = '#9a9ab0';
    ctx.font = '10px Inter';
    ctx.textAlign = 'center';
    ctx.fillText(months[i], x + barWidth / 2, h - 12);
  });
}
