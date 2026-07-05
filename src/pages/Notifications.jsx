import { useState } from 'react';
import { MdNotifications } from 'react-icons/md';
import Container from '../components/ui/Container';
import FilterBar from '../components/ui/FilterBar';
import NotificationItem from '../components/dashboard/NotificationItem';
import { notifications } from '../data/dashboard';

const typeOptions = [
  { value: 'all', label: 'All' },
  { value: 'unread', label: 'Unread' },
  { value: 'emergency', label: 'Emergency' },
  { value: 'alert', label: 'Alerts' },
  { value: 'info', label: 'Info' },
  { value: 'success', label: 'Success' },
];

export default function Notifications() {
  const [filter, setFilter] = useState('all');

  const filtered = notifications.filter((n) => {
    if (filter === 'all') return true;
    if (filter === 'unread') return !n.read;
    return n.type === filter;
  });

  const unread = notifications.filter((n) => !n.read).length;

  return (
    <div className="min-h-screen pt-20 sm:pt-24">
      <section className="border-b border-gray-100 bg-white pb-8 pt-8 dark:border-gray-800 dark:bg-gray-900">
        <Container>
          <div className="flex items-center gap-3">
            <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-civic-100 dark:bg-civic-900/40">
              <MdNotifications className="h-5 w-5 text-civic-600 dark:text-civic-400" />
              {unread > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">{unread}</span>
              )}
            </div>
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">Notifications</h1>
              <p className="mt-1 text-gray-500 dark:text-gray-400">{filtered.length} notification{filtered.length !== 1 ? 's' : ''}</p>
            </div>
          </div>
          <div className="mt-6">
            <FilterBar options={typeOptions} selected={filter} onChange={setFilter} />
          </div>
        </Container>
      </section>

      <section className="py-10 sm:py-14">
        <Container>
          <div className="mx-auto max-w-3xl">
            <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white dark:border-gray-800 dark:bg-gray-900">
              {filtered.length === 0 ? (
                <div className="flex flex-col items-center py-16 text-center">
                  <MdNotifications className="h-10 w-10 text-gray-300" />
                  <p className="mt-3 text-sm font-medium text-gray-500">No notifications</p>
                </div>
              ) : (
                filtered.map((n) => <NotificationItem key={n.id} notification={n} />)
              )}
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
