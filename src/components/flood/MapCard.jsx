import { MdLocationOn, MdClose } from 'react-icons/md';
import StatusBadge from './StatusBadge';

const severityConfig = {
  low: { bg: 'bg-green-100 dark:bg-green-900/40', text: 'text-green-700 dark:text-green-300', dot: 'bg-green-500' },
  medium: { bg: 'bg-amber-100 dark:bg-amber-900/40', text: 'text-amber-700 dark:text-amber-300', dot: 'bg-amber-500' },
  high: { bg: 'bg-orange-100 dark:bg-orange-900/40', text: 'text-orange-700 dark:text-orange-300', dot: 'bg-orange-500' },
  critical: { bg: 'bg-red-100 dark:bg-red-900/40', text: 'text-red-700 dark:text-red-300', dot: 'bg-red-500' },
};

export default function MapCard({ location, onClose }) {
  if (!location) return null;

  const sev = severityConfig[location.severity] || severityConfig.low;

  return (
    <div className="absolute bottom-4 left-4 right-4 z-10 rounded-2xl border border-gray-100 bg-white p-4 shadow-xl transition-all duration-300 sm:bottom-6 sm:left-auto sm:right-6 sm:w-72 dark:border-gray-800 dark:bg-gray-900">
      <button
        onClick={onClose}
        className="absolute right-3 top-3 rounded-full p-1 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-800"
      >
        <MdClose className="h-4 w-4" />
      </button>

      <div className="flex items-start gap-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-civic-100 dark:bg-civic-900/40">
          <MdLocationOn className="h-5 w-5 text-civic-600 dark:text-civic-400" />
        </div>
        <div>
          <h4 className="font-semibold text-gray-900 dark:text-white">{location.label}</h4>
          <p className="text-sm text-gray-500 dark:text-gray-400">{location.category}</p>
        </div>
      </div>

      <div className="mt-3 flex items-center gap-2">
        <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ${sev.bg} ${sev.text}`}>
          <span className={`h-1.5 w-1.5 rounded-full ${sev.dot}`} />
          {location.severity}
        </span>
        <StatusBadge status={location.status} />
      </div>
    </div>
  );
}
