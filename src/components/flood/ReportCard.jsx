import { MdLocationOn, MdCalendarToday, MdPerson, MdCategory } from 'react-icons/md';
import StatusBadge from './StatusBadge';

const severityConfig = {
  low: { bg: 'bg-green-100 dark:bg-green-900/40', text: 'text-green-700 dark:text-green-300', dot: 'bg-green-500' },
  medium: { bg: 'bg-amber-100 dark:bg-amber-900/40', text: 'text-amber-700 dark:text-amber-300', dot: 'bg-amber-500' },
  high: { bg: 'bg-orange-100 dark:bg-orange-900/40', text: 'text-orange-700 dark:text-orange-300', dot: 'bg-orange-500' },
  critical: { bg: 'bg-red-100 dark:bg-red-900/40', text: 'text-red-700 dark:text-red-300', dot: 'bg-red-500' },
};

export default function ReportCard({ report, onSelect }) {
  const sev = severityConfig[report.severity] || severityConfig.low;

  return (
    <div className="group overflow-hidden rounded-2xl border border-gray-100 bg-white transition-all duration-300 hover:shadow-xl hover:shadow-gray-200/50 hover:-translate-y-1 dark:border-gray-800 dark:bg-gray-900 dark:hover:shadow-gray-900/50">
      <div className="relative h-44 overflow-hidden sm:h-48">
        <img
          src={report.photo}
          alt={report.category}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center gap-2">
          <span className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium ${sev.bg} ${sev.text}`}>
            <span className={`h-1.5 w-1.5 rounded-full ${sev.dot}`} />
            {report.severity}
          </span>
          <StatusBadge status={report.status} />
        </div>
      </div>

      <div className="p-5 sm:p-6">
        <div className="mb-2 flex items-start justify-between">
          <span className="inline-flex items-center gap-1 rounded-full bg-civic-100 px-3 py-0.5 text-xs font-medium text-civic-800 dark:bg-civic-900/40 dark:text-civic-300">
            <MdCategory className="h-3.5 w-3.5" />
            {report.category}
          </span>
        </div>

        <p className="mt-2 text-sm leading-relaxed text-gray-600 line-clamp-2 dark:text-gray-300">
          {report.description}
        </p>

        <div className="mt-4 space-y-2 text-sm text-gray-500 dark:text-gray-400">
          <div className="flex items-center gap-2">
            <MdLocationOn className="h-4 w-4 shrink-0 text-gray-400" />
            <span>{report.location}</span>
          </div>
          <div className="flex items-center gap-2">
            <MdCalendarToday className="h-4 w-4 shrink-0 text-gray-400" />
            <span>{report.date}</span>
          </div>
          <div className="flex items-center gap-2">
            <MdPerson className="h-4 w-4 shrink-0 text-gray-400" />
            <span>{report.reportedBy}</span>
          </div>
        </div>

        {onSelect && (
          <button
            onClick={() => onSelect(report)}
            className="mt-4 w-full rounded-lg border border-gray-200 py-2 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-50 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-800"
          >
            View Details
          </button>
        )}
      </div>
    </div>
  );
}
