// Data Storage (In-Memory)
let events = [
  { id: 1, name: "Web Development Workshop", category: "technical", date: "2025-11-05", time: "10:00 AM", location: "Computer Lab 1", capacity: 50, registered: 34, description: "Learn modern web development with HTML5, CSS3, and JavaScript. Hands-on workshop covering responsive design and web frameworks.", organizer: "Tech Club", image: "💻" },
  { id: 2, name: "Annual Sports Day", category: "sports", date: "2025-11-08", time: "09:00 AM", location: "Sports Ground", capacity: 200, registered: 156, description: "Inter-department sports competition featuring cricket, badminton, volleyball, and track events.", organizer: "Sports Committee", image: "🏆" },
  { id: 3, name: "Data Science Seminar", category: "technical", date: "2025-11-10", time: "02:00 PM", location: "Auditorium", capacity: 150, registered: 89, description: "Industry experts discuss latest trends in AI, machine learning, and data analytics.", organizer: "AI Club", image: "📊" },
  { id: 4, name: "Cultural Night 2025", category: "cultural", date: "2025-11-15", time: "06:00 PM", location: "Main Hall", capacity: 300, registered: 245, description: "Dance, music, drama, and fashion show celebrating diverse cultures. Tickets available!", organizer: "Cultural Committee", image: "🎭" },
  { id: 5, name: "Coding Hackathon", category: "technical", date: "2025-11-18", time: "09:00 AM", location: "Tech Hub", capacity: 100, registered: 98, description: "24-hour hackathon with exciting prizes. Build innovative projects and compete with peers.", organizer: "Developer Club", image: "🚀" },
  { id: 6, name: "Career Fair 2025", category: "academic", date: "2025-11-20", time: "10:00 AM", location: "Main Campus", capacity: 500, registered: 412, description: "Meet top companies, explore job opportunities, and attend recruitment sessions.", organizer: "Placement Cell", image: "💼" },
  { id: 7, name: "Photography Contest", category: "cultural", date: "2025-11-22", time: "01:00 PM", location: "Art Gallery", capacity: 80, registered: 52, description: "Showcase your photography skills. Categories: nature, street, portrait, abstract.", organizer: "Photography Club", image: "📷" },
  { id: 8, name: "Machine Learning Workshop", category: "technical", date: "2025-11-25", time: "03:00 PM", location: "Lab 2", capacity: 60, registered: 48, description: "Practical ML workshop using Python, TensorFlow, and Scikit-learn with real datasets.", organizer: "AI Club", image: "🤖" },
  { id: 9, name: "Debate Championship", category: "academic", date: "2025-11-28", time: "11:00 AM", location: "Auditorium", capacity: 120, registered: 67, description: "Inter-college debate competition on contemporary issues. All departments welcome!", organizer: "Debate Society", image: "🎤" },
  { id: 10, name: "Badminton Tournament", category: "sports", date: "2025-12-01", time: "08:00 AM", location: "Sports Complex", capacity: 64, registered: 58, description: "Singles and doubles tournament. Registration fee applies. Prize pool: 50,000", organizer: "Sports Council", image: "🏸" },
  { id: 11, name: "AI & Ethics Panel Discussion", category: "academic", date: "2025-12-05", time: "04:00 PM", location: "Auditorium", capacity: 200, registered: 134, description: "Explore ethical implications of AI with industry experts and researchers.", organizer: "Tech Club", image: "🧠" },
  { id: 12, name: "Annual Fest Opening", category: "cultural", date: "2025-12-10", time: "05:00 PM", location: "Main Campus", capacity: 1000, registered: 876, description: "Grand opening ceremony with performances, food stalls, and entertainment.", organizer: "Fest Committee", image: "🎉" }
];

const categories = [
  { name: "technical", label: "Technical", color: "#3B82F6" },
  { name: "cultural", label: "Cultural", color: "#EC4899" },
  { name: "sports", label: "Sports", color: "#10B981" },
  { name: "academic", label: "Academic", color: "#F59E0B" }
];

const departments = [
  "Computer Science",
  "Information Technology",
  "Electronics",
  "Mechanical",
  "Electrical",
  "Civil",
  "All Departments"
];

// User state
let currentUser = null;
let userRegistrations = [];
let allRegistrations = [];
let nextRegistrationId = 1;

// Filter state
let filters = {
  categories: [],
  department: "",
  dateFrom: "",
  dateTo: "",
  search: ""
};

// Calendar state
let currentMonth = 10; // November (0-indexed)
let currentYear = 2025;

// Current event for registration
let selectedEvent = null;
let editingEventId = null;

// Initialize app
function init() {
  setupEventListeners();
  populateFilters();
  renderEvents();
  renderCalendar();
}

// Event Listeners
function setupEventListeners() {
  // Navigation
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const view = e.target.dataset.view;
      switchView(view);
    });
  });

  // Hamburger menu
  document.getElementById('hamburger').addEventListener('click', () => {
    document.getElementById('navMenu').classList.toggle('active');
  });

  // Login/Logout
  document.getElementById('loginBtn').addEventListener('click', () => {
    showModal('loginModal');
  });

  document.getElementById('logoutBtn').addEventListener('click', () => {
    logout();
  });

  document.getElementById('userAvatar').addEventListener('click', () => {
    document.getElementById('userProfile').classList.toggle('active');
  });

  // Login form
  document.getElementById('loginForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const isAdmin = document.getElementById('loginAsAdmin').checked;
    login(email, isAdmin);
  });

  // Search
  document.getElementById('navSearch').addEventListener('input', (e) => {
    filters.search = e.target.value;
    renderEvents();
  });

  // Filters
  document.getElementById('clearFilters').addEventListener('click', clearFilters);
  document.getElementById('departmentFilter').addEventListener('change', (e) => {
    filters.department = e.target.value;
    renderEvents();
  });
  document.getElementById('dateFrom').addEventListener('change', (e) => {
    filters.dateFrom = e.target.value;
    renderEvents();
  });
  document.getElementById('dateTo').addEventListener('change', (e) => {
    filters.dateTo = e.target.value;
    renderEvents();
  });

  // Toggle filters on mobile
  document.getElementById('toggleFilters').addEventListener('click', () => {
    document.getElementById('filterSidebar').classList.toggle('hidden');
  });

  // Hero button
  document.getElementById('exploreBtn').addEventListener('click', () => {
    document.getElementById('eventsGrid').scrollIntoView({ behavior: 'smooth' });
  });

  // Registration form
  document.getElementById('registrationForm').addEventListener('submit', handleRegistration);
  document.getElementById('cancelRegistration').addEventListener('click', () => {
    hideModal('registrationModal');
  });

  // Event form
  document.getElementById('eventForm').addEventListener('submit', handleEventFormSubmit);
  document.getElementById('cancelEventForm').addEventListener('click', () => {
    hideModal('eventFormModal');
  });

  // Create event button
  document.getElementById('createEventBtn').addEventListener('click', () => {
    editingEventId = null;
    document.getElementById('eventFormTitle').textContent = 'Create Event';
    document.getElementById('eventForm').reset();
    showModal('eventFormModal');
  });

  // Success modal
  document.getElementById('closeSuccess').addEventListener('click', () => {
    hideModal('successModal');
  });
  document.getElementById('downloadTicket').addEventListener('click', downloadTicket);

  // Modal close buttons
  document.getElementById('closeEventModal').addEventListener('click', () => {
    hideModal('eventModal');
  });
  document.getElementById('closeRegistrationModal').addEventListener('click', () => {
    hideModal('registrationModal');
  });
  document.getElementById('closeLoginModal').addEventListener('click', () => {
    hideModal('loginModal');
  });
  document.getElementById('closeEventFormModal').addEventListener('click', () => {
    hideModal('eventFormModal');
  });

  // Confirmation modal
  document.getElementById('confirmCancel').addEventListener('click', () => {
    hideModal('confirmModal');
  });

  // Calendar navigation
  document.getElementById('prevMonth').addEventListener('click', () => {
    currentMonth--;
    if (currentMonth < 0) {
      currentMonth = 11;
      currentYear--;
    }
    renderCalendar();
  });

  document.getElementById('nextMonth').addEventListener('click', () => {
    currentMonth++;
    if (currentMonth > 11) {
      currentMonth = 0;
      currentYear++;
    }
    renderCalendar();
  });

  // Admin tabs
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const tab = e.target.dataset.tab;
      switchAdminTab(tab);
    });
  });

  // Close modals on outside click
  document.querySelectorAll('.modal').forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        hideModal(modal.id);
      }
    });
  });
}

// Populate filters
function populateFilters() {
  // Category filters
  const categoryFilters = document.getElementById('categoryFilters');
  categoryFilters.innerHTML = categories.map(cat => `
    <label class="filter-option">
      <input type="checkbox" value="${cat.name}" data-filter="category">
      <span style="color: ${cat.color};">● ${cat.label}</span>
    </label>
  `).join('');

  document.querySelectorAll('[data-filter="category"]').forEach(checkbox => {
    checkbox.addEventListener('change', (e) => {
      if (e.target.checked) {
        filters.categories.push(e.target.value);
      } else {
        filters.categories = filters.categories.filter(c => c !== e.target.value);
      }
      renderEvents();
    });
  });

  // Department filter
  const deptFilter = document.getElementById('departmentFilter');
  deptFilter.innerHTML = '<option value="">All Departments</option>' +
    departments.map(dept => `<option value="${dept}">${dept}</option>`).join('');

  // Department in registration form
  const regDept = document.getElementById('regDepartment');
  regDept.innerHTML = '<option value="">Select Department</option>' +
    departments.map(dept => `<option value="${dept}">${dept}</option>`).join('');
}

// View switching
function switchView(viewName) {
  document.querySelectorAll('.view').forEach(view => view.classList.remove('active'));
  document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
  
  document.getElementById(`${viewName}View`).classList.add('active');
  document.querySelector(`[data-view="${viewName}"]`).classList.add('active');

  // Render specific view content
  if (viewName === 'registrations') {
    renderRegistrations();
  } else if (viewName === 'admin') {
    renderAdminPanel();
  } else if (viewName === 'calendar') {
    renderCalendar();
  }

  // Close mobile menu
  document.getElementById('navMenu').classList.remove('active');
}

// Event rendering
function renderEvents() {
  const filteredEvents = getFilteredEvents();
  const grid = document.getElementById('eventsGrid');

  if (filteredEvents.length === 0) {
    grid.innerHTML = '<div class="empty-state"><p>No events found matching your filters.</p></div>';
    document.getElementById('filterCount').textContent = '0';
    return;
  }

  grid.innerHTML = filteredEvents.map(event => createEventCard(event)).join('');
  document.getElementById('filterCount').textContent = filteredEvents.length;

  // Add click listeners to event cards
  document.querySelectorAll('.event-card').forEach(card => {
    card.addEventListener('click', (e) => {
      if (!e.target.classList.contains('btn')) {
        const eventId = parseInt(card.dataset.eventId);
        showEventDetails(eventId);
      }
    });
  });

  // Add register button listeners
  document.querySelectorAll('.btn-register').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const eventId = parseInt(btn.dataset.eventId);
      if (currentUser) {
        startRegistration(eventId);
      } else {
        alert('Please login to register for events');
        showModal('loginModal');
      }
    });
  });
}

function createEventCard(event) {
  const category = categories.find(c => c.name === event.category);
  const isFull = event.registered >= event.capacity;
  const isRegistered = userRegistrations.some(r => r.eventId === event.id);

  return `
    <div class="event-card" data-event-id="${event.id}">
      <div class="event-image" style="background: ${category.color}20;">${event.image}</div>
      <div class="event-content">
        <div class="event-header">
          <div>
            <h3 class="event-title">${event.name}</h3>
            <span class="event-category" style="background: ${category.color};">${category.label}</span>
          </div>
        </div>
        <div class="event-info">
          <div class="event-info-item">📅 ${formatDate(event.date)}</div>
          <div class="event-info-item">⏰ ${event.time}</div>
          <div class="event-info-item">📍 ${event.location}</div>
        </div>
        <div class="event-capacity ${isFull ? 'event-capacity-full' : ''}">
          <span>${event.registered}/${event.capacity} registered</span>
          <span>${isFull ? 'FULL' : `${event.capacity - event.registered} spots left`}</span>
        </div>
        <div class="event-actions">
          ${isRegistered ? 
            '<button class="btn btn--outline btn--full-width" disabled>Already Registered</button>' :
            isFull ?
            '<button class="btn btn--outline btn--full-width" disabled>Event Full</button>' :
            `<button class="btn btn--primary btn--full-width btn-register" data-event-id="${event.id}">Register Now</button>`
          }
        </div>
      </div>
    </div>
  `;
}

function getFilteredEvents() {
  return events.filter(event => {
    // Category filter
    if (filters.categories.length > 0 && !filters.categories.includes(event.category)) {
      return false;
    }

    // Date range filter
    if (filters.dateFrom && event.date < filters.dateFrom) {
      return false;
    }
    if (filters.dateTo && event.date > filters.dateTo) {
      return false;
    }

    // Search filter
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      return event.name.toLowerCase().includes(searchLower) ||
             event.description.toLowerCase().includes(searchLower) ||
             event.location.toLowerCase().includes(searchLower);
    }

    return true;
  });
}

function clearFilters() {
  filters = {
    categories: [],
    department: "",
    dateFrom: "",
    dateTo: "",
    search: ""
  };

  document.querySelectorAll('[data-filter="category"]').forEach(cb => cb.checked = false);
  document.getElementById('departmentFilter').value = '';
  document.getElementById('dateFrom').value = '';
  document.getElementById('dateTo').value = '';
  document.getElementById('navSearch').value = '';

  renderEvents();
}

// Event details
function showEventDetails(eventId) {
  const event = events.find(e => e.id === eventId);
  if (!event) return;

  const category = categories.find(c => c.name === event.category);
  const isFull = event.registered >= event.capacity;
  const isRegistered = userRegistrations.some(r => r.eventId === event.id);

  document.getElementById('eventDetails').innerHTML = `
    <div class="event-detail-image" style="background: ${category.color}20;">${event.image}</div>
    <div class="event-detail-header">
      <h2 class="event-detail-title">${event.name}</h2>
      <span class="event-category" style="background: ${category.color};">${category.label}</span>
    </div>
    <div class="event-detail-meta">
      <span>📅 ${formatDate(event.date)}</span>
      <span>⏰ ${event.time}</span>
      <span>📍 ${event.location}</span>
      <span>👤 ${event.organizer}</span>
    </div>
    <div class="event-detail-description">
      <p>${event.description}</p>
    </div>
    <div class="event-detail-stats">
      <div class="stat-box">
        <div class="stat-label">Capacity</div>
        <div class="stat-value">${event.capacity}</div>
      </div>
      <div class="stat-box">
        <div class="stat-label">Registered</div>
        <div class="stat-value">${event.registered}</div>
      </div>
    </div>
    <div class="form-actions">
      ${isRegistered ? 
        '<button class="btn btn--outline btn--full-width" disabled>Already Registered</button>' :
        isFull ?
        '<button class="btn btn--outline btn--full-width" disabled>Event Full</button>' :
        currentUser ?
        `<button class="btn btn--primary btn--full-width" onclick="startRegistration(${event.id})">Register Now</button>` :
        '<button class="btn btn--primary btn--full-width" onclick="showModal(\'loginModal\')">Login to Register</button>'
      }
    </div>
  `;

  showModal('eventModal');
}

// Registration
function startRegistration(eventId) {
  selectedEvent = events.find(e => e.id === eventId);
  hideModal('eventModal');
  document.getElementById('registrationForm').reset();
  clearFormErrors();
  showModal('registrationModal');
}

function handleRegistration(e) {
  e.preventDefault();
  clearFormErrors();

  const name = document.getElementById('regName').value.trim();
  const email = document.getElementById('regEmail').value.trim();
  const roll = document.getElementById('regRoll').value.trim();
  const department = document.getElementById('regDepartment').value;
  const requirements = document.getElementById('regRequirements').value.trim();

  // Validation
  let hasError = false;

  if (!name || name.length < 3) {
    showError('nameError', 'Name must be at least 3 characters');
    hasError = true;
  }

  if (!email || !isValidEmail(email)) {
    showError('emailError', 'Please enter a valid email address');
    hasError = true;
  }

  if (!roll) {
    showError('rollError', 'Roll number is required');
    hasError = true;
  }

  if (!department) {
    showError('deptError', 'Please select a department');
    hasError = true;
  }

  if (hasError) return;

  // Create registration
  const registration = {
    id: nextRegistrationId++,
    eventId: selectedEvent.id,
    userId: currentUser.email,
    name,
    email,
    roll,
    department,
    requirements,
    registeredAt: new Date().toISOString()
  };

  allRegistrations.push(registration);
  userRegistrations.push(registration);

  // Update event registered count
  selectedEvent.registered++;

  // Show success
  hideModal('registrationModal');
  document.getElementById('successMessage').textContent = 
    `You have successfully registered for "${selectedEvent.name}". Check your email for confirmation.`;
  showModal('successModal');

  renderEvents();
}

function showError(elementId, message) {
  document.getElementById(elementId).textContent = message;
}

function clearFormErrors() {
  document.querySelectorAll('.error-message').forEach(el => el.textContent = '');
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Download ticket
function downloadTicket() {
  const registration = userRegistrations[userRegistrations.length - 1];
  const event = events.find(e => e.id === registration.eventId);
  
  const ticket = `
==================================
         EVENT TICKET
==================================

Event: ${event.name}
Date: ${formatDate(event.date)}
Time: ${event.time}
Location: ${event.location}

Registered To: ${registration.name}
Email: ${registration.email}
Roll No: ${registration.roll}
Department: ${registration.department}

Registration ID: ${registration.id}

==================================
Please bring this ticket to the event
==================================
  `;

  const blob = new Blob([ticket], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `ticket-${event.name.replace(/\s+/g, '-')}.txt`;
  a.click();
  URL.revokeObjectURL(url);
}

// My Registrations
function renderRegistrations() {
  const container = document.getElementById('registrationsList');

  if (!currentUser) {
    container.innerHTML = `
      <div class="empty-state">
        <p>Please login to view your registrations.</p>
        <button class="btn btn--primary" onclick="showModal('loginModal')">Login</button>
      </div>
    `;
    return;
  }

  if (userRegistrations.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <p>You haven't registered for any events yet.</p>
        <button class="btn btn--primary" onclick="switchView('home')">Browse Events</button>
      </div>
    `;
    return;
  }

  container.innerHTML = userRegistrations.map(reg => {
    const event = events.find(e => e.id === reg.eventId);
    const isPast = new Date(event.date) < new Date();

    return `
      <div class="registration-card">
        <div class="registration-info">
          <h3>${event.name}</h3>
          <div class="registration-details">
            <span>📅 ${formatDate(event.date)}</span>
            <span>⏰ ${event.time}</span>
            <span>📍 ${event.location}</span>
            <span class="status ${isPast ? 'status--info' : 'status--success'}">
              ${isPast ? 'Completed' : 'Upcoming'}
            </span>
          </div>
        </div>
        <div class="registration-actions">
          <button class="btn btn--outline btn--sm" onclick="downloadRegistrationTicket(${reg.id})">Download Ticket</button>
          ${!isPast ? `<button class="btn btn--outline btn--sm" onclick="cancelRegistration(${reg.id})">Cancel</button>` : ''}
        </div>
      </div>
    `;
  }).join('');
}

function cancelRegistration(registrationId) {
  showConfirmation(
    'Cancel Registration',
    'Are you sure you want to cancel this registration?',
    () => {
      const index = userRegistrations.findIndex(r => r.id === registrationId);
      if (index !== -1) {
        const registration = userRegistrations[index];
        const event = events.find(e => e.id === registration.eventId);
        event.registered--;
        
        userRegistrations.splice(index, 1);
        allRegistrations = allRegistrations.filter(r => r.id !== registrationId);
        
        renderRegistrations();
        renderEvents();
      }
    }
  );
}

function downloadRegistrationTicket(registrationId) {
  const registration = userRegistrations.find(r => r.id === registrationId);
  if (!registration) return;
  
  const event = events.find(e => e.id === registration.eventId);
  
  const ticket = `
==================================
         EVENT TICKET
==================================

Event: ${event.name}
Date: ${formatDate(event.date)}
Time: ${event.time}
Location: ${event.location}

Registered To: ${registration.name}
Email: ${registration.email}
Roll No: ${registration.roll}
Department: ${registration.department}

Registration ID: ${registration.id}

==================================
Please bring this ticket to the event
==================================
  `;

  const blob = new Blob([ticket], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `ticket-${event.name.replace(/\s+/g, '-')}.txt`;
  a.click();
  URL.revokeObjectURL(url);
}

// Calendar
function renderCalendar() {
  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'];
  
  document.getElementById('calendarMonth').textContent = `${monthNames[currentMonth]} ${currentYear}`;

  const firstDay = new Date(currentYear, currentMonth, 1).getDay();
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const daysInPrevMonth = new Date(currentYear, currentMonth, 0).getDate();

  const grid = document.getElementById('calendarGrid');
  let html = '';

  // Day headers
  ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].forEach(day => {
    html += `<div class="calendar-day-header">${day}</div>`;
  });

  // Previous month days
  for (let i = firstDay - 1; i >= 0; i--) {
    const day = daysInPrevMonth - i;
    html += `<div class="calendar-day other-month"><div class="calendar-day-number">${day}</div></div>`;
  }

  // Current month days
  const today = new Date();
  for (let day = 1; day <= daysInMonth; day++) {
    const date = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const dayEvents = events.filter(e => e.date === date);
    const isToday = today.getDate() === day && today.getMonth() === currentMonth && today.getFullYear() === currentYear;

    html += `
      <div class="calendar-day ${isToday ? 'today' : ''}" data-date="${date}">
        <div class="calendar-day-number">${day}</div>
        <div class="calendar-events">
          ${dayEvents.map(event => {
            const category = categories.find(c => c.name === event.category);
            return `<div class="calendar-event-item" style="background: ${category.color};" title="${event.name}">${event.name}</div>`;
          }).join('')}
        </div>
      </div>
    `;
  }

  // Next month days
  const totalCells = Math.ceil((firstDay + daysInMonth) / 7) * 7;
  const remainingCells = totalCells - (firstDay + daysInMonth);
  for (let i = 1; i <= remainingCells; i++) {
    html += `<div class="calendar-day other-month"><div class="calendar-day-number">${i}</div></div>`;
  }

  grid.innerHTML = html;

  // Add click listeners
  document.querySelectorAll('.calendar-day:not(.other-month)').forEach(day => {
    day.addEventListener('click', (e) => {
      const date = e.currentTarget.dataset.date;
      showDayEvents(date);
    });
  });

  // Render legend
  renderCalendarLegend();
}

function renderCalendarLegend() {
  const legend = document.getElementById('calendarLegend');
  legend.innerHTML = categories.map(cat => `
    <div class="legend-item">
      <div class="calendar-event-dot" style="background: ${cat.color}; width: 12px; height: 12px;"></div>
      <span>${cat.label}</span>
    </div>
  `).join('');
}

function showDayEvents(date) {
  const dayEvents = events.filter(e => e.date === date);
  if (dayEvents.length === 0) return;

  const content = `
    <h2>Events on ${formatDate(date)}</h2>
    <div style="display: flex; flex-direction: column; gap: 16px; margin-top: 20px;">
      ${dayEvents.map(event => {
        const category = categories.find(c => c.name === event.category);
        return `
          <div style="padding: 16px; background: var(--color-background); border: 1px solid var(--color-card-border); border-radius: 8px; cursor: pointer;" onclick="showEventDetails(${event.id})">
            <h3 style="margin-bottom: 8px;">${event.name}</h3>
            <div style="display: flex; gap: 16px; color: var(--color-text-secondary); font-size: 14px;">
              <span>⏰ ${event.time}</span>
              <span>📍 ${event.location}</span>
              <span class="event-category" style="background: ${category.color};">${category.label}</span>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;

  document.getElementById('eventDetails').innerHTML = content;
  showModal('eventModal');
}

// Admin Panel
function renderAdminPanel() {
  if (!currentUser || !currentUser.isAdmin) {
    document.getElementById('adminView').innerHTML = `
      <div class="empty-state">
        <p>Access denied. Admin privileges required.</p>
      </div>
    `;
    return;
  }

  // Stats
  const totalEvents = events.length;
  const totalRegistrations = allRegistrations.length;
  const upcomingEvents = events.filter(e => new Date(e.date) >= new Date()).length;
  const avgRegistrations = totalEvents > 0 ? Math.round(totalRegistrations / totalEvents) : 0;

  document.getElementById('adminStats').innerHTML = `
    <div class="admin-stat-card">
      <div class="admin-stat-value">${totalEvents}</div>
      <div class="admin-stat-label">Total Events</div>
    </div>
    <div class="admin-stat-card">
      <div class="admin-stat-value">${upcomingEvents}</div>
      <div class="admin-stat-label">Upcoming Events</div>
    </div>
    <div class="admin-stat-card">
      <div class="admin-stat-value">${totalRegistrations}</div>
      <div class="admin-stat-label">Total Registrations</div>
    </div>
    <div class="admin-stat-card">
      <div class="admin-stat-value">${avgRegistrations}</div>
      <div class="admin-stat-label">Avg per Event</div>
    </div>
  `;

  renderAdminEventsTable();
  renderAdminRegistrationsTable();
  renderAdminUsersTable();
}

function renderAdminEventsTable() {
  const table = document.getElementById('adminEventsTable');
  table.innerHTML = `
    <table>
      <thead>
        <tr>
          <th>Event Name</th>
          <th>Category</th>
          <th>Date</th>
          <th>Location</th>
          <th>Capacity</th>
          <th>Registered</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        ${events.map(event => {
          const category = categories.find(c => c.name === event.category);
          return `
            <tr>
              <td>${event.name}</td>
              <td><span class="event-category" style="background: ${category.color};">${category.label}</span></td>
              <td>${formatDate(event.date)}</td>
              <td>${event.location}</td>
              <td>${event.capacity}</td>
              <td>${event.registered}</td>
              <td>
                <div class="table-actions">
                  <button class="btn-action" onclick="editEvent(${event.id})" title="Edit">✏️</button>
                  <button class="btn-action" onclick="deleteEvent(${event.id})" title="Delete">🗑️</button>
                </div>
              </td>
            </tr>
          `;
        }).join('')}
      </tbody>
    </table>
  `;
}

function renderAdminRegistrationsTable() {
  const table = document.getElementById('adminRegistrationsTable');
  table.innerHTML = `
    <table>
      <thead>
        <tr>
          <th>Reg ID</th>
          <th>Event</th>
          <th>Name</th>
          <th>Email</th>
          <th>Roll No</th>
          <th>Department</th>
          <th>Date</th>
        </tr>
      </thead>
      <tbody>
        ${allRegistrations.map(reg => {
          const event = events.find(e => e.id === reg.eventId);
          return `
            <tr>
              <td>#${reg.id}</td>
              <td>${event ? event.name : 'N/A'}</td>
              <td>${reg.name}</td>
              <td>${reg.email}</td>
              <td>${reg.roll}</td>
              <td>${reg.department}</td>
              <td>${new Date(reg.registeredAt).toLocaleDateString()}</td>
            </tr>
          `;
        }).join('')}
      </tbody>
    </table>
  `;
}

function renderAdminUsersTable() {
  // Get unique users from registrations
  const users = {};
  allRegistrations.forEach(reg => {
    if (!users[reg.email]) {
      users[reg.email] = {
        name: reg.name,
        email: reg.email,
        roll: reg.roll,
        department: reg.department,
        events: 1
      };
    } else {
      users[reg.email].events++;
    }
  });

  const userList = Object.values(users);
  const table = document.getElementById('adminUsersTable');
  table.innerHTML = `
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Roll No</th>
          <th>Department</th>
          <th>Events Registered</th>
        </tr>
      </thead>
      <tbody>
        ${userList.map(user => `
          <tr>
            <td>${user.name}</td>
            <td>${user.email}</td>
            <td>${user.roll}</td>
            <td>${user.department}</td>
            <td>${user.events}</td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  `;
}

function switchAdminTab(tabName) {
  document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
  document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));

  document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');
  document.getElementById(`${tabName}Tab`).classList.add('active');
}

function editEvent(eventId) {
  const event = events.find(e => e.id === eventId);
  if (!event) return;

  editingEventId = eventId;
  document.getElementById('eventFormTitle').textContent = 'Edit Event';
  
  document.getElementById('eventName').value = event.name;
  document.getElementById('eventDescription').value = event.description;
  document.getElementById('eventDate').value = event.date;
  document.getElementById('eventTime').value = convertTo24Hour(event.time);
  document.getElementById('eventLocation').value = event.location;
  document.getElementById('eventCategory').value = event.category;
  document.getElementById('eventCapacity').value = event.capacity;
  document.getElementById('eventOrganizer').value = event.organizer;

  showModal('eventFormModal');
}

function deleteEvent(eventId) {
  showConfirmation(
    'Delete Event',
    'Are you sure you want to delete this event? This action cannot be undone.',
    () => {
      events = events.filter(e => e.id !== eventId);
      allRegistrations = allRegistrations.filter(r => r.eventId !== eventId);
      userRegistrations = userRegistrations.filter(r => r.eventId !== eventId);
      renderAdminPanel();
      renderEvents();
    }
  );
}

function handleEventFormSubmit(e) {
  e.preventDefault();

  const formData = {
    name: document.getElementById('eventName').value,
    description: document.getElementById('eventDescription').value,
    date: document.getElementById('eventDate').value,
    time: convertTo12Hour(document.getElementById('eventTime').value),
    location: document.getElementById('eventLocation').value,
    category: document.getElementById('eventCategory').value,
    capacity: parseInt(document.getElementById('eventCapacity').value),
    organizer: document.getElementById('eventOrganizer').value
  };

  if (editingEventId) {
    // Update existing event
    const event = events.find(e => e.id === editingEventId);
    Object.assign(event, formData);
  } else {
    // Create new event
    const newEvent = {
      id: Math.max(...events.map(e => e.id)) + 1,
      ...formData,
      registered: 0,
      image: getRandomEmoji()
    };
    events.push(newEvent);
  }

  hideModal('eventFormModal');
  renderAdminPanel();
  renderEvents();
}

function getRandomEmoji() {
  const emojis = ['📚', '🎯', '🎨', '🎪', '🎬', '🎸', '🎮', '💡', '🔬', '🎓', '🏅', '🌟'];
  return emojis[Math.floor(Math.random() * emojis.length)];
}

// Authentication
function login(email, isAdmin = false) {
  currentUser = { email, isAdmin };
  document.getElementById('loginBtn').style.display = 'none';
  document.getElementById('userProfile').style.display = 'block';
  document.getElementById('userName').textContent = email;
  
  if (isAdmin) {
    document.querySelector('.admin-nav').style.display = 'block';
  }

  hideModal('loginModal');
}

function logout() {
  currentUser = null;
  userRegistrations = [];
  document.getElementById('loginBtn').style.display = 'block';
  document.getElementById('userProfile').style.display = 'none';
  document.querySelector('.admin-nav').style.display = 'none';
  document.getElementById('userProfile').classList.remove('active');
  switchView('home');
}

// Utility functions
function showModal(modalId) {
  document.getElementById(modalId).classList.add('active');
}

function hideModal(modalId) {
  document.getElementById(modalId).classList.remove('active');
}

function showConfirmation(title, message, onConfirm) {
  document.getElementById('confirmTitle').textContent = title;
  document.getElementById('confirmMessage').textContent = message;
  
  const confirmBtn = document.getElementById('confirmOk');
  const newConfirmBtn = confirmBtn.cloneNode(true);
  confirmBtn.parentNode.replaceChild(newConfirmBtn, confirmBtn);
  
  newConfirmBtn.addEventListener('click', () => {
    onConfirm();
    hideModal('confirmModal');
  });
  
  showModal('confirmModal');
}

function formatDate(dateStr) {
  const date = new Date(dateStr + 'T00:00:00');
  const options = { year: 'numeric', month: 'short', day: 'numeric' };
  return date.toLocaleDateString('en-US', options);
}

function convertTo24Hour(time12h) {
  const [time, modifier] = time12h.split(' ');
  let [hours, minutes] = time.split(':');
  
  if (hours === '12') {
    hours = '00';
  }
  
  if (modifier === 'PM') {
    hours = parseInt(hours, 10) + 12;
  }
  
  return `${hours}:${minutes}`;
}

function convertTo12Hour(time24h) {
  let [hours, minutes] = time24h.split(':');
  hours = parseInt(hours, 10);
  
  const modifier = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12 || 12;
  
  return `${hours.toString().padStart(2, '0')}:${minutes} ${modifier}`;
}

// Initialize app on load
init();