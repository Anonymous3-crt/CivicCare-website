import { MdWarning, MdInfo, MdCheckCircle, MdError, MdCircle } from 'react-icons/md';

const typeConfig = {
  emergency: { icon: MdError, color: 'text-red-500', bg: 'bg-red-50 dark:bg-red-950/30', border: 'border-l-red-500' },
  alert: { icon: MdWarning, color: 'text-amber-500', bg: 'bg-amber-50 dark:bg-amber-950/30', border: 'border-l-amber-500' },
  info: { icon: MdInfo, color: 'text-civic-500', bg: 'bg-civic-50 dark:bg-civic-950/30', border: 'border-l-civic-500' },
  success: { icon: MdCheckCircle, color: 'text-green-500', bg: 'bg-green-50 dark:bg-green-950/30', border: 'border-l-green-500' },
};

export default function NotificationItem({ notification }) {
  const cfg = typeConfig[notification.type] || typeConfig.info;
  const Icon = cfg.icon;

  return (
    <div className={`relative flex items-start gap-3 border-l-4 p-4 transition-colors hover:bg-gray-50 dark:hover:bg-gray-800/50 ${cfg.bg} ${cfg.border}`}>
      <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${cfg.color}`} aria-hidden="true" />
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <p className="text-sm font-semibold text-gray-900 dark:text-white">{notification.title}</p>
          {!notification.read && <MdCircle className="mt-1 h-2 w-2 shrink-0 text-civic-500" aria-label="Unread" />}
        </div>
        <p className="mt-0.5 text-sm text-gray-500 dark:text-gray-400">{notification.message}</p>
        <p className="mt-1 text-xs text-gray-400">{notification.time}</p>
      </div>
    </div>
  );
}
