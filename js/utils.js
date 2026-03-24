// Utility functions for RepairNow

function renderStars(rating, size = '') {
  const sizeClass = size ? ` ${size}` : '';
  let html = `<div class="stars${sizeClass}">`;
  for (let i = 1; i <= 5; i++) {
    html += `<span class="star ${i <= Math.round(rating) ? 'filled' : ''}">★</span>`;
  }
  html += '</div>';
  return html;
}

function showToast(message, type = 'info') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  const icons = { success: '✓', error: '✕', info: 'ℹ' };
  toast.innerHTML = `<span>${icons[type] || 'ℹ'}</span> ${message}`;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

function formatPrice(price) {
  return `₹${price}`;
}

function getStatusBadge(status) {
  const map = {
    'pending': '<span class="badge badge-pending">Pending</span>',
    'accepted': '<span class="badge badge-accepted">Accepted</span>',
    'in-progress': '<span class="badge badge-progress">In Progress</span>',
    'completed': '<span class="badge badge-completed">Completed</span>',
    'rejected': '<span class="badge badge-rejected">Rejected</span>'
  };
  return map[status] || status;
}

function getCategoryIcon(category) {
  const icons = { electrician: '⚡', plumber: '🔧', carpenter: '🪚', appliance: '🔌' };
  return icons[category] || '🔨';
}

function getCategoryLabel(category) {
  const labels = { electrician: 'Electrician', plumber: 'Plumber', carpenter: 'Carpenter', appliance: 'Appliance Repair' };
  return labels[category] || category;
}

function generateDates() {
  const dates = [];
  const today = new Date();
  for (let i = 0; i < 14; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    dates.push({
      date: d.toISOString().split('T')[0],
      day: d.getDate(),
      dayName: d.toLocaleDateString('en', { weekday: 'short' }),
      month: d.toLocaleDateString('en', { month: 'short' }),
      isPast: false
    });
  }
  return dates;
}

function getTimeSlots() {
  return ['9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM'];
}

function debounce(fn, delay) {
  let timer;
  return function(...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

function getInitials(name) {
  return name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
}
