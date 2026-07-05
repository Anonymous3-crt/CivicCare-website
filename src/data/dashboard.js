export const overviewStats = [
  { id: 1, value: 24, label: 'Hospitals', icon: 'hospital', color: 'civic', link: '/hospitals' },
  { id: 2, value: 156, label: 'Doctors', icon: 'doctors', color: 'green', link: '/healthcare' },
  { id: 3, value: 47, label: 'Flood Reports', icon: 'flood', color: 'amber', link: '/community' },
  { id: 4, value: 156, label: 'Job Openings', icon: 'jobs', color: 'violet', link: '/jobs' },
  { id: 5, value: 89, label: 'Blood Donors', icon: 'blood', color: 'red', link: '/donors' },
  { id: 6, value: 12, label: 'Ambulances', icon: 'ambulance', color: 'sky', link: '/healthcare' },
];

export const notifications = [
  { id: 1, type: 'emergency', title: 'Critical Blood Request', message: 'O- blood needed at LUTH for emergency surgery', time: '2 min ago', read: false },
  { id: 2, type: 'alert', title: 'Flood Warning', message: 'Heavy rainfall expected in Lagos coastal areas', time: '15 min ago', read: false },
  { id: 3, type: 'info', title: 'New Hospital Added', message: 'Eko Hospital is now connected to our network', time: '1 hour ago', read: false },
  { id: 4, type: 'success', title: 'Report Resolved', message: 'Blocked drainage on Victoria Island has been cleared', time: '2 hours ago', read: true },
  { id: 5, type: 'info', title: 'New Job Posted', message: 'TechBridge Solutions posted a Senior Developer role', time: '3 hours ago', read: true },
  { id: 6, type: 'emergency', title: 'Emergency Ambulance Dispatch', message: 'Ambulance en route to Ikeja accident scene', time: '5 hours ago', read: true },
  { id: 7, type: 'success', title: 'Blood Donation Drive', message: '50 units of blood collected at Surulere drive', time: '1 day ago', read: true },
  { id: 8, type: 'alert', title: 'Road Closure Notice', message: 'Lekki-Epe Expressway partially closed due to flooding', time: '1 day ago', read: true },
];

export const activities = [
  { id: 1, user: 'Chidi Okonkwo', action: 'donated blood', target: 'O+ at LUTH', time: '10 min ago', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&h=60&fit=crop' },
  { id: 2, user: 'Aisha Bello', action: 'reported flood', target: 'in Victoria Island', time: '25 min ago', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=60&h=60&fit=crop' },
  { id: 3, user: 'Dr. Adebayo', action: 'joined as', target: 'Cardiologist at LUTH', time: '1 hour ago', avatar: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=60&h=60&fit=crop' },
  { id: 4, user: 'FinFlow Bank', action: 'posted', target: '3 new job openings', time: '2 hours ago', avatar: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=60&h=60&fit=crop' },
  { id: 5, user: 'Lagos State EMS', action: 'resolved', target: 'flood report in Surulere', time: '3 hours ago', avatar: '' },
  { id: 6, user: 'Emeka Nwosu', action: 'applied for', target: 'UX Designer at EduPrime', time: '5 hours ago', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=60&h=60&fit=crop' },
];

export const announcements = [
  { id: 1, title: 'Platform Maintenance', message: 'Scheduled maintenance on July 10th, 2AM - 4AM WAT', date: '2026-07-05', important: true },
  { id: 2, title: 'New Feature: Emergency Alerts', message: 'Real-time emergency broadcast system is now live', date: '2026-07-03', important: false },
  { id: 3, title: 'Blood Donation Campaign', message: 'Join our July donation drive - every drop counts!', date: '2026-07-01', important: false },
];

export const serviceSummaries = [
  {
    id: 1, title: 'Healthcare', icon: 'hospital', color: 'civic', link: '/healthcare',
    stats: [
      { label: 'Hospitals', value: 24 }, { label: 'Available Beds', value: '1,200' },
      { label: 'Active Doctors', value: 156 }, { label: 'Ambulances', value: 12 },
    ],
  },
  {
    id: 2, title: 'Blood Donation', icon: 'blood', color: 'red', link: '/blood',
    stats: [
      { label: 'Registered Donors', value: 89 }, { label: 'Requests This Week', value: 14 },
      { label: 'Units Collected', value: '350' }, { label: 'Emergency Requests', value: 4 },
    ],
  },
  {
    id: 3, title: 'Flood Watch', icon: 'flood', color: 'cyan', link: '/flood',
    stats: [
      { label: 'Active Reports', value: 47 }, { label: 'Resolved', value: 38 },
      { label: 'Critical', value: 3 }, { label: 'Communities Affected', value: 12 },
    ],
  },
  {
    id: 4, title: 'Employment', icon: 'jobs', color: 'violet', link: '/jobs',
    stats: [
      { label: 'Open Positions', value: 156 }, { label: 'Companies', value: 89 },
      { label: 'Applicants', value: '1,240' }, { label: 'Remote Jobs', value: 48 },
    ],
  },
];

export const analyticsData = {
  healthcare: [
    { month: 'Jan', hospitals: 18, beds: 800, doctors: 120 },
    { month: 'Feb', hospitals: 19, beds: 850, doctors: 125 },
    { month: 'Mar', hospitals: 20, beds: 920, doctors: 130 },
    { month: 'Apr', hospitals: 21, beds: 980, doctors: 138 },
    { month: 'May', hospitals: 22, beds: 1050, doctors: 145 },
    { month: 'Jun', hospitals: 24, beds: 1200, doctors: 156 },
  ],
  floodReports: [
    { month: 'Jan', total: 12, resolved: 8 },
    { month: 'Feb', total: 18, resolved: 12 },
    { month: 'Mar', total: 25, resolved: 18 },
    { month: 'Apr', total: 30, resolved: 22 },
    { month: 'May', total: 38, resolved: 30 },
    { month: 'Jun', total: 47, resolved: 38 },
  ],
  bloodRequests: [
    { month: 'Jan', requests: 20, fulfilled: 16 },
    { month: 'Feb', requests: 25, fulfilled: 20 },
    { month: 'Mar', requests: 22, fulfilled: 18 },
    { month: 'Apr', requests: 30, fulfilled: 24 },
    { month: 'May', requests: 35, fulfilled: 28 },
    { month: 'Jun', requests: 40, fulfilled: 32 },
  ],
  employment: [
    { month: 'Jan', jobs: 80, applicants: 600, companies: 45 },
    { month: 'Feb', jobs: 95, applicants: 720, companies: 52 },
    { month: 'Mar', jobs: 110, applicants: 850, companies: 60 },
    { month: 'Apr', jobs: 125, applicants: 980, companies: 68 },
    { month: 'May', jobs: 140, applicants: 1100, companies: 78 },
    { month: 'Jun', jobs: 156, applicants: 1240, companies: 89 },
  ],
};
