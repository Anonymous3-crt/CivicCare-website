import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { MdSearch, MdClose, MdLocalHospital, MdWaterDrop, MdWater, MdWork, MdArrowForward } from 'react-icons/md';

const sections = [
  {
    label: 'Pages',
    items: [
      { path: '/dashboard', label: 'Dashboard', icon: MdSearch },
      { path: '/healthcare', label: 'Healthcare', icon: MdLocalHospital },
      { path: '/hospitals', label: 'Hospitals', icon: MdLocalHospital },
      { path: '/blood', label: 'Blood Donation', icon: MdWaterDrop },
      { path: '/donors', label: 'Blood Donors', icon: MdWaterDrop },
      { path: '/flood', label: 'Flood Watch', icon: MdWater },
      { path: '/community', label: 'Community Reports', icon: MdWater },
      { path: '/jobs', label: 'Jobs', icon: MdWork },
      { path: '/employers', label: 'Employers', icon: MdWork },
      { path: '/notifications', label: 'Notifications', icon: MdSearch },
      { path: '/analytics', label: 'Analytics', icon: MdSearch },
      { path: '/settings', label: 'Settings', icon: MdSearch },
      { path: '/help', label: 'Help Center', icon: MdSearch },
    ],
  },
];

export default function SearchOverlay({ onClose }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const t = setTimeout(() => inputRef.current?.focus(), 50);
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => { clearTimeout(t); window.removeEventListener('keydown', handler); };
  }, [onClose]);

  const allItems = sections.flatMap((s) => s.items);
  const filtered = query
    ? allItems.filter((item) => item.label.toLowerCase().includes(query.toLowerCase()) || item.path.toLowerCase().includes(query.toLowerCase()))
    : allItems.slice(0, 8);

  const handleSelect = (path) => {
    navigate(path);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100]" role="dialog" aria-modal="true" aria-label="Search">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="absolute left-1/2 top-[15%] w-full max-w-xl -translate-x-1/2 p-4">
        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-2xl dark:border-gray-800 dark:bg-gray-900">
          <div className="flex items-center gap-3 border-b border-gray-100 px-5 py-4 dark:border-gray-800">
            <MdSearch className="h-5 w-5 text-gray-400" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search pages, services..."
              className="flex-1 bg-transparent text-sm text-gray-900 outline-none placeholder-gray-400 dark:text-white"
              aria-label="Search query"
            />
            <button onClick={onClose} className="rounded-lg p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-800" aria-label="Close search">
              <MdClose className="h-5 w-5" />
            </button>
          </div>
          <div className="max-h-80 overflow-y-auto p-2">
            {filtered.length === 0 ? (
              <div className="flex flex-col items-center py-8 text-center">
                <MdSearch className="h-8 w-8 text-gray-300" />
                <p className="mt-2 text-sm text-gray-500">No results for "{query}"</p>
              </div>
            ) : (
              filtered.map((item) => (
                <button
                  key={item.path}
                  onClick={() => handleSelect(item.path)}
                  className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm text-gray-700 transition-colors hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-gray-800"
                >
                  <item.icon className="h-4 w-4 text-gray-400 shrink-0" />
                  <span className="flex-1">{item.label}</span>
                  <MdArrowForward className="h-4 w-4 text-gray-300" />
                </button>
              ))
            )}
          </div>
          <div className="border-t border-gray-100 px-5 py-2 text-center text-[10px] text-gray-400 dark:border-gray-800">
            Type to search · Esc to close
          </div>
        </div>
      </div>
    </div>
  );
}
