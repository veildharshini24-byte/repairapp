// Booking module for RepairNow

let selectedTechId = null;
let selectedDate = null;
let selectedTime = null;
let bookingAddress = '';

function openBooking(techId) {
  selectedTechId = techId;
  selectedDate = null;
  selectedTime = null;
  const tech = TECHNICIANS.find(t => t.id === techId);
  if (!tech) return;

  const container = document.getElementById('booking-screen');
  container.innerHTML = `
    <div class="top-bar">
      <button class="back-btn" onclick="navigateTo('profile')">←</button>
      <h2>Book Service</h2>
      <div class="placeholder"></div>
    </div>
    <div class="card animate-in" style="margin-bottom:20px">
      <div style="display:flex;gap:14px;align-items:center">
        <div class="tech-avatar">${tech.avatar}</div>
        <div>
          <h4>${tech.name}</h4>
          <p style="color:var(--accent);font-size:0.85rem">${tech.specialty}</p>
          <p style="color:var(--text-muted);font-size:0.8rem">${formatPrice(tech.price)}/service</p>
        </div>
      </div>
    </div>
    <div class="input-group animate-in delay-1">
      <label>Service Type</label>
      <select id="booking-service">
        ${tech.skills.map(s => `<option value="${s}">${s}</option>`).join('')}
      </select>
    </div>
    <div class="animate-in delay-2">
      <label style="font-size:0.85rem;color:var(--text-secondary);font-weight:500;display:block;margin-bottom:10px">Select Date</label>
      <div class="scroll-h" id="date-picker"></div>
    </div>
    <div class="animate-in delay-3" style="margin-top:16px">
      <label style="font-size:0.85rem;color:var(--text-secondary);font-weight:500;display:block;margin-bottom:10px">Select Time</label>
      <div class="time-slots" id="time-picker"></div>
    </div>
    <div class="input-group animate-in delay-4" style="margin-top:16px">
      <label>Address</label>
      <input type="text" id="booking-address" placeholder="Enter your full address" value="42, MG Road, Sector 15">
    </div>
    <button class="btn btn-cta btn-full animate-in" style="margin-top:20px" id="confirm-booking-btn" onclick="confirmBooking()">
      Confirm Booking · ${formatPrice(tech.price)}
    </button>
  `;

  renderDatePicker();
  renderTimePicker();
  navigateTo('booking');
}

function renderDatePicker() {
  const dates = generateDates();
  const container = document.getElementById('date-picker');
  if (!container) return;
  container.innerHTML = dates.map(d => `
    <div class="date-cell ${selectedDate === d.date ? 'selected' : ''}" onclick="selectDate('${d.date}')" style="min-width:60px;padding:10px 8px;text-align:center;cursor:pointer;border-radius:12px;background:${selectedDate === d.date ? 'var(--accent)' : 'var(--bg-glass)'};border:1px solid ${selectedDate === d.date ? 'var(--accent)' : 'var(--border)'};color:${selectedDate === d.date ? '#fff' : 'var(--text)'}">
      <div style="font-size:0.7rem;opacity:0.7">${d.dayName}</div>
      <div style="font-size:1.1rem;font-weight:700">${d.day}</div>
      <div style="font-size:0.65rem;opacity:0.6">${d.month}</div>
    </div>
  `).join('');
}

function selectDate(date) {
  selectedDate = date;
  renderDatePicker();
}

function renderTimePicker() {
  const slots = getTimeSlots();
  const container = document.getElementById('time-picker');
  if (!container) return;
  container.innerHTML = slots.map(t => `
    <div class="time-slot ${selectedTime === t ? 'selected' : ''}" onclick="selectTime('${t}')">${t}</div>
  `).join('');
}

function selectTime(time) {
  selectedTime = time;
  renderTimePicker();
}

function confirmBooking() {
  if (!selectedDate) { showToast('Please select a date', 'error'); return; }
  if (!selectedTime) { showToast('Please select a time', 'error'); return; }
  const address = document.getElementById('booking-address')?.value;
  if (!address) { showToast('Please enter your address', 'error'); return; }

  const tech = TECHNICIANS.find(t => t.id === selectedTechId);
  if (!tech) return;
  const service = document.getElementById('booking-service')?.value || tech.skills[0];

  const booking = {
    id: 1000 + BOOKINGS.length + 1,
    techId: tech.id,
    techName: tech.name,
    category: tech.specialty,
    service: service,
    status: 'pending',
    date: selectedDate,
    time: selectedTime,
    address: address,
    price: tech.price,
    userName: currentUser?.name || 'You'
  };

  BOOKINGS.unshift(booking);
  showToast('Booking confirmed! Waiting for technician acceptance.', 'success');
  
  // Push Notification Simulation
  if (!localStorage.getItem('repairnow_push_granted')) {
    setTimeout(() => {
      if (confirm('RepairNow would like to send you push notifications for real-time booking updates. Allow?')) {
        showToast('Push notifications enabled automatically', 'success');
        localStorage.setItem('repairnow_push_granted', 'true');
      }
    }, 1500);
  }

  navigateTo('bookings');
}

function renderBookings() {
  const container = document.getElementById('bookings-list');
  if (!container) return;
  const userBookings = BOOKINGS.filter(b => b.userName === (currentUser?.name || 'You'));

  if (userBookings.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div style="font-size:3rem;margin-bottom:16px">📋</div>
        <h3>No Bookings Yet</h3>
        <p>Browse technicians and book your first service</p>
        <button class="btn btn-primary" style="margin-top:16px" onclick="navigateTo('home')">Find Technicians</button>
      </div>`;
    return;
  }

  container.innerHTML = userBookings.map(b => `
    <div class="booking-card" onclick="openBookingDetail(${b.id})">
      <div class="booking-card-header">
        <div>
          <h4>${b.service}</h4>
          <p style="font-size:0.8rem;color:var(--accent)">${b.techName}</p>
        </div>
        ${getStatusBadge(b.status)}
      </div>
      <div class="booking-meta">
        <span>📅 ${formatDate(b.date)}</span>
        <span>🕐 ${b.time}</span>
        <span>${formatPrice(b.price)}</span>
      </div>
    </div>
  `).join('');
}

function openBookingDetail(bookingId) {
  const booking = BOOKINGS.find(b => b.id === bookingId);
  if (!booking) return;
  const tech = TECHNICIANS.find(t => t.id === booking.techId);
  const statuses = ['pending', 'accepted', 'in-progress', 'completed'];
  const currentIdx = statuses.indexOf(booking.status);

  const container = document.getElementById('booking-detail-screen');
  container.innerHTML = `
    <div class="top-bar">
      <button class="back-btn" onclick="navigateTo('bookings')">←</button>
      <h2>Booking #${booking.id}</h2>
      <div class="placeholder"></div>
    </div>
    <div class="card animate-in" style="margin-bottom:20px">
      <div style="display:flex;justify-content:space-between;align-items:start;margin-bottom:12px">
        <div>
          <h3>${booking.service}</h3>
          <p style="color:var(--accent);font-size:0.88rem">${booking.techName} · ${booking.category}</p>
        </div>
        ${getStatusBadge(booking.status)}
      </div>
      <div class="divider"></div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;font-size:0.85rem">
        <div><span style="color:var(--text-muted)">Date</span><br><strong>${formatDate(booking.date)}</strong></div>
        <div><span style="color:var(--text-muted)">Time</span><br><strong>${booking.time}</strong></div>
        <div style="grid-column:span 2"><span style="color:var(--text-muted)">Address</span><br><strong>${booking.address}</strong></div>
      </div>
    </div>
    <h3 class="animate-in delay-1" style="margin-bottom:12px">Status Timeline</h3>
    <div class="timeline animate-in delay-1">
      ${statuses.map((s, i) => {
        let title = s.charAt(0).toUpperCase() + s.slice(1).replace('-', ' ');
        if (s === 'accepted') title = 'On the way';
        return `
        <div class="timeline-item">
          <div class="timeline-dot ${i < currentIdx ? 'done' : i === currentIdx ? 'current' : ''}">
            ${i < currentIdx ? '✓' : i === currentIdx ? '●' : '○'}
          </div>
          <div class="timeline-content">
            <h4>${title}</h4>
            <p>${i <= currentIdx ? 'Completed' : 'Upcoming'}</p>
          </div>
        </div>
      `}).join('')}
    </div>
    <div style="display:flex;gap:12px;margin-top:20px" class="animate-in delay-2">
      ${booking.status === 'pending' ? `
        <button class="btn btn-outline" style="flex:1" onclick="navigateTo('chat')">💬 Chat</button>
        <button class="btn btn-primary" style="flex:1" onclick="openPayment(${booking.id})">💳 Pay ${formatPrice(booking.price)}</button>
      ` : booking.status === 'accepted' || booking.status === 'in-progress' ? `
        <button class="btn btn-outline" style="flex:1" onclick="showToast('Calling Technician...','success')">📞 Call</button>
        <button class="btn btn-primary" style="flex:1" onclick="showToast('Opening Live Tracking Map...','info')">📍 Track</button>
      ` : `
        <button class="btn btn-outline" style="flex:1" onclick="showToast('Invoice Downloaded','success')">📄 Invoice</button>
        <button class="btn btn-cta" style="flex:1" onclick="openReview(${booking.id})">⭐ Review</button>
      `}
    </div>
  `;
  navigateTo('booking-detail');
}

function openPayment(bookingId) {
  const booking = BOOKINGS.find(b => b.id === bookingId);
  if (!booking) return;
  const tax = Math.round(booking.price * 0.18);
  const total = booking.price + tax;

  const container = document.getElementById('payment-screen');
  container.innerHTML = `
    <div class="top-bar">
      <button class="back-btn" onclick="navigateTo('booking-detail')">←</button>
      <h2>Payment</h2>
      <div class="placeholder"></div>
    </div>
    <div class="payment-summary animate-in">
      <h3 style="margin-bottom:16px">Order Summary</h3>
      <div class="payment-row"><span>${booking.service}</span><span>${formatPrice(booking.price)}</span></div>
      <div class="payment-row"><span>GST (18%)</span><span>${formatPrice(tax)}</span></div>
      <div class="payment-row total"><span>Total</span><span>${formatPrice(total)}</span></div>
    </div>
    <div class="card animate-in delay-1" style="margin-bottom:20px;padding:16px">
      <h4 style="margin-bottom:12px;font-size:16px">Payment Method</h4>
      <div style="display:flex;flex-direction:column;gap:12px">
        <label class="payment-method-label" style="display:flex;align-items:center;gap:12px;padding:12px;border:1px solid var(--accent);border-radius:12px;background:rgba(79,70,229,0.1);cursor:pointer">
          <input type="radio" name="pay_method" value="upi" checked style="width:18px;height:18px;accent-color:var(--accent)">
          <span style="font-size:24px">📱</span> <span style="font-weight:600">UPI / QR Code</span>
        </label>
        <label class="payment-method-label" style="display:flex;align-items:center;gap:12px;padding:12px;border:1px solid var(--border);border-radius:12px;cursor:pointer">
          <input type="radio" name="pay_method" value="card" style="width:18px;height:18px;accent-color:var(--accent)">
          <span style="font-size:24px">💳</span> <span style="font-weight:600">Credit / Debit Card</span>
        </label>
        <label class="payment-method-label" style="display:flex;align-items:center;gap:12px;padding:12px;border:1px solid var(--border);border-radius:12px;cursor:pointer">
          <input type="radio" name="pay_method" value="cash" style="width:18px;height:18px;accent-color:var(--accent)">
          <span style="font-size:24px">💵</span> <span style="font-weight:600">Cash after Service</span>
        </label>
      </div>
    </div>
    <button class="btn btn-primary btn-full animate-in delay-2" onclick="processPayment(${bookingId})" style="font-size:16px;padding:14px;border-radius:12px">
      Pay ${formatPrice(total)}
    </button>
    <p style="text-align:center;font-size:12px;color:var(--text-muted);margin-top:16px">🔒 Secured by 256-bit encryption</p>
  `;
  setTimeout(() => {
    document.querySelectorAll('input[name="pay_method"]').forEach(radio => {
      radio.addEventListener('change', (e) => {
        document.querySelectorAll('.payment-method-label').forEach(lbl => {
          lbl.style.borderColor = 'var(--border)';
          lbl.style.background = 'transparent';
        });
        const parent = e.target.parentElement;
        parent.style.borderColor = 'var(--accent)';
        parent.style.background = 'rgba(79,70,229,0.1)';
      });
    });
  }, 100);
  navigateTo('payment');
}

function processPayment(bookingId) {
  const method = document.querySelector('input[name="pay_method"]:checked')?.value || 'card';
  const msg = method === 'cash' ? 'Booking confirmed. Pay via cash after service.' : 'Payment processed successfully!';
  
  showToast(msg, 'success');
  const booking = BOOKINGS.find(b => b.id === bookingId);
  if (booking) booking.status = 'completed';
  setTimeout(() => navigateTo('bookings'), 1500);
}

function openReview(bookingId) {
  const booking = BOOKINGS.find(b => b.id === bookingId);
  if (!booking) return;
  const container = document.getElementById('review-screen');
  container.innerHTML = `
    <div class="top-bar">
      <button class="back-btn" onclick="navigateTo('booking-detail')">←</button>
      <h2>Rate & Review</h2>
      <div class="placeholder"></div>
    </div>
    <div style="text-align:center" class="animate-in">
      <div class="tech-avatar" style="width:80px;height:80px;font-size:2rem;margin:0 auto 16px;border-radius:24px">${TECHNICIANS.find(t => t.id === booking.techId)?.avatar || '?'}</div>
      <h3>${booking.techName}</h3>
      <p style="color:var(--text-muted);font-size:0.88rem">${booking.service}</p>
    </div>
    <div class="rating-stars animate-in delay-1" id="review-stars">
      ${[1,2,3,4,5].map(i => `<span class="star" data-val="${i}" onclick="setReviewRating(${i})">★</span>`).join('')}
    </div>
    <div class="input-group animate-in delay-2">
      <label>Your Review</label>
      <textarea id="review-text" rows="4" placeholder="Share your experience..."></textarea>
    </div>
    <button class="btn btn-primary btn-full animate-in delay-3" onclick="submitReview(${bookingId})">Submit Review</button>
  `;
  navigateTo('review');
}

let currentReviewRating = 0;

function setReviewRating(val) {
  currentReviewRating = val;
  document.querySelectorAll('#review-stars .star').forEach((s, i) => {
    s.classList.toggle('active', i < val);
  });
}

function submitReview(bookingId) {
  const text = document.getElementById('review-text')?.value;
  if (currentReviewRating === 0) { showToast('Please select a rating', 'error'); return; }
  const booking = BOOKINGS.find(b => b.id === bookingId);
  if (booking) {
    const techReviews = REVIEWS_DATA[booking.techId] || [];
    techReviews.unshift({
      user: currentUser?.name || 'Anonymous', avatar: currentUser?.avatar || 'AN',
      rating: currentReviewRating, date: 'Mar 2026', text: text || 'Great service!'
    });
    REVIEWS_DATA[booking.techId] = techReviews;
  }
  showToast('Review submitted! Thank you.', 'success');
  currentReviewRating = 0;
  navigateTo('bookings');
}

function renderChat() {
  const container = document.getElementById('chat-screen');
  container.innerHTML = `
    <div class="top-bar">
      <button class="back-btn" onclick="navigateTo('booking-detail')">←</button>
      <h2>Chat with Technician</h2>
      <div class="placeholder"></div>
    </div>
    <div class="chat-container">
      <div class="chat-messages" id="chat-messages">
        ${CHAT_MESSAGES.map(m => `
          <div class="chat-bubble ${m.sender === 'user' ? 'sent' : 'received'}">
            ${m.text}
            <div class="time">${m.time}</div>
          </div>
        `).join('')}
      </div>
      <div class="chat-input-bar" style="display:flex;gap:8px">
        <button class="btn btn-icon" style="width:44px;height:44px;border-radius:12px;padding:0;background:var(--bg-card);border:1px solid var(--border)" onclick="showToast('Image Attached','success')">📎</button>
        <input type="text" id="chat-input" placeholder="Type a message..." style="flex:1;background:var(--bg-card);border:1px solid var(--border);border-radius:12px;padding:0 14px;color:var(--text)">
        <button class="btn btn-primary" onclick="sendChatMessage()" style="width:44px;height:44px;border-radius:12px;padding:0;display:flex;align-items:center;justify-content:center">→</button>
      </div>
    </div>
  `;
  const msgs = document.getElementById('chat-messages');
  if (msgs) msgs.scrollTop = msgs.scrollHeight;
}

function sendChatMessage() {
  const input = document.getElementById('chat-input');
  const text = input?.value.trim();
  if (!text) return;
  CHAT_MESSAGES.push({ sender: 'user', text, time: new Date().toLocaleTimeString('en', { hour: 'numeric', minute: '2-digit' }) });
  input.value = '';
  renderChat();
  setTimeout(() => {
    CHAT_MESSAGES.push({ sender: 'tech', text: 'Got it, thank you!', time: new Date().toLocaleTimeString('en', { hour: 'numeric', minute: '2-digit' }) });
    renderChat();
  }, 1500);
}
