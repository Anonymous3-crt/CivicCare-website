import { MdLocationOn, MdPeople, MdWork, MdArrowForward } from 'react-icons/md';
import Button from '../ui/Button';

export default function EmployerCard({ employer }) {
  return (
    <div className="group rounded-2xl border border-gray-100 bg-white p-5 transition-all duration-300 hover:shadow-xl hover:shadow-gray-200/50 hover:-translate-y-1 sm:p-6 dark:border-gray-800 dark:bg-gray-900 dark:hover:shadow-gray-900/50">
      <div className="flex items-start gap-4">
        <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-gray-100 dark:bg-gray-800">
          <img src={employer.logo} alt={employer.name} className="h-full w-full object-cover" loading="lazy" />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white">{employer.name}</h3>
          <div className="mt-2 space-y-1.5 text-sm text-gray-500 dark:text-gray-400">
            <div className="flex items-center gap-2">
              <MdWork className="h-4 w-4 shrink-0" />
              <span>{employer.industry}</span>
            </div>
            <div className="flex items-center gap-2">
              <MdLocationOn className="h-4 w-4 shrink-0" />
              <span>{employer.location}</span>
            </div>
            <div className="flex items-center gap-2">
              <MdPeople className="h-4 w-4 shrink-0" />
              <span>{employer.employees} employees</span>
            </div>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-gray-600 line-clamp-2 dark:text-gray-300">
            {employer.description}
          </p>
          <div className="mt-4 flex items-center justify-between">
            <span className="text-sm font-medium text-civic-600 dark:text-civic-400">
              {employer.jobsPosted} open position{employer.jobsPosted !== 1 ? 's' : ''}
            </span>
            <Button variant="ghost" size="sm">
              View Profile <MdArrowForward className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
