// Technician dashboard module for RepairNow

function renderTechDashboard() {
  const container = document.getElementById('tech-dashboard-screen');
  if (!container) return;
  const techId = currentUser?.techId || 1;
  const tech = TECHNICIANS.find(t => t.id === techId) || TECHNICIANS[0];
  const techBookings = BOOKINGS.filter(b => b.techId === tech.id);
  const pending = techBookings.filter(b => b.status === 'pending');
  const active = techBookings.filter(b => b.status === 'in-progress' || b.status === 'accepted');
  const completed = techBookings.filter(b => b.status === 'completed');
  const earnings = completed.reduce((s, b) => s + b.price, 0);

  container.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;padding:12px 0;margin-bottom:20px">
      <div>
        <p style="color:var(--text-muted);font-size:0.85rem">Welcome back,</p>
        <h2>${tech.name}</h2>
      </div>
      <button class="btn-icon" onclick="logout()">⏻</button>
    </div>
    <div class="earnings-card animate-in">
      <p class="label">Total Earnings</p>
      <p class="amount">${formatPrice(earnings || 2450)}</p>
      <p class="label">${completed.length || 3} jobs completed</p>
    </div>
    <div class="stats-grid animate-in delay-1">
      <div class="stat-card">
        <div class="stat-value">${pending.length}</div>
        <div class="stat-label">Pending</div>
      </div>
      <div class="stat-card">
        <div class="stat-value">${active.length}</div>
        <div class="stat-label">Active Jobs</div>
      </div>
      <div class="stat-card">
        <div class="stat-value">${tech.rating || 'N/A'}</div>
        <div class="stat-label">Rating</div>
      </div>
      <div class="stat-card">
        <div class="stat-value">${tech.completedJobs}</div>
        <div class="stat-label">Total Jobs</div>
      </div>
    </div>
    ${pending.length > 0 ? `
      <div class="section-header animate-in delay-2"><h3>Incoming Requests</h3></div>
      ${pending.map(b => `
        <div class="card-sm card animate-in delay-3" style="margin-bottom:12px">
          <div style="display:flex;justify-content:space-between;align-items:start;margin-bottom:12px">
            <div>
              <h4>${b.service}</h4>
              <p style="font-size:0.82rem;color:var(--text-muted)">${b.userName} · ${formatDate(b.date)} · ${b.time}</p>
              <p style="font-size:0.8rem;color:var(--text-muted);margin-top:4px">📍 ${b.address}</p>
            </div>
            <span style="font-weight:700;color:var(--cta)">${formatPrice(b.price)}</span>
          </div>
          <div style="display:flex;gap:8px">
            <button class="btn btn-success btn-sm" style="flex:1" onclick="acceptBooking(${b.id})">✓ Accept</button>
            <button class="btn btn-danger btn-sm" style="flex:1" onclick="rejectBooking(${b.id})">✕ Reject</button>
          </div>
        </div>
      `).join('')}
    ` : ''}
    ${active.length > 0 ? `
      <div class="section-header animate-in delay-2"><h3>Active Jobs</h3></div>
      ${active.map(b => `
        <div class="card-sm card animate-in" style="margin-bottom:12px">
          <div style="display:flex;justify-content:space-between;align-items:start;margin-bottom:12px">
            <div>
              <h4>${b.service}</h4>
              <p style="font-size:0.82rem;color:var(--text-muted)">${b.userName} · ${b.time}</p>
              <p style="font-size:0.8rem;color:var(--text-muted);margin-top:4px">📍 ${b.address}</p>
            </div>
            ${getStatusBadge(b.status)}
          </div>
          <div style="display:flex;gap:8px">
            ${b.status === 'accepted' ? `<button class="btn btn-primary btn-sm btn-full" onclick="updateJobStatus(${b.id},'in-progress')">Start Job</button>` : ''}
            ${b.status === 'in-progress' ? `<button class="btn btn-success btn-sm btn-full" onclick="updateJobStatus(${b.id},'completed')">Mark Completed</button>` : ''}
          </div>
        </div>
      `).join('')}
    ` : ''}
    <div class="section-header animate-in"><h3>Completed Jobs</h3></div>
    ${completed.length > 0 ? completed.map(b => `
      <div class="card-sm card animate-in" style="margin-bottom:12px">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <div>
            <h4>${b.service}</h4>
            <p style="font-size:0.82rem;color:var(--text-muted)">${b.userName} · ${formatDate(b.date)}</p>
          </div>
          <div style="text-align:right">
            <span style="font-weight:700;color:var(--success)">${formatPrice(b.price)}</span>
            ${getStatusBadge('completed')}
          </div>
        </div>
      </div>
    `).join('') : '<div class="empty-state"><p>No completed jobs yet</p></div>'}
  `;
}

function acceptBooking(bookingId) {
  const b = BOOKINGS.find(b => b.id === bookingId);
  if (b) { b.status = 'accepted'; showToast('Job accepted!', 'success'); renderTechDashboard(); }
}

function rejectBooking(bookingId) {
  const b = BOOKINGS.find(b => b.id === bookingId);
  if (b) { b.status = 'rejected'; showToast('Job rejected', 'info'); renderTechDashboard(); }
}

function updateJobStatus(bookingId, newStatus) {
  const b = BOOKINGS.find(b => b.id === bookingId);
  if (b) {
    b.status = newStatus;
    showToast(`Job ${newStatus === 'completed' ? 'completed' : 'started'}!`, 'success');
    renderTechDashboard();
  }
}
