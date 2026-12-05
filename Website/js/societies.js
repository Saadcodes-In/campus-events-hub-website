

(function () {
  'use strict';

  const STORAGE_KEY = 'hiu_society_memberships';

  // 12 Fictional Societies (3 per category)
  const SOCIETIES_DATA = [
    // 1. Technical Societies
    {
      id: 'soc-codecraft',
      category: 'technical',
      categoryLabel: 'Technical Society',
      name: 'CodeCraft Development Society',
      logo: 'images/societies/codecraft.svg',
      accentColor: '#2563EB',
      description: 'HIU’s premier software engineering and competitive programming club. We build open-source campus tools, host monthly hackathons, and prep members for FAANG coding interviews.',
      activities: 'Weekly algorithm meetups, Full-stack web workshops, Annual 36-hour HackHIU hackathon.',
      president: 'Aarav Patel (Computer Science ’27)',
      email: 'codecraft@societies.hiu.edu',
      social: 'https://github.com/hiu-codecraft',
      membersCount: 240
    },
    {
      id: 'soc-robotech',
      category: 'technical',
      categoryLabel: 'Technical Society',
      name: 'RoboTech & Automation Guild',
      logo: 'images/societies/robotech.svg',
      accentColor: '#0284C7',
      description: 'Hands-on embedded engineering, aerial quadcopters, microcontrollers, and autonomous rover development for national collegiate robotics championships.',
      activities: 'PCB design clinics, Battle-bot construction, Arduino & ROS robotics masterclasses.',
      president: 'Elena Rostova (Mechatronics ’26)',
      email: 'robotech@societies.hiu.edu',
      social: 'https://instagram.com/hiu_robotech',
      membersCount: 175
    },
    {
      id: 'soc-ai-circle',
      category: 'technical',
      categoryLabel: 'Technical Society',
      name: 'Horizon AI & Data Science Circle',
      logo: 'images/societies/ai-circle.svg',
      accentColor: '#6D4AFF',
      description: 'Dedicated to machine learning research, deep neural networks, computer vision, and responsible artificial intelligence policy discussion.',
      activities: 'Kaggle competitions, Paper reading group, LLM application sprints, Industry guest panels.',
      president: 'Marcus Chen (Data Science ’26)',
      email: 'ai-circle@societies.hiu.edu',
      social: 'https://linkedin.com/company/hiu-ai-circle',
      membersCount: 310
    },

    // 2. Arts & Cultural Societies
    {
      id: 'soc-thespian',
      category: 'cultural',
      categoryLabel: 'Arts & Cultural Society',
      name: 'Thespian Guild Drama Club',
      logo: 'images/societies/thespian.svg',
      accentColor: '#E11D48',
      description: 'Bringing classical tragedy, modern comedy, and improv theatre to life on the university main stage through dynamic student acting and directing.',
      activities: 'Semester major stage production, Improv comedy nights, Stagecraft and lighting design clinics.',
      president: 'Sophia Laurent (Literature & Arts ’27)',
      email: 'thespians@societies.hiu.edu',
      social: 'https://instagram.com/hiu_thespians',
      membersCount: 130
    },
    {
      id: 'soc-harmonics',
      category: 'cultural',
      categoryLabel: 'Arts & Cultural Society',
      name: 'Harmonics Music Society',
      logo: 'images/societies/harmonics.svg',
      accentColor: '#9333EA',
      description: 'Uniting vocalists, acoustic instrumentalists, jazz bands, and electronic music producers in collaborative jams and campus concert showcases.',
      activities: 'Open-mic coffeehouse sessions, Battle of the Bands, Music studio production tutorials.',
      president: 'Julian Rivera (Musicology ’26)',
      email: 'harmonics@societies.hiu.edu',
      social: 'https://youtube.com/@hiu_harmonics',
      membersCount: 220
    },
    {
      id: 'soc-palette',
      category: 'cultural',
      categoryLabel: 'Arts & Cultural Society',
      name: 'Palette & Lens Creative Society',
      logo: 'images/societies/palette-lens.svg',
      accentColor: '#EC4899',
      description: 'Visual arts collective celebrating fine art painting, digital illustration, graphic design, and documentary campus photography.',
      activities: 'Gallery art exhibitions, Darkroom photography walks, Digital UI/UX & poster design jams.',
      president: 'Maya Tanaka (Fine Arts ’27)',
      email: 'palette@societies.hiu.edu',
      social: 'https://instagram.com/hiu_palette_lens',
      membersCount: 160
    },

    // 3. Sports Societies
    {
      id: 'soc-football',
      category: 'sports',
      categoryLabel: 'Sports Society',
      name: 'Horizon Strikers Football Club',
      logo: 'images/societies/football.svg',
      accentColor: '#EA580C',
      description: 'Competitive 11-a-side and intramural 7-a-side soccer club representing HIU across inter-university varsity leagues and local tournaments.',
      activities: 'Bi-weekly training drills, Intramural league fixtures, Conditioning camps, Stadium watch parties.',
      president: 'Tariq Al-Mansoor (Sports Science ’26)',
      email: 'football@societies.hiu.edu',
      social: 'https://instagram.com/hiu_strikers',
      membersCount: 190
    },
    {
      id: 'soc-thunderbolts',
      category: 'sports',
      categoryLabel: 'Sports Society',
      name: 'Thunderbolts Basketball Association',
      logo: 'images/societies/thunderbolts.svg',
      accentColor: '#F59E0B',
      description: 'High-octane hoops action! Managing varsity men’s and women’s basketball squads alongside casual weekly open court pickup games.',
      activities: 'Inter-department 3v3 cup, Skills and shooting clinics, Collegiate tournament tours.',
      president: 'Jordan Miller (Business Admin ’27)',
      email: 'thunderbolts@societies.hiu.edu',
      social: 'https://instagram.com/hiu_thunderbolts',
      membersCount: 145
    },
    {
      id: 'soc-esports',
      category: 'sports',
      categoryLabel: 'Sports Society',
      name: 'Titan Esports & Gaming League',
      logo: 'images/societies/titan-esports.svg',
      accentColor: '#8B5CF6',
      description: 'Competitive collegiate esports roster and casual gaming society with official teams in Valorant, League of Legends, CS2, and Rocket League.',
      activities: 'Campus LAN festivals, Inter-collegiate tournaments, Casting workshops, Community smash brawls.',
      president: 'Liam Vance (Software Eng ’26)',
      email: 'esports@societies.hiu.edu',
      social: 'https://discord.gg/hiu-titans',
      membersCount: 380
    },

    // 4. Social Welfare Societies
    {
      id: 'soc-ecohorizon',
      category: 'welfare',
      categoryLabel: 'Social Welfare Society',
      name: 'EcoHorizon Sustainability League',
      logo: 'images/societies/ecohorizon.svg',
      accentColor: '#059669',
      description: 'Driving climate justice, waste reduction, native reforestation, and clean renewable energy awareness across HIU and regional municipal communities.',
      activities: 'Campus tree planting drives, Zero-plastic cafeteria initiatives, E-waste collection drives.',
      president: 'Amara Okafor (Environmental Science ’26)',
      email: 'ecohorizon@societies.hiu.edu',
      social: 'https://instagram.com/hiu_ecohorizon',
      membersCount: 260
    },
    {
      id: 'soc-compassion',
      category: 'welfare',
      categoryLabel: 'Social Welfare Society',
      name: 'Compassion in Action Outreach',
      logo: 'images/societies/compassion.svg',
      accentColor: '#DC2626',
      description: 'Student-led humanitarian community organizing disaster relief supplies, voluntary youth tutoring, and seasonal Red Cross blood drives.',
      activities: 'Quarterly campus blood donation camp, Underprivileged youth STEM tutoring, Winter clothing drive.',
      president: 'Nadia Solis (Psychology ’27)',
      email: 'compassion@societies.hiu.edu',
      social: 'https://instagram.com/hiu_compassion',
      membersCount: 290
    },
    {
      id: 'soc-wellbeing',
      category: 'welfare',
      categoryLabel: 'Social Welfare Society',
      name: 'Wellbeing & Peer Counseling Network',
      logo: 'images/societies/wellbeing.svg',
      accentColor: '#0284C7',
      description: 'Fostering a supportive, de-stigmatized campus mental health environment through peer-to-peer listening circles, stress management, and mindfulness.',
      activities: 'Exam-season pet therapy days, Guided mindfulness meditation, Mental health first-aid workshops.',
      president: 'Kiran Sharma (Cognitive Science ’26)',
      email: 'wellbeing@societies.hiu.edu',
      social: 'https://instagram.com/hiu_wellbeing',
      membersCount: 215
    }
  ];

  // Render Societies onto societies.html categorized grids
  function renderSocieties() {
    const categories = ['technical', 'cultural', 'sports', 'welfare'];

    categories.forEach(cat => {
      const container = document.getElementById(`societies-${cat}-grid`);
      if (!container) return;

      const filtered = SOCIETIES_DATA.filter(s => s.category === cat);
      let html = '';

      filtered.forEach(soc => {
        html += `
          <div class="col-lg-4 col-md-6 mb-4">
            <article class="society-card h-100">
              <div class="d-flex align-items-center gap-3 mb-3">
                <div class="society-logo-wrapper" style="background-color: ${soc.accentColor}15; border: 1px solid ${soc.accentColor}30;">
                  <img src="${soc.logo}" alt="${soc.name} Emblem" loading="lazy">
                </div>
                <div>
                  <span class="badge px-2 py-1 rounded-pill small mb-1" style="background-color: ${soc.accentColor}20; color: ${soc.accentColor}; font-weight: 700;">
                    ${soc.categoryLabel}
                  </span>
                  <div class="small text-muted"><i class="fa-solid fa-users me-1"></i> ${soc.membersCount}+ Members</div>
                </div>
              </div>

              <h3 class="society-name">${soc.name}</h3>
              <div class="society-lead">
                <i class="fa-solid fa-user-tie"></i> President: ${soc.president}
              </div>
              <p class="society-desc">${soc.description}</p>

              <div class="society-activities">
                <strong><i class="fa-solid fa-list-check me-1 text-purple"></i> Key Activities:</strong>
                ${soc.activities}
              </div>

              <div class="society-footer">
                <div class="society-social-links">
                  <a href="${soc.social}" target="_blank" rel="noopener noreferrer" title="Official Profile">
                    <i class="fa-brands fa-instagram"></i>
                  </a>
                  <a href="mailto:${soc.email}" title="Email Society">
                    <i class="fa-solid fa-envelope"></i>
                  </a>
                </div>
                <button type="button" class="btn btn-sm btn-hiu-primary join-society-btn" data-id="${soc.id}" data-name="${soc.name}">
                  <i class="fa-solid fa-user-plus me-1"></i> Join Society
                </button>
              </div>
            </article>
          </div>
        `;
      });

      container.innerHTML = html;
    });

    attachSocietyListeners();
  }

  // Populate Society Select inside Join Modal
  function populateSocietyDropdown(selectedId = '') {
    const selectEl = document.getElementById('joinSocietySelect');
    if (!selectEl) return;

    let html = '<option value="" disabled selected>-- Select a Society to Join --</option>';
    SOCIETIES_DATA.forEach(s => {
      const isSelected = (s.id === selectedId) ? 'selected' : '';
      html += `<option value="${s.id}" ${isSelected}>${s.name} (${s.categoryLabel})</option>`;
    });
    selectEl.innerHTML = html;
  }

  // Open Join Modal
  function openJoinModal(societyId) {
    populateSocietyDropdown(societyId);
    const modalEl = document.getElementById('joinSocietyModal');
    if (modalEl) {
      const modal = bootstrap.Modal.getInstance(modalEl) || new bootstrap.Modal(modalEl);
      modal.show();
    }
  }

  // Attach button listeners
  function attachSocietyListeners() {
    const joinButtons = document.querySelectorAll('.join-society-btn');
    joinButtons.forEach(btn => {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        const socId = this.getAttribute('data-id');
        openJoinModal(socId);
      });
    });
  }

  // Form submission handler
  function initJoinForm() {
    const form = document.getElementById('joinSocietyForm');
    if (!form) return;

    const alertContainer = document.getElementById('joinAlertContainer');

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (alertContainer) alertContainer.innerHTML = '';

      const name = document.getElementById('joinStudentName').value.trim();
      const email = document.getElementById('joinEmail').value.trim().toLowerCase();
      const studentId = document.getElementById('joinStudentId').value.trim().toUpperCase();
      const department = document.getElementById('joinDepartment').value;
      const societyId = document.getElementById('joinSocietySelect').value;
      const statement = document.getElementById('joinReason') ? document.getElementById('joinReason').value.trim() : '';

      // Validation
      if (!name || !email || !studentId || !department || !societyId) {
        showError('Please fill in all required fields marked with an asterisk (*).');
        return;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        showError('Please provide a valid university email address.');
        return;
      }

      const society = SOCIETIES_DATA.find(s => s.id === societyId);
      if (!society) {
        showError('Please select a valid society.');
        return;
      }

      // Check duplicates in localStorage
      let memberships = [];
      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) memberships = JSON.parse(stored);
      } catch (err) {
        console.warn('Membership storage error:', err);
      }

      const isDuplicate = memberships.some(m => m.societyId === societyId && (m.studentId === studentId || m.email === email));
      if (isDuplicate) {
        showError(`You have already submitted an active membership application for ${society.name}. Please allow up to 48 hours for the Society Committee to review your application.`);
        return;
      }

      // Generate Reference Code
      const refCode = `HIU-SOC-2026-${Math.floor(1000 + Math.random() * 9000)}`;

      const newMembership = {
        refCode: refCode,
        societyId: society.id,
        societyName: society.name,
        studentName: name,
        email: email,
        studentId: studentId,
        department: department,
        statement: statement,
        appliedAt: new Date().toISOString()
      };

      memberships.push(newMembership);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(memberships));
      } catch (err) {
        showError('Unable to save membership record to browser storage. Please try again.');
        return;
      }

      form.reset();

      // Hide Join Modal
      const modalEl = document.getElementById('joinSocietyModal');
      const modal = bootstrap.Modal.getInstance(modalEl);
      if (modal) modal.hide();

      // Show confirmation
      showJoinSuccessModal(newMembership);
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
    }
  }

  function showJoinSuccessModal(mem) {
    const successModalEl = document.getElementById('joinSuccessModal');
    if (!successModalEl) {
      alert(`Membership Application Submitted!\nReference: ${mem.refCode}\nSociety: ${mem.societyName}`);
      return;
    }

    const refEl = document.getElementById('joinSuccessRef');
    const socEl = document.getElementById('joinSuccessSoc');
    const nameEl = document.getElementById('joinSuccessName');

    if (refEl) refEl.textContent = mem.refCode;
    if (socEl) socEl.textContent = mem.societyName;
    if (nameEl) nameEl.textContent = `${mem.studentName} (${mem.studentId})`;

    const modal = new bootstrap.Modal(successModalEl);
    modal.show();
  }

  // Expose API
  window.HIU_Societies = {
    getAll: () => [...SOCIETIES_DATA],
    getById: (id) => SOCIETIES_DATA.find(s => s.id === id),
    openJoin: openJoinModal
  };

  document.addEventListener('DOMContentLoaded', () => {
    renderSocieties();
    populateSocietyDropdown();
    initJoinForm();
  });
})();

