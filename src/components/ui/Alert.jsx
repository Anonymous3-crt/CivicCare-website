import { useState } from 'react';
import { MdCheckCircle, MdError, MdInfo, MdWarning, MdClose } from 'react-icons/md';

const config = {
  success: {
    bg: 'bg-green-50 border-green-200 dark:bg-green-950/30 dark:border-green-900/50',
    icon: MdCheckCircle,
    iconColor: 'text-green-600 dark:text-green-400',
    titleColor: 'text-green-800 dark:text-green-300',
    textColor: 'text-green-700 dark:text-green-400',
  },
  error: {
    bg: 'bg-red-50 border-red-200 dark:bg-red-950/30 dark:border-red-900/50',
    icon: MdError,
    iconColor: 'text-red-600 dark:text-red-400',
    titleColor: 'text-red-800 dark:text-red-300',
    textColor: 'text-red-700 dark:text-red-400',
  },
  warning: {
    bg: 'bg-amber-50 border-amber-200 dark:bg-amber-950/30 dark:border-amber-900/50',
    icon: MdWarning,
    iconColor: 'text-amber-600 dark:text-amber-400',
    titleColor: 'text-amber-800 dark:text-amber-300',
    textColor: 'text-amber-700 dark:text-amber-400',
  },
  info: {
    bg: 'bg-civic-50 border-civic-200 dark:bg-civic-950/30 dark:border-civic-900/50',
    icon: MdInfo,
    iconColor: 'text-civic-600 dark:text-civic-400',
    titleColor: 'text-civic-800 dark:text-civic-300',
    textColor: 'text-civic-700 dark:text-civic-400',
  },
};

export default function Alert({ variant = 'info', title, message, dismissible = true, onDismiss }) {
  const [dismissed, setDismissed] = useState(false);
  if (dismissed) return null;

  const c = config[variant] || config.info;
  const Icon = c.icon;

  return (
    <div role="alert" className={`relative flex items-start gap-3 rounded-xl border p-4 ${c.bg}`}>
      <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${c.iconColor}`} aria-hidden="true" />
      <div className="flex-1">
        {title && <p className={`text-sm font-semibold ${c.titleColor}`}>{title}</p>}
        {message && <p className={`mt-0.5 text-sm ${c.textColor}`}>{message}</p>}
      </div>
      {dismissible && (
        <button
          onClick={() => { setDismissed(true); onDismiss?.(); }}
          className={`shrink-0 rounded-full p-1 transition-colors hover:bg-black/5 dark:hover:bg-white/10 ${c.iconColor}`}
          aria-label="Dismiss alert"
        >
          <MdClose className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
