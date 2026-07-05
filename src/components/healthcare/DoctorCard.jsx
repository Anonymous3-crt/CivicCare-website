import { MdStar, MdWork } from 'react-icons/md';
import Badge from '../ui/Badge';

export default function DoctorCard({ doctor }) {
  return (
    <div className="group flex items-start gap-4 rounded-2xl border border-gray-100 bg-white p-4 transition-all duration-300 hover:shadow-lg hover:shadow-gray-200/50 hover:-translate-y-1 sm:p-5 dark:border-gray-800 dark:bg-gray-900 dark:hover:shadow-gray-900/50">
      <img
        src={doctor.photo}
        alt={doctor.name}
        className="h-16 w-16 shrink-0 rounded-full object-cover ring-2 ring-gray-100 dark:ring-gray-800"
        loading="lazy"
      />
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <h4 className="font-semibold text-gray-900 truncate dark:text-white">{doctor.name}</h4>
          <div className="flex items-center gap-1 text-sm font-medium text-amber-500 shrink-0">
            <MdStar className="h-4 w-4" />
            {doctor.rating}
          </div>
        </div>
        <p className="mt-0.5 text-sm text-gray-500 dark:text-gray-400">{doctor.specialty}</p>
        <p className="text-sm text-gray-400 dark:text-gray-500">{doctor.hospital}</p>
        <div className="mt-2 flex items-center gap-3">
          <Badge
            variant={doctor.availability === 'Available' ? 'success' : 'warning'}
            className="text-xs"
          >
            {doctor.availability}
          </Badge>
          <span className="flex items-center gap-1 text-xs text-gray-400">
            <MdWork className="h-3.5 w-3.5" />
            {doctor.experience}
          </span>
        </div>
      </div>
    </div>
  );
}
