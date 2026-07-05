import { useState, useEffect } from 'react';
import DashboardLayout from '../components/layout/DashboardLayout';
import OverviewCard from '../components/dashboard/OverviewCard';
import SummaryCard from '../components/dashboard/SummaryCard';
import NotificationItem from '../components/dashboard/NotificationItem';
import Alert from '../components/ui/Alert';
import { StatsSkeleton } from '../components/ui/Skeleton';
import { overviewStats, notifications, activities, announcements, serviceSummaries } from '../data/dashboard';

export default function Dashboard() {
  const [loading, setLoading] = useState(true);
  const [dismissedAlert, setDismissedAlert] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(t);
  }, []);

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl dark:text-white">Welcome back</h1>
          <p className="mt-1 text-gray-500 dark:text-gray-400">Here's an overview of all CivicCare services.</p>
        </div>

        {!dismissedAlert && (
          <Alert
            variant="info"
            title="New! Emergency Alert System"
            message="Real-time emergency broadcasts are now live across all services."
            onDismiss={() => setDismissedAlert(true)}
          />
        )}

        {loading ? (
          <StatsSkeleton />
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            {overviewStats.map((stat) => (
              <OverviewCard key={stat.id} {...stat} />
            ))}
          </div>
        )}

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="mb-5 text-xl font-bold text-gray-900 dark:text-white">Service Summaries</h2>
            <div className="grid gap-6 sm:grid-cols-2">
              {serviceSummaries.map((s) => (
                <SummaryCard key={s.id} {...s} />
              ))}
            </div>
          </div>

          <div>
            <h2 className="mb-5 text-xl font-bold text-gray-900 dark:text-white">Recent Activity</h2>
            <div className="rounded-2xl border border-gray-100 bg-white dark:border-gray-800 dark:bg-gray-900">
              {activities.slice(0, 4).map((act) => (
                <div key={act.id} className="flex items-center gap-3 border-b border-gray-100 p-4 last:border-0 dark:border-gray-800">
                  <div className="h-9 w-9 shrink-0 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800">
                    {act.avatar ? (
                      <img src={act.avatar} alt="" className="h-full w-full object-cover" />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-xs font-bold text-gray-500 bg-gray-200 dark:bg-gray-700">
                        {act.user[0]}
                      </div>
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm text-gray-700 dark:text-gray-300">
                      <strong>{act.user}</strong> {act.action} <span className="text-gray-500">{act.target}</span>
                    </p>
                    <p className="text-xs text-gray-400">{act.time}</p>
                  </div>
                </div>
              ))}
            </div>

            <h2 className="mb-5 mt-8 text-xl font-bold text-gray-900 dark:text-white">Announcements</h2>
            <div className="space-y-3">
              {announcements.map((ann) => (
                <div key={ann.id} className={`rounded-xl border p-4 ${ann.important ? 'border-amber-200 bg-amber-50 dark:border-amber-900/50 dark:bg-amber-950/20' : 'border-gray-100 bg-white dark:border-gray-800 dark:bg-gray-900'}`}>
                  <div className="flex items-start gap-2">
                    {ann.important && <span className="mt-0.5 h-2 w-2 shrink-0 rounded-full bg-amber-500" />}
                    <div>
                      <p className="text-sm font-semibold text-gray-900 dark:text-white">{ann.title}</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">{ann.message}</p>
                      <p className="mt-1 text-xs text-gray-400">{ann.date}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div>
          <h2 className="mb-5 text-xl font-bold text-gray-900 dark:text-white">Recent Notifications</h2>
          <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white dark:border-gray-800 dark:bg-gray-900">
            {notifications.slice(0, 4).map((n) => (
              <NotificationItem key={n.id} notification={n} />
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
