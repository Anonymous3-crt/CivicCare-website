# CivicCare Africa

A community platform connecting citizens with essential services including healthcare access, blood donation networks, flood monitoring, and employment opportunities across Africa.

## Features

### 🏥 Healthcare
- Hospital directory with search and filtering
- Doctor profiles with specialties and availability
- Real-time bed availability tracking
- Emergency contact directory
- Ambulance tracking

### 🩸 Blood Donation
- Donor registry with blood group filtering
- Emergency blood request system
- Hospital blood request board
- Donor profiles with donation history

### 🌊 Flood Watch & Response
- Interactive SVG incident map of Nigeria
- Community incident reporting with image upload
- 4-stage status tracking (Pending → Verified → Assigned → Resolved)
- Real-time severity indicators
- Category-based reporting (Flood, Drainage, Potholes, etc.)

### 💼 Employment Hub
- Job listings with search, filter, and sort
- Company/employer directory
- Job detail pages with requirements, benefits, and skills
- Application tracking with status management
- Save/bookmark jobs

### 📊 Central Dashboard
- Overview statistics across all services
- Service summary cards with key metrics
- Recent activity feed
- Notification center with filtering
- Announcements board

### 📈 Analytics
- CSS-based bar charts for platform metrics
- Healthcare, flood, blood, and employment trends
- Monthly growth tracking

### ⚙️ Settings & Help
- Theme, language, notification, and accessibility settings
- FAQ with search and category filtering
- Support page with contact information
- Privacy policy and terms of service

## Technology Stack

| Technology | Purpose |
|---|---|
| **React 19** | UI framework |
| **Vite 8** | Build tool |
| **React Router DOM 7** | Client-side routing |
| **Tailwind CSS 4** | Utility-first CSS |
| **react-icons** | Icon library (Material Design) |
| **ESLint** | Code linting |

## Folder Structure

```
src/
├── components/
│   ├── blood/            # Blood donation components
│   │   ├── BloodCard.jsx
│   │   └── DonorProfile.jsx
│   ├── dashboard/        # Dashboard components
│   │   ├── NotificationItem.jsx
│   │   ├── OverviewCard.jsx
│   │   └── SummaryCard.jsx
│   ├── employment/       # Employment components
│   │   ├── EmployerCard.jsx
│   │   └── JobCard.jsx
│   ├── flood/            # Flood watch components
│   │   ├── CreateReportModal.jsx
│   │   ├── MapCard.jsx
│   │   ├── MapPin.jsx
│   │   ├── ReportCard.jsx
│   │   ├── StatusBadge.jsx
│   │   └── Timeline.jsx
│   ├── healthcare/       # Healthcare components
│   │   ├── DoctorCard.jsx
│   │   └── HospitalCard.jsx
│   ├── layout/           # Layout components
│   │   ├── DashboardLayout.jsx
│   │   ├── Footer.jsx
│   │   ├── Navbar.jsx
│   │   └── Sidebar.jsx
│   ├── sections/         # Home page sections
│   │   ├── FAQ.jsx
│   │   ├── Hero.jsx
│   │   ├── Problem.jsx
│   │   ├── Solutions.jsx
│   │   ├── Statistics.jsx
│   │   └── Testimonials.jsx
│   ├── shared/           # Shared components
│   │   └── ScrollToTop.jsx
│   └── ui/               # Reusable UI primitives
│       ├── Alert.jsx
│       ├── Badge.jsx
│       ├── Button.jsx
│       ├── Card.jsx
│       ├── Chart.jsx
│       ├── Container.jsx
│       ├── EmergencyBanner.jsx
│       ├── EmergencyModal.jsx
│       ├── EmptyState.jsx
│       ├── FilterBar.jsx
│       ├── Loading.jsx
│       ├── SearchBar.jsx
│       ├── SearchOverlay.jsx
│       ├── SectionTitle.jsx
│       ├── Skeleton.jsx
│       ├── StatisticsCard.jsx
│       └── ThemeToggle.jsx
├── context/
│   └── ThemeContext.jsx   # Dark/light mode context
├── data/
│   ├── bloodDonation.js   # Blood donation mock data
│   ├── dashboard.js       # Dashboard & analytics mock data
│   ├── employment.js      # Jobs & employers mock data
│   ├── faq.js             # FAQ mock data
│   ├── floodWatch.js      # Flood report mock data
│   ├── healthcare.js      # Healthcare mock data
│   ├── help.js            # Help center mock data
│   ├── problems.js        # Home page problem cards
│   ├── solutions.js       # Home page solution cards
│   ├── statistics.js      # Home page statistics
│   └── testimonials.js    # Home page testimonials
├── hooks/
│   └── useTheme.js        # Theme hook
├── pages/
│   ├── blood/
│   │   ├── BloodDonation.jsx
│   │   └── Donors.jsx
│   ├── employment/
│   │   ├── Applications.jsx
│   │   ├── Employers.jsx
│   │   ├── JobDetail.jsx
│   │   └── JobsDashboard.jsx
│   ├── flood/
│   │   ├── Community.jsx
│   │   ├── FloodDashboard.jsx
│   │   └── Report.jsx
│   ├── healthcare/
│   │   ├── HealthcareDashboard.jsx
│   │   ├── HospitalDetail.jsx
│   │   └── Hospitals.jsx
│   ├── About.jsx
│   ├── Analytics.jsx
│   ├── Contact.jsx
│   ├── Dashboard.jsx
│   ├── Help.jsx
│   ├── Home.jsx
│   ├── NotFound.jsx
│   ├── Notifications.jsx
│   ├── Privacy.jsx
│   ├── Services.jsx
│   ├── Settings.jsx
│   ├── Support.jsx
│   └── Terms.jsx
├── App.jsx               # Main app with routing
├── index.css             # Global styles + Tailwind
└── main.jsx              # Entry point
```

## Complete Route Map

| Path | Page | Layout |
|---|---|---|
| `/` | Home | Navbar + Footer |
| `/about` | About | Navbar + Footer |
| `/services` | Services | Navbar + Footer |
| `/services/:slug` | Services (detail) | Navbar + Footer |
| `/contact` | Contact | Navbar + Footer |
| `/dashboard` | Central Dashboard | Sidebar + TopNav |
| `/healthcare` | Healthcare Dashboard | Navbar + Footer |
| `/hospitals` | Hospitals List | Navbar + Footer |
| `/hospital/:id` | Hospital Details | Navbar + Footer |
| `/blood` | Blood Donation | Navbar + Footer |
| `/donors` | Blood Donors | Navbar + Footer |
| `/flood` | Flood Dashboard | Navbar + Footer |
| `/report` | Submit Report | Navbar + Footer |
| `/community` | Community Reports | Navbar + Footer |
| `/jobs` | Jobs Dashboard | Navbar + Footer |
| `/job/:id` | Job Details | Navbar + Footer |
| `/employers` | Employers List | Navbar + Footer |
| `/applications` | My Applications | Navbar + Footer |
| `/notifications` | Notification Center | Navbar + Footer |
| `/analytics` | Analytics | Navbar + Footer |
| `/settings` | Settings | Navbar + Footer |
| `/help` | Help Center / FAQ | Navbar + Footer |
| `/support` | Support | Navbar + Footer |
| `/privacy` | Privacy Policy | Navbar + Footer |
| `/terms` | Terms of Service | Navbar + Footer |
| `*` | 404 Not Found | None |

## Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/civiccare-africa.git
cd civiccare-africa

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

## Design

- **Color Palette:** Blue-based civic theme with semantic colors for statuses
- **Dark Mode:** Full dark mode support via class strategy with system preference detection
- **Responsive:** Mobile-first design with `sm:`, `md:`, `lg:`, `xl:` breakpoints
- **Animations:** Count-up statistics, hover transitions, fade-in sections, CSS keyframe animations
- **Typography:** System font stack with balanced text wrapping
- **Accessibility:** ARIA labels, keyboard navigation, focus-visible outlines, semantic HTML

## Future Backend Plan

- **Authentication:** User registration and login with JWT
- **Database:** PostgreSQL for persistent storage
- **API:** RESTful API with Express.js or FastAPI
- **Real-time:** WebSocket for live notifications and emergency alerts
- **Maps:** Leaflet/Mapbox integration for interactive maps
- **File Upload:** Image hosting for report photos and profile pictures
- **Search:** Elasticsearch for full-text search across platform
- **Email/SMS:** Notification delivery via email and SMS gateways
- **Analytics:** Real-time data aggregation and reporting

## License

MIT
