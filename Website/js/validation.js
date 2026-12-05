(function () {
  'use strict';

  // --- 1. Contact Form Handler ---
  function initContactForm() {
    const contactForm = document.getElementById('hiuContactForm');
    if (!contactForm) return;

    const alertBox = document.getElementById('contactAlertBox');

    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      if (alertBox) alertBox.innerHTML = '';

      const name = document.getElementById('contactName').value.trim();
      const email = document.getElementById('contactEmail').value.trim();
      const subject = document.getElementById('contactSubject').value.trim();
      const message = document.getElementById('contactMessage').value.trim();

      // Required field checks
      if (!name || !email || !subject || !message) {
        showContactError('Please fill out all required fields marked with an asterisk (*).');
        return;
      }

      // Email regex
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        showContactError('Please enter a valid email address (e.g., yourname@domain.com).');
        return;
      }

      if (message.length < 15) {
        showContactError('Please enter a descriptive message with at least 15 characters.');
        return;
      }

      // Save to localStorage
      const msgRef = `HIU-MSG-2026-${Math.floor(1000 + Math.random() * 9000)}`;
      const newMsg = {
        ref: msgRef,
        name: name,
        email: email,
        subject: subject,
        message: message,
        submittedAt: new Date().toISOString()
      };

      try {
        let savedMsgs = [];
        const existing = localStorage.getItem('hiu_contact_messages');
        if (existing) savedMsgs = JSON.parse(existing);
        savedMsgs.push(newMsg);
        localStorage.setItem('hiu_contact_messages', JSON.stringify(savedMsgs));
      } catch (err) {
        showContactError('Failed to save message to local storage. Please check browser settings.');
        return;
      }

      // Success
      contactForm.reset();
      showContactSuccess(msgRef);
    });

    function showContactError(msg) {
      if (!alertBox) return;
      alertBox.innerHTML = `
        <div class="alert alert-danger alert-dismissible fade show d-flex align-items-center gap-2" role="alert">
          <i class="fa-solid fa-circle-exclamation flex-shrink-0"></i>
          <div>${msg}</div>
          <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
        </div>
      `;
    }

    function showContactSuccess(ref) {
      const modalEl = document.getElementById('contactSuccessModal');
      if (modalEl) {
        const refSpan = document.getElementById('contactSuccessRef');
        if (refSpan) refSpan.textContent = ref;
        const modal = new bootstrap.Modal(modalEl);
        modal.show();
      } else {
        alert(`Message sent successfully!\nReference: ${ref}\nThe HIU Event Department will reply shortly.`);
      }
    }
  }

  // --- 2. Event Proposal Form Handler ---
  function initProposalForm() {
    const proposalForm = document.getElementById('hiuProposalForm');
    if (!proposalForm) return;

    const alertBox = document.getElementById('proposalAlertBox');

    // Set minimum date for the datepicker to tomorrow
    const dateInput = document.getElementById('propDate');
    if (dateInput) {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      const yyyy = tomorrow.getFullYear();
      const mm = String(tomorrow.getMonth() + 1).padStart(2, '0');
      const dd = String(tomorrow.getDate()).padStart(2, '0');
      dateInput.min = `${yyyy}-${mm}-${dd}`;
    }

    proposalForm.addEventListener('submit', function (e) {
      e.preventDefault();
      if (alertBox) alertBox.innerHTML = '';

      // Collect inputs
      const society = document.getElementById('propSociety').value.trim();
      const organizerName = document.getElementById('propOrganizerName').value.trim();
      const organizerEmail = document.getElementById('propOrganizerEmail').value.trim();
      const title = document.getElementById('propTitle').value.trim();
      const category = document.getElementById('propCategory').value;
      const proposedDate = document.getElementById('propDate').value;
      const startTime = document.getElementById('propStartTime').value;
      const endTime = document.getElementById('propEndTime').value;
      const venue = document.getElementById('propVenue').value;
      const participants = parseInt(document.getElementById('propParticipants').value, 10);
      const description = document.getElementById('propDescription').value.trim();
      const requirements = document.getElementById('propRequirements') ? document.getElementById('propRequirements').value.trim() : '';

      // Validation 1: All essential fields present
      if (!society || !organizerName || !organizerEmail || !title || !category || !proposedDate || !startTime || !endTime || !venue || isNaN(participants) || !description) {
        showProposalError('Please complete all required fields marked with an asterisk (*).');
        return;
      }

      // Validation 2: Email format
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(organizerEmail)) {
        showProposalError('Please enter a valid official email address for the organizer.');
        return;
      }


      

      // Validation 4: End time must be after start time
      if (startTime >= endTime) {
        showProposalError(`Invalid Event Timings: The ending time (${endTime}) must be strictly later than the starting time (${startTime}).`);
        return;
      }

      // Validation 5: Expected participants must be a positive number
      if (participants <= 0) {
        showProposalError('Expected participants must be a positive number greater than zero.');
        return;
      }

      // Validation 6: Description depth
      if (description.length < 25) {
        showProposalError('Please provide a more detailed event description and objective (at least 25 characters).');
        return;
      }

      // Generate Proposal ID
      const propRef = `HIU-PROP-2026-${Math.floor(10000 + Math.random() * 90000)}`;

      const newProposal = {
        ref: propRef,
        society: society,
        organizerName: organizerName,
        organizerEmail: organizerEmail,
        title: title,
        category: category,
        proposedDate: proposedDate,
        startTime: startTime,
        endTime: endTime,
        venue: venue,
        participants: participants,
        description: description,
        requirements: requirements,
        status: 'Pending Committee Review',
        submittedAt: new Date().toISOString()
      };

      // Store in localStorage
      try {
        let proposals = [];
        const existing = localStorage.getItem('hiu_event_proposals');
        if (existing) proposals = JSON.parse(existing);
        proposals.push(newProposal);
        localStorage.setItem('hiu_event_proposals', JSON.stringify(proposals));
      } catch (err) {
        showProposalError('Storage Error: Unable to save your proposal to browser storage. Please try again.');
        return;
      }

      // Reset form
      proposalForm.reset();

      // Show success modal
      showProposalSuccess(newProposal);
    });

    function showProposalError(msg) {
      if (!alertBox) return;
      alertBox.innerHTML = `
        <div class="alert alert-danger alert-dismissible fade show d-flex align-items-center gap-2" role="alert">
          <i class="fa-solid fa-triangle-exclamation flex-shrink-0"></i>
          <div>${msg}</div>
          <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
        </div>
      `;
      alertBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    function showProposalSuccess(prop) {
      const modalEl = document.getElementById('proposalSuccessModal');
      if (modalEl) {
        const refEl = document.getElementById('propSuccessRef');
        const titleEl = document.getElementById('propSuccessTitle');
        const dateEl = document.getElementById('propSuccessDate');
        const venueEl = document.getElementById('propSuccessVenue');

        if (refEl) refEl.textContent = prop.ref;
        if (titleEl) titleEl.textContent = prop.title;
        if (dateEl) dateEl.textContent = `${prop.proposedDate} (${prop.startTime} – ${prop.endTime})`;
        if (venueEl) venueEl.textContent = prop.venue;

        const modal = new bootstrap.Modal(modalEl);
        modal.show();
      } else {
        alert(`Event Proposal Submitted!\nProposal ID: ${prop.ref}\nEvent: ${prop.title}\nThe Student Affairs Committee will review within 3 business days.`);
      }
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    initContactForm();
    initProposalForm();
  });
})();

