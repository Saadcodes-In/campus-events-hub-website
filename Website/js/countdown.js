(function () {
  'use strict';

  // Target: December 18, 2026 at 09:30 AM
  const TARGET_DATE = new Date('2026-12-18T09:30:00');

  function initCountdown() {
    const daysEl = document.getElementById('countdown-days');
    const hoursEl = document.getElementById('countdown-hours');
    const minutesEl = document.getElementById('countdown-minutes');
    const secondsEl = document.getElementById('countdown-seconds');
    const statusEl = document.getElementById('countdown-status-message');
    const countdownContainer = document.getElementById('event-countdown-container');

    // Only run if countdown elements exist on current page
    if (!daysEl || !hoursEl || !minutesEl || !secondsEl) {
      return;
    }

    function padZero(num) {
      return num < 10 ? '0' + num : num.toString();
    }

    function updateTimer() {
      const now = new Date().getTime();
      const difference = TARGET_DATE.getTime() - now;

      if (difference <= 0) {
        // Event has commenced or passed
        daysEl.textContent = '00';
        hoursEl.textContent = '00';
        minutesEl.textContent = '00';
        secondsEl.textContent = '00';

        
        return;
      }

      // Time calculations
      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      // Render with pad
      daysEl.textContent = padZero(days);
      hoursEl.textContent = padZero(hours);
      minutesEl.textContent = padZero(minutes);
      secondsEl.textContent = padZero(seconds);
    }

    // Run immediately once, then set interval
    updateTimer();
    const timerInterval = setInterval(updateTimer, 1000);


    window.addEventListener('beforeunload', () => {
      clearInterval(timerInterval);
    });
  }

  document.addEventListener('DOMContentLoaded', initCountdown);
})();

