import { useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { MdMenu, MdSearch, MdNotifications, MdPerson } from 'react-icons/md';
import Sidebar from './Sidebar';
import SearchOverlay from '../ui/SearchOverlay';
import { notifications } from '../../data/dashboard';

export default function DashboardLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchKey, setSearchKey] = useState(0);
  const openSearch = useCallback(() => { setSearchKey((k) => k + 1); setSearchOpen(true); }, []);

  const unread = notifications.filter((n) => !n.read).length;

  return (
    <div className="flex min-h-screen bg-gray-50 dark:bg-gray-950">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex flex-1 flex-col lg:ml-0">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-gray-100 bg-white/80 px-4 backdrop-blur-xl dark:border-gray-800 dark:bg-gray-950/80 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-700 lg:hidden dark:hover:bg-gray-800"
              aria-label="Open sidebar"
            >
              <MdMenu className="h-5 w-5" />
            </button>
            <Link to="/" className="flex items-center gap-2 lg:hidden">
              <div className="flex h-7 w-7 items-center justify-center rounded-md bg-civic-600 text-xs font-bold text-white">C</div>
              <span className="text-sm font-bold text-gray-900 dark:text-white">CivicCare</span>
            </Link>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={openSearch}
              className="flex items-center gap-2 rounded-xl border border-gray-200 px-3 py-2 text-sm text-gray-400 transition-all hover:border-gray-300 hover:text-gray-600 dark:border-gray-700 dark:hover:border-gray-600"
              aria-label="Open search"
            >
              <MdSearch className="h-4 w-4" />
              <span className="hidden sm:inline">Search...</span>
              <kbd className="hidden rounded-md border border-gray-200 px-1.5 py-0.5 text-[10px] font-medium text-gray-400 dark:border-gray-700 sm:inline">⌘K</kbd>
            </button>

            <Link
              to="/notifications"
              className="relative rounded-xl p-2 text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-gray-800"
              aria-label="Notifications"
            >
              <MdNotifications className="h-5 w-5" />
              {unread > 0 && (
                <span className="absolute right-1.5 top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[9px] font-bold text-white">
                  {unread}
                </span>
              )}
            </Link>

            <Link
              to="/settings"
              className="flex items-center gap-2 rounded-xl p-1.5 text-gray-500 transition-colors hover:bg-gray-100 dark:hover:bg-gray-800"
              aria-label="Profile"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-civic-100 text-civic-600 dark:bg-civic-900/40 dark:text-civic-400">
                <MdPerson className="h-5 w-5" />
              </div>
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>

      {searchOpen && <SearchOverlay key={searchKey} onClose={() => setSearchOpen(false)} />}
    </div>
  );
}
