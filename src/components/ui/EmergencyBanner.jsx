import { MdWarning, MdClose } from 'react-icons/md';
import { useState } from 'react';
import Button from './Button';

export default function EmergencyBanner({ message, actionLabel, onAction, className = '' }) {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div
      className={`relative flex flex-col sm:flex-row items-center gap-4 rounded-2xl border border-red-200 bg-gradient-to-r from-red-50 to-rose-50 p-4 sm:p-6 dark:border-red-900/50 dark:from-red-950/50 dark:to-rose-950/50 ${className}`}
    >
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-100 dark:bg-red-900/40">
        <MdWarning className="h-5 w-5 text-red-600 dark:text-red-400" />
      </div>
      <p className="flex-1 text-sm font-medium text-red-800 dark:text-red-300">{message}</p>
      <div className="flex shrink-0 items-center gap-3">
        {actionLabel && onAction && (
          <Button variant="primary" size="sm" onClick={onAction}>
            {actionLabel}
          </Button>
        )}
        <button
          onClick={() => setDismissed(true)}
          className="rounded-full p-1 text-red-400 transition-colors hover:bg-red-100 hover:text-red-600 dark:hover:bg-red-900/40"
        >
          <MdClose className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
