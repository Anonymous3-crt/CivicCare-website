import { NavLink } from 'react-router-dom';
import { MdDashboard, MdLocalHospital, MdWaterDrop, MdWater, MdWork, MdNotifications, MdAnalytics, MdSettings, MdHelp, MdClose } from 'react-icons/md';

const mainItems = [
  { to: '/dashboard', label: 'Dashboard', icon: MdDashboard },
  { to: '/healthcare', label: 'Healthcare', icon: MdLocalHospital },
  { to: '/blood', label: 'Blood Donation', icon: MdWaterDrop },
  { to: '/flood', label: 'Flood Watch', icon: MdWater },
  { to: '/jobs', label: 'Employment', icon: MdWork },
];

const secondaryItems = [
  { to: '/notifications', label: 'Notifications', icon: MdNotifications },
  { to: '/analytics', label: 'Analytics', icon: MdAnalytics },
  { to: '/settings', label: 'Settings', icon: MdSettings },
  { to: '/help', label: 'Help Center', icon: MdHelp },
];

export default function Sidebar({ open, onClose }) {
  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 ${
      isActive
        ? 'bg-civic-50 text-civic-700 dark:bg-civic-900/30 dark:text-civic-300'
        : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-white'
    }`;

  return (
    <>
      {open && (
        <div className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm lg:hidden" onClick={onClose} />
      )}
      <aside
        className={`fixed top-0 left-0 z-50 flex h-full w-64 flex-col border-r border-gray-100 bg-white transition-transform duration-300 dark:border-gray-800 dark:bg-gray-950 lg:static lg:z-auto lg:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
        aria-label="Sidebar navigation"
      >
        <div className="flex h-16 items-center justify-between border-b border-gray-100 px-5 dark:border-gray-800">
          <span className="text-lg font-bold tracking-tight text-gray-900 dark:text-white">CivicCare</span>
          <button onClick={onClose} className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600 lg:hidden dark:hover:bg-gray-800" aria-label="Close sidebar">
            <MdClose className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto p-4 space-y-6" aria-label="Main navigation">
          <div>
            <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-wider text-gray-400">Main</p>
            {mainItems.map((item) => (
              <NavLink key={item.to} to={item.to} className={linkClass} onClick={onClose} end={item.to === '/dashboard'}>
                <item.icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                {item.label}
              </NavLink>
            ))}
          </div>
          <div>
            <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-wider text-gray-400">Other</p>
            {secondaryItems.map((item) => (
              <NavLink key={item.to} to={item.to} className={linkClass} onClick={onClose}>
                <item.icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                {item.label}
              </NavLink>
            ))}
          </div>
        </nav>

        <div className="border-t border-gray-100 p-4 dark:border-gray-800">
          <p className="text-[10px] text-gray-400 text-center">CivicCare Africa v1.0</p>
        </div>
      </aside>
    </>
  );
}
