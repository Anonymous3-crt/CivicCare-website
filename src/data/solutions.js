import { MdLocalHospital, MdBloodtype, MdWaterDrop, MdWork } from 'react-icons/md';

export const solutions = [
  {
    id: 1,
    icon: MdLocalHospital,
    title: 'Healthcare Platform',
    description:
      'A digital health ecosystem connecting patients to doctors via telemedicine, locating nearby clinics and pharmacies, and providing preventive health education across urban and rural areas.',
    features: ['Telemedicine consultations', 'Clinic locator', 'Health education'],
    color: 'from-civic-500 to-blue-600',
  },
  {
    id: 2,
    icon: MdBloodtype,
    title: 'Blood Donation Network',
    description:
      'An intelligent blood donation matching system that connects voluntary donors with recipients in real time, tracks blood inventory, and organizes community donation drives.',
    features: ['Donor-recipient matching', 'Inventory tracking', 'Drive coordination'],
    color: 'from-red-500 to-rose-600',
  },
  {
    id: 3,
    icon: MdWaterDrop,
    title: 'Flood Reporting System',
    description:
      'A community-powered flood monitoring and alert system that aggregates real-time reports, predicts high-risk zones, and enables authorities to coordinate emergency relief efforts.',
    features: ['Real-time alerts', 'Risk zone mapping', 'Relief coordination'],
    color: 'from-cyan-500 to-teal-600',
  },
  {
    id: 4,
    icon: MdWork,
    title: 'Job Opportunities Hub',
    description:
      'A comprehensive employment platform featuring job listings, skills training programs, mentorship connections, and micro-loan access to empower African youth and entrepreneurs.',
    features: ['Job listings', 'Skills training', 'Mentorship network'],
    color: 'from-emerald-500 to-green-600',
  },
];
