import { MdLocationOn, MdCalendarToday, MdWaterDrop, MdPhone, MdArrowForward } from 'react-icons/md';
import Badge from '../ui/Badge';
import Button from '../ui/Button';

export default function BloodCard({ donor, onRequest, onViewProfile }) {
  const daysSince = Math.floor(
    (new Date() - new Date(donor.lastDonation)) / (1000 * 60 * 60 * 24)
  );

  return (
    <div className="group overflow-hidden rounded-2xl border border-gray-100 bg-white transition-all duration-300 hover:shadow-xl hover:shadow-gray-200/50 hover:-translate-y-1 dark:border-gray-800 dark:bg-gray-900 dark:hover:shadow-gray-900/50">
      <div className="bg-gradient-to-br from-red-500 to-red-600 p-6 text-center">
        <div className="mx-auto mb-3 flex h-20 w-20 items-center justify-center overflow-hidden rounded-full border-4 border-white/30">
          <img
            src={donor.photo}
            alt={donor.name}
            className="h-full w-full object-cover"
            loading="lazy"
          />
        </div>
        <h3 className="text-lg font-bold text-white">{donor.name}</h3>
        <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-white/20 px-4 py-1 text-sm font-bold text-white backdrop-blur-sm">
          <MdWaterDrop className="h-4 w-4" />
          {donor.bloodGroup}
        </div>
      </div>

      <div className="p-5 space-y-3">
        <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
          <MdLocationOn className="h-4 w-4 shrink-0 text-gray-400" />
          <span>{donor.location}</span>
        </div>

        <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
          <MdCalendarToday className="h-4 w-4 shrink-0 text-gray-400" />
          <span>
            Last donation:{' '}
            {daysSince === 0
              ? 'Today'
              : `${daysSince} day${daysSince > 1 ? 's' : ''} ago`}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <Badge
            variant={donor.availability === 'Available' ? 'success' : 'warning'}
          >
            {donor.availability}
          </Badge>
          <span className="text-xs text-gray-400">{donor.totalDonations} donations</span>
        </div>

        <div className="flex items-center gap-2 text-sm text-gray-400">
          <MdPhone className="h-4 w-4" />
          <span>{donor.phone}</span>
        </div>
      </div>

      <div className="border-t border-gray-100 p-4 dark:border-gray-800">
        <div className="flex gap-2">
          <Button
            variant="primary"
            size="sm"
            className="flex-1"
            onClick={() => onRequest?.(donor)}
          >
            <MdWaterDrop className="h-4 w-4" /> Request Blood
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onViewProfile?.(donor)}
          >
            <MdArrowForward className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
