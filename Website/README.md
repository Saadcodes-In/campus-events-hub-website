# Campus Events Hub — Horizon International University (HIU)

> A modern, vibrant, and interactive university event-management web platform designed and developed with the **Vibrant Campus Editorial** aesthetic.

![Campus Events Hub Banner](images/campus/auditorium.svg)

---

## 1. Project Overview

**Campus Events Hub** is the central digital gateway for **Horizon International University (HIU)**, a fictional world-class academic institution. The platform enables students, faculty members, society leaders, and visitors to discover university happenings, register for activities, explore student clubs, book campus venues, and submit official event proposals.

### Key Highlights
- **Vibrant Campus Editorial Theme**: Bold typography (`Poppins` + `Inter`), rich primary Navy branding (`#172554`), interactive Purple accents (`#6D4AFF`), Coral (`#FF6B6B`), and Yellow highlights (`#FFC857`).
- **Complete 6-Page Architecture**: Fully interconnected HTML5 pages sharing a sticky responsive navigation bar, footer, theme engine, and data layer.
- **Theme Switching System**: Persistent Light & Dark modes powered by CSS Custom Properties and `localStorage`.
- **Zero Heavy Frameworks**: Pure HTML5, CSS3, Vanilla JavaScript (ES6+), and Bootstrap 5.3.3 via official CDN.
- **Interactive Event Lifecycle**: Real-time live countdown timer, 14 rich sample events, category filtering, keyword search, detailed event modals, instant seat capacity checks, and duplicate-prevention ticketing.
- **Clubs & Societies Hub**: 12 chartered student organizations across Technical, Cultural, Sports, and Social Welfare sectors with interactive membership applications.
- **Downloadable Document Center**: Functional, compliant PDF forms for event proposals, venue reservations, security clearances, and AV requisitions.

---

## 2. File & Directory Structure

```
Campus-Events-Hub/
│
├── index.html                  # Welcome & Flagship Showcase Page
├── news.html                   # Department News, Carousel & Circulars
├── events.html                 # Upcoming Events, Filters & Registration
├── societies.html              # Clubs & Societies Directory & Applications
├── resources.html              # Venue Booking, Rules, PDF Forms & FAQs
├── contact.html                # Contact Desk, Event Proposal Form & Map
│
├── css/
│   ├── style.css               # Core design tokens, light/dark themes, layout
│   ├── animations.css          # Keyframes, hover interactions, scroll reveals
│   └── responsive.css          # Breakpoints (Mobile, Tablet, Desktop, Widescreen)
│
├── js/
│   ├── theme.js                # Dark/Light mode toggle & localStorage persistence
│   ├── countdown.js            # Real-time ticking countdown with future date logic
│   ├── events.js               # 14 event records, dynamic filters & modal logic
│   ├── registration.js         # Ticket registration, validation & duplicate prevention
│   ├── societies.js            # 12 society records & membership application handler
│   ├── validation.js           # Contact & Event Proposal validation with logic checks
│   └── main.js                 # Active navigation, sticky bar, scroll reveals, back-to-top
│
├── images/
│   ├── logo/
│   │   └── hiu-logo.svg        # Official HIU University Crest & Typography
│   ├── societies/              # 12 custom vector SVG badges for all societies
│   │   ├── codecraft.svg
│   │   ├── robotech.svg
│   │   ├── ai-circle.svg
│   │   ├── thespian.svg
│   │   ├── harmonics.svg
│   │   ├── palette-lens.svg
│   │   ├── football.svg
│   │   ├── thunderbolts.svg
│   │   ├── titan-esports.svg
│   │   ├── ecohorizon.svg
│   │   ├── compassion.svg
│   │   └── wellbeing.svg
│   ├── campus/                 # Campus venue blueprints & facility vectors
│   │   ├── auditorium.svg
│   │   ├── amphitheater.svg
│   │   ├── sports-complex.svg
│   │   ├── innovation-hall.svg
│   │   └── seminar-room.svg
│   └── events/                 # Fallback graphics
│
└── assets/
    └── documents/              # Functional official university PDF documents
        ├── HIU-Event-Proposal-Form.pdf
        ├── HIU-Venue-Booking-Form.pdf
        ├── HIU-Event-Permission-Form.pdf
        └── HIU-Equipment-Request-Form.pdf
```

---

## 3. Page-by-Page Feature Tour

### Page 1: Welcome Page (`index.html`)
- **Sticky Navigation**: Responsive navbar with animated active state, mobile collapse, and dark/light toggle.
- **Hero Section**: Editorial headline *"Your Campus. Your Community. Your Events."*, dual call-to-action buttons (*Explore Events* and *Submit an Event*), live metrics counter, floating visual shapes, and high-impact photography.
- **Next Big Event Banner**: Prominent flagship showcase with a live JavaScript countdown timer ticking every second toward **December 18, 2026**, calculating Days, Hours, Minutes, and Seconds with leading zeroes and state messaging.
- **Explore by Category**: 4 interactive cards (Academic, Cultural, Sports, Career) with direct deep-links that auto-filter `events.html?category=...`.
- **Popular Events Grid**: 4 curated high-demand events rendered dynamically via JavaScript with quick *Details* and *Register* triggers.
- **Department Announcements**: 3 recent administrative bulletins linking directly to circular details in `news.html`.
- **Call to Action**: High-contrast proposal invitation banner linking to the proposal form.

### Page 2: Department News (`news.html`)
- **Featured News Carousel**: Bootstrap 5 carousel with 4 automatic slides, indicators, control arrows, responsive images, and direct article links.
- **Active Circulars Accordion**: Detailed, expandable circulars for Cultural Fest stage auditions, Sports Week rosters, Career Fair booths, Robotics masterclasses, and Mid-Semester Society recruitment.
- **Category Filter Pills**: Quick-jump navigation across General, Academic, Cultural, Sports, and Career updates.
- **Previous Announcements Archive**: 6 organized cards displaying past circulars, fire safety updates, Wi-Fi 7 gigabit rollout notices, and zero-waste guidelines.

### Page 3: Upcoming Events (`events.html`)
- **Category Filters**: Instant JavaScript filtering across *All Events*, *Academic*, *Cultural*, *Sports*, and *Career* with live counter updates (e.g., *"Showing 4 Academic events"*).
- **Search Bar**: Real-time keyword filter filtering event titles on keystroke.
- **14 Realistic Events**: Richly populated events with category badges, dates, venues, organizers, and short descriptions.
- **Dynamic Event Details Modal**: Populates high-res imagery, organizer, start/end times, venue, remaining seats, and registration deadline.
- **Event Registration Form**:
  - Validates required fields, university email format (`@hiu.edu` or valid email), and student ID.
  - Prevents duplicate registration for the same student on the same event.
  - Checks live seat capacity and registration deadlines.
  - Generates official ticket reference code (`HIU-REG-2026-XXXXX`).
  - Displays printable confirmation ticket.
- **"My Tickets" Vault**: Persistent student modal allowing attendees to review active registrations or cancel tickets.

### Page 4: Clubs & Societies (`societies.html`)
- **4 Society Disciplines**: Technical, Arts & Cultural, Sports, and Social Welfare.
- **12 Chartered Societies**: Detailed cards with custom SVG emblems, faculty advisors, president contacts, social media links, and member counts.
- **Interactive Join Society Modal**: Allows students to submit membership applications with validation, duplicate submission checks, and unique tracking codes (`HIU-SOC-2026-XXXX`).

### Page 5: Resource Center (`resources.html`)
- **Accessible Bootstrap 5 Tabs**:
  1. **Venue Booking**: Interactive specs, capacities, and AV equipment for Grand Auditorium (1,200 seats), Open-Air Amphitheater (800 seats), Sports Complex (2,500 seats), Innovation Hall (600 seats), and Seminar Suite C (150 seats).
  2. **Event Rules & Safety**: 3-stage approval workflow, fire safety rules, sound curfew policies (85 dB / 10:30 PM), and zero-waste sustainability requirements.
  3. **Downloadable Forms**: Real, fully compliant PDF downloads for offline paperwork.
  4. **Frequently Asked Questions**: Accordion addressing ticketing, cancellations, lead times, society charters, certificates, and VIP guest security passes.

### Page 6: Contact & Event Proposal (`contact.html`)
- **Helpdesk Contact Form**: Validates inputs, handles inquiries, saves to storage, and generates reference code (`HIU-MSG-2026-XXXX`).
- **Official Event Proposal Form**:
  - Future date validation (enforces date > today).
  - Logical time validation (enforces End Time > Start Time).
  - Positive participant count validation (> 0).
  - Description depth check (minimum 25 characters).
  - Generates official Proposal ID (`HIU-PROP-2026-XXXXX`) upon submission.
- **University Campus Location**: Fictional campus address (*100 Innovation Park, Academic Boulevard*) with responsive Google Maps integration and transparent demonstration labelling.

---

## 4. Design System & Theme Variables

### Color Palette
| Token | Hex Value | Usage |
|---|---|---|
| Deep Navy | `#172554` | Primary branding, headers, dark mode surfaces |
| Vibrant Purple | `#6D4AFF` | Interactive accents, primary buttons, badges |
| Coral | `#FF6B6B` | Cultural category accent, urgency badges, CTAs |
| Golden Yellow | `#FFC857` | Highlight accents, icons, star ratings |
| Academic Blue | `#2563EB` | Academic category accent |
| Sports Orange | `#F97316` | Athletics category accent |
| Career Green | `#10B981` | Career category accent |
| Off-White | `#F4F5FA` | Light theme page canvas background |

### Typography
- **Headings**: `'Poppins', sans-serif` (Weights: 500, 600, 700, 800)
- **Body & Data**: `'Inter', sans-serif` (Weights: 300, 400, 500, 600, 700)

---

## 5. Running the Website Locally

Since the project uses pure client-side web technologies (HTML5, CSS3, Vanilla JS, Bootstrap 5 CDN), you do not need Node.js or build tools.

### Option A: Direct Browser Opening
1. Double-click `index.html` in your file explorer.
2. The website will open in any modern browser (Chrome, Edge, Firefox, Safari).

### Option B: Python Local Server (Recommended for smooth path resolution)
Open a terminal in the project directory and run:

```bash
# Python 3
python -m http.server 8080
```

Then visit in your browser:
```
http://localhost:8080
```

---

## 6. Data Storage & Backend Integration Roadmap

### Current Client-Side Architecture (Demonstration)
The current implementation utilizes browser `localStorage` under distinct keys:
- `hiu_theme_preference`: Stores `'light'` or `'dark'`.
- `hiu_event_registrations`: Stores confirmed event registrations, attendee details, and reference codes.
- `hiu_society_memberships`: Stores student society joining applications.
- `hiu_event_proposals`: Stores submitted event proposals and requirements.
- `hiu_contact_messages`: Stores general student inquiries.

> **Transparency Note**: Browser `localStorage` is scoped exclusively to the user's local browser and device. It is ideal for prototyping and frontend demonstrations, but not intended for genuine shared university multi-user data management.

### Production Backend Integration (Firebase / Supabase)
To transition to a centralized production university database:
1. **Database Schema**:
   - `events` table (id, title, category, date, venue, capacity, seats_remaining).
   - `registrations` table (ref_number, event_id, student_id, student_email, created_at).
   - `proposals` table (proposal_id, society_name, organizer_email, status, proposed_date).
2. **Security Rules**:
   - Only authenticated students (`@hiu.edu`) can create registrations.
   - Enforce uniqueness constraint on `(event_id, student_id)`.
   - Prevent client writes to `seats_remaining` without atomic server-side decrement transactions.
3. **API Keys**: Store API keys in environment variables; never hardcode secret admin tokens into frontend scripts.

---

## 7. Final Quality Verification Checklist

- [x] All 6 pages exist and link seamlessly to one another.
- [x] Consistent branding, color scheme, and typography across all pages.
- [x] Dark Mode and Light Mode work with instant persistence across pages.
- [x] Real-time live countdown timer ticks accurately and prevents negative numbers.
- [x] Event category filters update dynamically with zero page reloads.
- [x] Event Details modal populates correct information dynamically.
- [x] Registration form validates inputs and blocks duplicate registrations.
- [x] Printable ticket confirmation displays valid reference numbers.
- [x] "My Tickets" vault allows students to inspect and cancel tickets.
- [x] News carousel auto-slides with responsive touch and arrow navigation.
- [x] Accordion panels expand and collapse smoothly.
- [x] Resource Center tabs switch cleanly with keyboard accessibility.
- [x] All 4 downloadable official PDF forms exist and download cleanly.
- [x] Contact form and Event Proposal form enforce comprehensive validation (future dates, end > start).
- [x] Fully responsive across mobile, tablet, and widescreen desktops.
- [x] 0 broken internal links, 0 console errors, 0 missing assets.

---

&copy; 2026 **Horizon International University (HIU)**. Campus Events Hub. Designed with Vibrant Campus Editorial standards.

