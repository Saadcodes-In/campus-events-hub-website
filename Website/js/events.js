
(function () {
  'use strict';

  // 14  Events
  const EVENTS_DATA = [
    {
      id: 'ev-1',
      title: 'HIU Annual Global Tech & Innovation Summit 2026',
      category: 'academic',
      categoryLabel: 'Academic',
      badgeClass: 'badge-academic',
      date: 'December 18, 2026',
      dateFormatted: '2026-12-18',
      time: '09:30 AM – 05:00 PM',
      venue: 'Grand Horizon Auditorium',
      organizer: 'Faculty of Computing & Engineering',
      image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1000&q=80',
      shortDesc: 'A premier academic conference featuring cutting-edge keynote panels on quantum computing, generative AI architectures, and robotics innovation.',
      longDesc: 'Join world-renowned computer scientists, researchers, and tech pioneers at the HIU Global Tech & Innovation Summit 2026. This full-day academic forum includes 6 keynote presentations, interactive technical poster showcases, and student research presentations with published conference proceedings.',
      capacity: 450,
      seatsRemaining: 78,
      registrationDeadline: 'December 15, 2026',
      featured: true,
      popular: true
    },
    {
      id: 'ev-2',
      title: 'International AI & Robotics Expo 2026',
      category: 'academic',
      categoryLabel: 'Academic',
      badgeClass: 'badge-academic',
      date: 'December 22, 2026',
      dateFormatted: '2026-12-22',
      time: '10:00 AM – 04:30 PM',
      venue: 'Silicon Innovation Exhibition Hall',
      organizer: 'RoboTech Guild & AI Circle',
      image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1000&q=80',
      shortDesc: 'Live demonstrations of autonomous quadcopters, robotic bipedal walkers, computer vision models, and student hardware innovations.',
      longDesc: 'Explore the future of intelligent systems at the International AI & Robotics Expo. Over 30 student project booths will showcase autonomous rovers, agricultural sensing drones, biomedical diagnostic AI models, and assistive robotics developed right here at Horizon International University.',
      capacity: 300,
      seatsRemaining: 42,
      registrationDeadline: 'December 20, 2026',
      featured: false,
      popular: true
    },
    {
      id: 'ev-3',
      title: 'Horizon Inter-University Debate Championship',
      category: 'academic',
      categoryLabel: 'Academic',
      badgeClass: 'badge-academic',
      date: 'January 12, 2027',
      dateFormatted: '2027-01-12',
      time: '01:00 PM – 06:00 PM',
      venue: 'Executive Seminar Suite C',
      organizer: 'Literary & Debating Society',
      image: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=1000&q=80',
      shortDesc: 'Parliamentary debate tournament addressing global climate treaties, economic sovereignty, and digital ethics in contemporary governance.',
      longDesc: 'The Horizon Inter-University Debate Championship gathers competitive parliamentary debaters from 16 regional universities. Teams engage in rigorous British Parliamentary format rounds adjudicated by certified international debate adjudicators.',
      capacity: 120,
      seatsRemaining: 18,
      registrationDeadline: 'January 08, 2027',
      featured: false,
      popular: false
    },
    {
      id: 'ev-4',
      title: 'BioTech Discoveries & Climate Symposium',
      category: 'academic',
      categoryLabel: 'Academic',
      badgeClass: 'badge-academic',
      date: 'January 20, 2027',
      dateFormatted: '2027-01-20',
      time: '10:00 AM – 03:30 PM',
      venue: 'Science Complex Lecture Theatre 1',
      organizer: 'School of Life Sciences',
      image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1000&q=80',
      shortDesc: 'Leading biotechnologists present breakthrough research in synthetic biology, biofuel synthesis, and sustainable circular economy frameworks.',
      longDesc: 'Horizon School of Life Sciences presents a collaborative research symposium focusing on biotechnological solutions for planetary conservation. Topics include CRISPR-guided agricultural resilience, carbon-sequestering microalgae cultivation, and biodegradable biopolymer replacements.',
      capacity: 180,
      seatsRemaining: 65,
      registrationDeadline: 'January 17, 2027',
      featured: false,
      popular: false
    },
    {
      id: 'ev-5',
      title: 'HIU Annual Starlight Cultural Gala',
      category: 'cultural',
      categoryLabel: 'Cultural',
      badgeClass: 'badge-cultural',
      date: 'December 28, 2026',
      dateFormatted: '2026-12-28',
      time: '06:00 PM – 10:30 PM',
      venue: 'Starlight Open-Air Amphitheater',
      organizer: 'Arts & Cultural Council',
      image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1000&q=80',
      shortDesc: 'A spectacular evening of classical symphony, contemporary dance troupes, world folk music, and theatrical light projections.',
      longDesc: 'The flagship cultural celebration of Horizon International University! Over 150 student performers take the stage at our iconic open-air amphitheater. Experience an unforgettable tapestry of instrumental music, traditional world dances, poetry slams, and an acoustic fireworks finale.',
      capacity: 800,
      seatsRemaining: 110,
      registrationDeadline: 'December 26, 2026',
      featured: true,
      popular: true
    },
    {
      id: 'ev-6',
      title: 'Campus Battle of the Bands 2026',
      category: 'cultural',
      categoryLabel: 'Cultural',
      badgeClass: 'badge-cultural',
      date: 'December 30, 2026',
      dateFormatted: '2026-12-30',
      time: '05:30 PM – 09:30 PM',
      venue: 'Central Quad Lawn',
      organizer: 'Harmonics Music Society',
      image: 'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?auto=format&fit=crop&w=1000&q=80',
      shortDesc: 'Eight student bands clash across indie rock, jazz fusion, electronic pop, and acoustic genres for the prestigious HIU Golden Pick award.',
      longDesc: 'Feel the rhythm as eight selected student bands deliver original sets on the Central Quad stage. Professional sound engineers, guest artist judges, and student crowd voting determine this year’s winner of the HIU Golden Pick and a recording studio grant.',
      capacity: 500,
      seatsRemaining: 85,
      registrationDeadline: 'December 27, 2026',
      featured: false,
      popular: false
    },
    {
      id: 'ev-7',
      title: 'Thespian Guild Winter Stage Play: "The Alchemist"',
      category: 'cultural',
      categoryLabel: 'Cultural',
      badgeClass: 'badge-cultural',
      date: 'January 08, 2027',
      dateFormatted: '2027-01-08',
      time: '07:00 PM – 09:45 PM',
      venue: 'Grand Horizon Auditorium',
      organizer: 'Thespian Guild Drama Club',
      image: 'https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?auto=format&fit=crop&w=1000&q=80',
      shortDesc: 'A captivating dramatic adaptation of Paulo Coelho’s literary masterpiece, produced entirely by HIU student actors and stage artists.',
      longDesc: 'Experience a mesmerizing live stage theatrical production featuring original musical compositions, period costumes, and dynamic atmospheric stage lighting. Follow Santiago’s journey across desert lands in pursuit of his personal destiny.',
      capacity: 350,
      seatsRemaining: 34,
      registrationDeadline: 'January 06, 2027',
      featured: false,
      popular: false
    },
    {
      id: 'ev-8',
      title: 'Horizon International Food & Heritage Fiesta',
      category: 'cultural',
      categoryLabel: 'Cultural',
      badgeClass: 'badge-cultural',
      date: 'January 16, 2027',
      dateFormatted: '2027-01-16',
      time: '11:00 AM – 05:00 PM',
      venue: 'Student Activity Center Plaza',
      organizer: 'International Student Association',
      image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=80',
      shortDesc: 'Taste dishes from over 40 countries prepared by our international student community alongside traditional music, crafts, and attire.',
      longDesc: 'Celebrate the global diversity of Horizon International University! Enjoy mouthwatering international culinary booths, traditional cultural attire parades, origami and calligraphy workshops, and live multicultural rhythm sessions.',
      capacity: 600,
      seatsRemaining: 140,
      registrationDeadline: 'January 14, 2027',
      featured: false,
      popular: false
    },
    {
      id: 'ev-9',
      title: 'Horizon Premier Intramural Football Cup',
      category: 'sports',
      categoryLabel: 'Sports',
      badgeClass: 'badge-sports',
      date: 'December 19, 2026',
      dateFormatted: '2026-12-19',
      time: '03:00 PM – 07:00 PM',
      venue: 'Olympic Sports Complex & Arena',
      organizer: 'Horizon Strikers Football Club',
      image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=1000&q=80',
      shortDesc: 'The final championship showdown between School of Engineering and School of Business for the university cup with halftime shows.',
      longDesc: 'The most anticipated football match of the semester! 2,000 spectators will pack the Olympic Sports Complex as the Engineering Titans take on the Business Knights. Features pre-match drumline performances and live stadium commentary.',
      capacity: 1200,
      seatsRemaining: 215,
      registrationDeadline: 'December 17, 2026',
      featured: false,
      popular: true
    },
    {
      id: 'ev-10',
      title: 'Thunderbolt 3v3 Inter-Department Basketball Clash',
      category: 'sports',
      categoryLabel: 'Sports',
      badgeClass: 'badge-sports',
      date: 'January 05, 2027',
      dateFormatted: '2027-01-05',
      time: '04:00 PM – 08:30 PM',
      venue: 'University Gymnasium Court A',
      organizer: 'Thunderbolts Basketball Association',
      image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=1000&q=80',
      shortDesc: 'Fast-paced, half-court 3v3 basketball action with 24 teams competing through knockout rounds and a 3-point shootout contest.',
      longDesc: 'Experience electrifying basketball action in our state-of-the-art indoor sports arena. High-energy beats, referee certification by the state basketball federation, and an open 3-point contest for audience members during the halftime break.',
      capacity: 400,
      seatsRemaining: 55,
      registrationDeadline: 'January 03, 2027',
      featured: false,
      popular: false
    },
    {
      id: 'ev-11',
      title: 'Titan Esports Winter Invitational',
      category: 'sports',
      categoryLabel: 'Sports',
      badgeClass: 'badge-sports',
      date: 'January 14, 2027',
      dateFormatted: '2027-01-14',
      time: '11:00 AM – 07:00 PM',
      venue: 'Silicon Innovation Exhibition Hall',
      organizer: 'Titan Esports Society',
      image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1000&q=80',
      shortDesc: 'Competitive LAN esports tournament featuring Valorant, Rocket League, and EA Sports FC 26 on ultra-fast gigabit fibre.',
      longDesc: 'Witness the ultimate digital showdown! 16 collegiate teams battle on 240Hz gaming rigs in the Innovation Hall. Features live on-stage caster shoutcasting, audience mini-tournaments, and VR gaming demonstration stations.',
      capacity: 250,
      seatsRemaining: 30,
      registrationDeadline: 'January 11, 2027',
      featured: false,
      popular: false
    },
    {
      id: 'ev-12',
      title: 'HIU Spring Mega Career & Internship Fair 2027',
      category: 'career',
      categoryLabel: 'Career',
      badgeClass: 'badge-career',
      date: 'January 25, 2027',
      dateFormatted: '2027-01-25',
      time: '09:00 AM – 04:00 PM',
      venue: 'Grand Horizon Auditorium & Exhibition Hall',
      organizer: 'University Career Advancement Center',
      image: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=1000&q=80',
      shortDesc: 'Over 85 top multinational employers offering paid summer internships, graduate management trainee roles, and on-the-spot interviews.',
      longDesc: 'HIU’s biggest recruitment event of the academic year. Meet recruiters from top software houses, financial institutions, engineering firms, creative agencies, and NGOs. Bring printed copies of your resume for immediate screening and portfolio critiques.',
      capacity: 1000,
      seatsRemaining: 180,
      registrationDeadline: 'January 22, 2027',
      featured: true,
      popular: true
    },
    {
      id: 'ev-13',
      title: 'Alumni Leadership & Executive Mentorship Mixer',
      category: 'career',
      categoryLabel: 'Career',
      badgeClass: 'badge-career',
      date: 'February 02, 2027',
      dateFormatted: '2027-02-02',
      time: '05:00 PM – 08:00 PM',
      venue: 'Faculty Club Lounge & Terrace',
      organizer: 'HIU Alumni Relations',
      image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1000&q=80',
      shortDesc: 'Connect intimately with prominent HIU alumni holding VP, Founder, and Director positions across diverse international industries.',
      longDesc: 'An exclusive networking evening for senior undergraduates and postgraduates. Enjoy light hors d’oeuvres and rotate through speed-mentoring tables with alumni working at Google, McKinsey, World Bank, Tesla, and NHS.',
      capacity: 90,
      seatsRemaining: 12,
      registrationDeadline: 'January 30, 2027',
      featured: false,
      popular: false
    },
    {
      id: 'ev-14',
      title: 'Tech Career Blueprint: Resume & Mock Interviews',
      category: 'career',
      categoryLabel: 'Career',
      badgeClass: 'badge-career',
      date: 'February 10, 2027',
      dateFormatted: '2027-02-10',
      time: '02:00 PM – 06:00 PM',
      venue: 'Executive Seminar Suite C',
      organizer: 'CodeCraft Society & Career Center',
      image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=80',
      shortDesc: 'Hands-on technical resume workshops, GitHub profile optimization, and live coding whiteboard interview walkthroughs.',
      longDesc: 'Master the technical hiring pipeline! Experienced software engineering managers will review your CVs, critique GitHub repositories, and conduct simulated FAANG-style whiteboard coding interviews with real-time actionable feedback.',
      capacity: 80,
      seatsRemaining: 16,
      registrationDeadline: 'February 07, 2027',
      featured: false,
      popular: false
    }
  ];

  // Helper to format HTML for a single event card
  function createEventCardHTML(event, isPopularSection = false) {
    return `
      <div class="col-lg-4 col-md-6 mb-4 event-item" data-category="${event.category}" data-title="${event.title.toLowerCase()}" data-id="${event.id}">
        <article class="event-card">
          <div class="event-thumb-wrap">
            <span class="event-badge ${event.badgeClass}">${event.categoryLabel}</span>
            <img src="${event.image}" alt="${event.title}" loading="lazy" onerror="this.src='images/campus/auditorium.svg';">
            <div class="event-date-pill">
              <i class="fa-regular fa-calendar" aria-hidden="true"></i>
              <span>${event.date}</span>
            </div>
          </div>
          <div class="event-body">
            <div class="event-meta">
              <span><i class="fa-regular fa-clock" aria-hidden="true"></i> ${event.time.split('–')[0].trim()}</span>
              <span><i class="fa-solid fa-location-dot" aria-hidden="true"></i> ${event.venue}</span>
            </div>
            <h3 class="event-title">${event.title}</h3>
            <p class="event-desc">${event.shortDesc}</p>
            <div class="event-footer">
              <button type="button" class="btn btn-sm btn-hiu-secondary view-event-btn" data-id="${event.id}">
                <i class="fa-solid fa-circle-info" aria-hidden="true"></i> Details
              </button>
              <button type="button" class="btn btn-sm btn-hiu-primary register-event-btn" data-id="${event.id}">
                <i class="fa-solid fa-ticket" aria-hidden="true"></i> Register
              </button>
            </div>
          </div>
        </article>
      </div>
    `;
  }

  // When someone clicks on details it fetches the event details and displays them on the scrre
  function showEventDetailsModal(eventId) {
    const event = EVENTS_DATA.find(e => e.id === eventId);
    if (!event) return;

    const modalTitle = document.getElementById('eventDetailsModalLabel');
    const modalImage = document.getElementById('eventModalImage');
    const modalBadge = document.getElementById('eventModalBadge');
    const modalDate = document.getElementById('eventModalDate');
    const modalTime = document.getElementById('eventModalTime');
    const modalVenue = document.getElementById('eventModalVenue');
    const modalOrganizer = document.getElementById('eventModalOrganizer');
    const modalSeats = document.getElementById('eventModalSeats');
    const modalDeadline = document.getElementById('eventModalDeadline');
    const modalDesc = document.getElementById('eventModalDesc');
    const modalRegisterBtn = document.getElementById('eventModalRegisterBtn');

    if (modalTitle) modalTitle.textContent = event.title;
    if (modalImage) {
      modalImage.src = event.image;
      modalImage.alt = event.title;
    }
    if (modalBadge) {
      modalBadge.className = `badge ${event.badgeClass} px-3 py-2 rounded-pill font-heading text-uppercase`;
      modalBadge.textContent = event.categoryLabel;
    }
    if (modalDate) modalDate.textContent = event.date;
    if (modalTime) modalTime.textContent = event.time;
    if (modalVenue) modalVenue.textContent = event.venue;
    if (modalOrganizer) modalOrganizer.textContent = event.organizer;
    if (modalSeats) {
      // Check stored updated seats
      const currentRemaining = getStoredSeatCount(event.id, event.seatsRemaining);
      modalSeats.innerHTML = `<strong>${currentRemaining}</strong> seats remaining (Capacity: ${event.capacity})`;
    }
    if (modalDeadline) modalDeadline.textContent = event.registrationDeadline;
    if (modalDesc) modalDesc.textContent = event.longDesc;

    if (modalRegisterBtn) {
      modalRegisterBtn.setAttribute('data-id', event.id);
      modalRegisterBtn.onclick = function () {
        // Close details modal
        const detailsModalEl = document.getElementById('eventDetailsModal');
        const detailsModal = bootstrap.Modal.getInstance(detailsModalEl);
        if (detailsModal) detailsModal.hide();

        // Open registration modal with event selected
        if (window.HIU_Registration && window.HIU_Registration.openModalWithEvent) {
          window.HIU_Registration.openModalWithEvent(event.id);
        }
      };
    }

    const detailsModalEl = document.getElementById('eventDetailsModal');
    if (detailsModalEl) {
      const modal = new bootstrap.Modal(detailsModalEl);
      modal.show();
    }
  }

  // Get seat count considering local demo registrations
  function getStoredSeatCount(eventId, defaultSeats) {
    try {
      const stored = localStorage.getItem('hiu_event_registrations');
      if (stored) {
        const regs = JSON.parse(stored);
        const count = regs.filter(r => r.eventId === eventId).length;
        return Math.max(0, defaultSeats - count);
      }
    } catch (e) {
      console.warn('Storage read error', e);
    }
    return defaultSeats;
  }

  // Initialize Events Rendering on events.html
  function initEventsPage() {
    const gridContainer = document.getElementById('all-events-grid');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const searchInput = document.getElementById('eventSearchInput');
    const countDisplay = document.getElementById('events-count-display');
    const emptyState = document.getElementById('events-empty-state');

    if (!gridContainer) return;

    // Render all 14 events initially
    let html = '';
    EVENTS_DATA.forEach(ev => {
      html += createEventCardHTML(ev);
    });
    gridContainer.innerHTML = html;

    // Attach click events to card buttons
    attachCardListeners(gridContainer);

    // Update filter counts
    updateFilterButtonCounts();

    // Check URL parameters for pre-selected category filter (?category=sports, etc.)
    const urlParams = new URLSearchParams(window.location.search);
    const categoryParam = urlParams.get('category');
    if (categoryParam) {
      const matchingBtn = document.querySelector(`.filter-btn[data-filter="${categoryParam.toLowerCase()}"]`);
      if (matchingBtn) {
        applyCategoryFilter(categoryParam.toLowerCase(), matchingBtn);
      }
    } else {
      updateDisplayCount(EVENTS_DATA.length, EVENTS_DATA.length);
    }

    // Filter button click handler
    filterButtons.forEach(btn => {
      btn.addEventListener('click', function () {
        const filterVal = this.getAttribute('data-filter');
        applyCategoryFilter(filterVal, this);
      });
    });

    // Search input handler
    if (searchInput) {
      searchInput.addEventListener('input', function () {
        const query = this.value.trim().toLowerCase();
        const activeBtn = document.querySelector('.filter-btn.active');
        const activeFilter = activeBtn ? activeBtn.getAttribute('data-filter') : 'all';
        filterEvents(activeFilter, query);
      });
    }

    function applyCategoryFilter(category, clickedBtn) {
      filterButtons.forEach(b => b.classList.remove('active'));
      if (clickedBtn) clickedBtn.classList.add('active');

      const query = searchInput ? searchInput.value.trim().toLowerCase() : '';
      filterEvents(category, query);
    }

    function filterEvents(category, query) {
      const allCards = gridContainer.querySelectorAll('.event-item');
      let visibleCount = 0;

      // Add brief transition
      gridContainer.classList.add('is-filtering');

      setTimeout(() => {
        allCards.forEach(card => {
          const cardCat = card.getAttribute('data-category');
          const cardTitle = card.getAttribute('data-title');

          const matchesCat = (category === 'all' || cardCat === category);
          const matchesQuery = (!query || cardTitle.includes(query));

          if (matchesCat && matchesQuery) {
            card.style.display = 'block';
            visibleCount++;
          } else {
            card.style.display = 'none';
          }
        });

        gridContainer.classList.remove('is-filtering');

        // Update count display
        updateDisplayCount(visibleCount, EVENTS_DATA.length, category);

        // Handle empty state
        if (emptyState) {
          if (visibleCount === 0) {
            emptyState.classList.remove('d-none');
          } else {
            emptyState.classList.add('d-none');
          }
        }
      }, 150);
    }

    function updateDisplayCount(visible, total, category = 'all') {
      if (!countDisplay) return;
      if (category === 'all') {
        countDisplay.textContent = `Showing all ${visible} of ${total} upcoming events`;
      } else {
        const catName = category.charAt(0).toUpperCase() + category.slice(1);
        countDisplay.textContent = `Showing ${visible} ${catName} event${visible === 1 ? '' : 's'}`;
      }
    }

    function updateFilterButtonCounts() {
      const counts = {
        all: EVENTS_DATA.length,
        academic: EVENTS_DATA.filter(e => e.category === 'academic').length,
        cultural: EVENTS_DATA.filter(e => e.category === 'cultural').length,
        sports: EVENTS_DATA.filter(e => e.category === 'sports').length,
        career: EVENTS_DATA.filter(e => e.category === 'career').length
      };

      filterButtons.forEach(btn => {
        const filter = btn.getAttribute('data-filter');
        const countSpan = btn.querySelector('.filter-count');
        if (countSpan && counts[filter] !== undefined) {
          countSpan.textContent = counts[filter];
        }
      });
    }
  }

  // Initialize Popular Events on index.html (Section 5)
  function initPopularEvents() {
    const popularGrid = document.getElementById('popular-events-grid');
    if (!popularGrid) return;

    // Filter 4 popular events
    const popularEvents = EVENTS_DATA.filter(e => e.popular).slice(0, 4);
    let html = '';
    popularEvents.forEach(ev => {
      html += createEventCardHTML(ev, true);
    });
    popularGrid.innerHTML = html;

    attachCardListeners(popularGrid);
  }

  // Attach Details & Register click listeners to event cards
  function attachCardListeners(container) {
    const detailBtns = container.querySelectorAll('.view-event-btn');
    detailBtns.forEach(btn => {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        const eventId = this.getAttribute('data-id');
        showEventDetailsModal(eventId);
      });
    });

    const registerBtns = container.querySelectorAll('.register-event-btn');
    registerBtns.forEach(btn => {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        const eventId = this.getAttribute('data-id');
        if (window.HIU_Registration && window.HIU_Registration.openModalWithEvent) {
          window.HIU_Registration.openModalWithEvent(eventId);
        }
      });
    });
  }

  // makes these func availible for other files
  window.HIU_Events = {
    getAll: () => [...EVENTS_DATA],
    getById: (id) => EVENTS_DATA.find(e => e.id === id),
    showDetails: showEventDetailsModal,
    getRemainingSeats: getStoredSeatCount
  };

  document.addEventListener('DOMContentLoaded', () => {
    initEventsPage();
    initPopularEvents();
    // Also attach to any static featured buttons on index.html and events.html
    attachCardListeners(document);
  });
})();
