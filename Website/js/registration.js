(function () {
  'use strict';

  const STORAGE_KEY = 'hiu_event_registrations';

  // Helper to load registrations from localStorage safely
  function getStoredRegistrations() {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.error('Failed to parse registrations from localStorage:', e);
      return [];
    }
  }

  // Helper to save registrations to localStorage safely
  function saveRegistrations(regs) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(regs));
      return true;
    } catch (e) {
      console.error('Failed to save to localStorage:', e);
      return false;
    }
  }

  // Generate unique ticket reference: HIU-REG-2026-XXXX
  function generateReferenceNumber() {
    const randomHex = Math.floor(10000 + Math.random() * 90000);
    return `HIU-REG-2026-${randomHex}`;
  }

  // Populate Event dropdown in Registration Modal
  function populateEventDropdown(selectedEventId = '') {
    const selectEl = document.getElementById('regEventSelect');
    if (!selectEl) return;

    if (!window.HIU_Events) return;
    const allEvents = window.HIU_Events.getAll();

    let html = '<option value="" disabled selected>-- Select an Upcoming Event --</option>';
    allEvents.forEach(ev => {
      const isSelected = (ev.id === selectedEventId) ? 'selected' : '';
      html += `<option value="${ev.id}" ${isSelected}>${ev.title} (${ev.date})</option>`;
    });
    selectEl.innerHTML = html;
  }

  // Open modal preselected with specific event ID
  function openRegistrationModalWithEvent(eventId) {
    populateEventDropdown(eventId);

    const regModalEl = document.getElementById('eventRegistrationModal');
    if (regModalEl) {
      const modal = bootstrap.Modal.getInstance(regModalEl) || new bootstrap.Modal(regModalEl);
      modal.show();
    }
  }

  // Main Registration Form Submission Handler
  function initRegistrationForm() {
    const form = document.getElementById('eventRegistrationForm');
    if (!form) return;

    const alertContainer = document.getElementById('regAlertContainer');

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (alertContainer) alertContainer.innerHTML = '';

      // Collect field values
      const fullName = document.getElementById('regFullName').value.trim();
      const email = document.getElementById('regEmail').value.trim().toLowerCase();
      const studentId = document.getElementById('regStudentId').value.trim().toUpperCase();
      const department = document.getElementById('regDepartment').value;
      const eventId = document.getElementById('regEventSelect').value;
      const phone = document.getElementById('regPhone').value.trim();

      // Validation 1: Required fields
      if (!fullName || !email || !studentId || !department || !eventId || !phone) {
        showError('Please complete all required fields marked with an asterisk (*).');
        return;
      }

      // Validation 2: Email format check
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        showError('Please enter a valid email address (e.g., student@hiu.edu).');
        return;
      }

      // Validation 3: Student ID format check (HIU-XXXX or at least 5 alphanumeric)
      if (studentId.length < 5) {
        showError('Please enter a valid Student ID (e.g., HIU-2024-8192).');
        return;
      }

      // Retrieve event details
      const event = window.HIU_Events ? window.HIU_Events.getById(eventId) : null;
      if (!event) {
        showError('Invalid event selected. Please select a valid event from the list.');
        return;
      }

      // Validation 4: Deadline check
      const deadlineDate = new Date(event.registrationDeadline + ' 23:59:59');
      if (new Date() > deadlineDate) {
        showError(`Registration for this event closed on ${event.registrationDeadline}.`);
        return;
      }

      // Validation 5: Capacity check
      const storedRegs = getStoredRegistrations();
      const currentEventRegs = storedRegs.filter(r => r.eventId === eventId);
      const remainingSeats = Math.max(0, event.seatsRemaining - currentEventRegs.length);

      if (remainingSeats <= 0) {
        showError(`Sorry! This event has reached full capacity (${event.capacity} seats). No more registrations are accepted.`);
        return;
      }

      // Validation 6: Duplicate registration check (prevent same student from registering twice for same event)
      const isDuplicate = storedRegs.some(r => {
        return r.eventId === eventId && (r.studentId === studentId || r.email === email);
      });

      if (isDuplicate) {
        showError(`Duplicate Registration Detected: Student with ID "${studentId}" or Email "${email}" is already registered for "${event.title}". Each student may only register once per event.`);
        return;
      }

      // Create Registration Object
      const refNumber = generateReferenceNumber();
      const newRegistration = {
        refNumber: refNumber,
        eventId: event.id,
        eventTitle: event.title,
        eventDate: event.date,
        eventTime: event.time,
        eventVenue: event.venue,
        eventCategory: event.categoryLabel,
        fullName: fullName,
        email: email,
        studentId: studentId,
        department: department,
        phone: phone,
        registeredAt: new Date().toISOString()
      };

      // Save to localStorage
      storedRegs.push(newRegistration);
      const saveOk = saveRegistrations(storedRegs);

      if (!saveOk) {
        showError('System storage error: Unable to save your registration to browser storage. Please check browser storage permissions and try again.');
        return;
      }

      // Clear form
      form.reset();

      // Hide Registration Modal
      const regModalEl = document.getElementById('eventRegistrationModal');
      const regModal = bootstrap.Modal.getInstance(regModalEl);
      if (regModal) regModal.hide();

      // Show Success Modal with ticket
      showSuccessModal(newRegistration);

      // Trigger custom event for other listeners
      window.dispatchEvent(new CustomEvent('hiu-registration-saved', { detail: newRegistration }));
    });

    function showError(msg) {
      if (!alertContainer) return;
      alertContainer.innerHTML = `
        <div class="alert alert-danger alert-dismissible fade show d-flex align-items-center gap-2" role="alert">
          <i class="fa-solid fa-triangle-exclamation flex-shrink-0"></i>
          <div>${msg}</div>
          <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
        </div>
      `;
      alertContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  // Display Success Modal
  function showSuccessModal(reg) {
    const modalEl = document.getElementById('registrationSuccessModal');
    if (!modalEl) {
      alert(`Registration Successful!\nReference Number: ${reg.refNumber}\nEvent: ${reg.eventTitle}`);
      return;
    }

    const refEl = document.getElementById('successRefNumber');
    const nameEl = document.getElementById('successStudentName');
    const idEl = document.getElementById('successStudentID');
    const titleEl = document.getElementById('successEventTitle');
    const dateEl = document.getElementById('successEventDate');
    const venueEl = document.getElementById('successEventVenue');

    if (refEl) refEl.textContent = reg.refNumber;
    if (nameEl) nameEl.textContent = reg.fullName;
    if (idEl) idEl.textContent = reg.studentId;
    if (titleEl) titleEl.textContent = reg.eventTitle;
    if (dateEl) dateEl.textContent = `${reg.eventDate} | ${reg.eventTime}`;
    if (venueEl) venueEl.textContent = reg.eventVenue;

    const modal = new bootstrap.Modal(modalEl);
    modal.show();
  }

  // Render "My Registrations" inside offcanvas or modal
  function renderMyRegistrations() {
    const listContainer = document.getElementById('myRegistrationsList');
    if (!listContainer) return;

    const regs = getStoredRegistrations();
    if (regs.length === 0) {
      listContainer.innerHTML = `
        <div class="text-center py-5">
          <i class="fa-regular fa-calendar-xmark fa-3x text-muted mb-3"></i>
          <h5 class="fw-bold">No Event Registrations Found</h5>
          <p class="text-secondary small">You haven't registered for any events yet in this browser session.</p>
          <a href="events.html" class="btn btn-sm btn-hiu-primary mt-2">
            <i class="fa-solid fa-compass"></i> Discover Events
          </a>
        </div>
      `;
      return;
    }

    let html = '';
    regs.forEach((r, idx) => {
      html += `
        <div class="card bg-surface border mb-3 shadow-sm" id="reg-card-${r.refNumber}">
          <div class="card-body">
            <div class="d-flex justify-content-between align-items-start mb-2">
              <span class="badge bg-primary-subtle text-primary fw-bold font-heading">
                ${r.eventCategory || 'Event'}
              </span>
              <span class="badge bg-success-subtle text-success font-monospace">
                ${r.refNumber}
              </span>
            </div>
            <h6 class="fw-bold mb-1">${r.eventTitle}</h6>
            <p class="small text-secondary mb-2">
              <i class="fa-regular fa-calendar text-coral me-1"></i> ${r.eventDate} &nbsp;|&nbsp;
              <i class="fa-solid fa-location-dot text-yellow me-1"></i> ${r.eventVenue}
            </p>
            <div class="d-flex justify-content-between align-items-center pt-2 border-top">
              <span class="small text-muted">Attendee: <strong>${r.fullName}</strong> (${r.studentId})</span>
              <button class="btn btn-sm btn-outline-danger cancel-reg-btn" data-ref="${r.refNumber}" title="Cancel Ticket">
                <i class="fa-solid fa-xmark"></i> Cancel
              </button>
            </div>
          </div>
        </div>
      `;
    });
    listContainer.innerHTML = html;

    // Attach cancellation handlers
    const cancelBtns = listContainer.querySelectorAll('.cancel-reg-btn');
    cancelBtns.forEach(btn => {
      btn.addEventListener('click', function () {
        const refToCancel = this.getAttribute('data-ref');
        if (confirm(`Are you sure you wish to cancel registration ticket ${refToCancel}?`)) {
          cancelRegistration(refToCancel);
        }
      });
    });
  }

  function cancelRegistration(refNumber) {
    let regs = getStoredRegistrations();
    regs = regs.filter(r => r.refNumber !== refNumber);
    saveRegistrations(regs);
    renderMyRegistrations();
  }

  // Setup Global Nav "My Registrations" buttons if clicked
  function initMyRegistrationsListeners() {
    const myRegTriggers = document.querySelectorAll('.view-my-registrations-btn');
    myRegTriggers.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        renderMyRegistrations();
        const myRegModalEl = document.getElementById('myRegistrationsModal');
        if (myRegModalEl) {
          const modal = bootstrap.Modal.getInstance(myRegModalEl) || new bootstrap.Modal(myRegModalEl);
          modal.show();
        }
      });
    });
  }

  // Expose API
  window.HIU_Registration = {
    openModalWithEvent: openRegistrationModalWithEvent,
    getRegistrations: getStoredRegistrations,
    cancel: cancelRegistration
  };

  document.addEventListener('DOMContentLoaded', () => {
    populateEventDropdown();
    initRegistrationForm();
    initMyRegistrationsListeners();
  });
})();

