import { MdClose, MdWaterDrop, MdLocationOn, MdCalendarToday, MdPhone, MdMail, MdStar } from 'react-icons/md';
import Badge from '../ui/Badge';

export default function DonorProfile({ donor, onClose }) {
  if (!donor) return null;

  const daysSince = Math.floor(
    (new Date() - new Date(donor.lastDonation)) / (1000 * 60 * 60 * 24)
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-md rounded-2xl border border-gray-100 bg-white shadow-2xl dark:border-gray-800 dark:bg-gray-900">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-10 rounded-full bg-white/80 p-1.5 text-gray-500 backdrop-blur-sm transition-colors hover:bg-white hover:text-gray-700 dark:bg-gray-800/80 dark:text-gray-400 dark:hover:bg-gray-800"
        >
          <MdClose className="h-5 w-5" />
        </button>

        <div className="bg-gradient-to-br from-red-500 to-red-600 p-8 text-center">
          <div className="mx-auto mb-4 flex h-24 w-24 items-center justify-center overflow-hidden rounded-full border-4 border-white/30">
            <img src={donor.photo} alt={donor.name} className="h-full w-full object-cover" />
          </div>
          <h2 className="text-2xl font-bold text-white">{donor.name}</h2>
          <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-white/20 px-4 py-1 text-sm font-bold text-white backdrop-blur-sm">
            <MdWaterDrop className="h-4 w-4" />
            {donor.bloodGroup}
          </div>
        </div>

        <div className="space-y-4 p-6">
          <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-300">
            <MdLocationOn className="h-5 w-5 text-gray-400" />
            <span>{donor.location}</span>
          </div>
          <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-300">
            <MdCalendarToday className="h-5 w-5 text-gray-400" />
            <span>
              Last donation: {daysSince === 0 ? 'Today' : `${daysSince} days ago`}
            </span>
          </div>
          <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-300">
            <MdPhone className="h-5 w-5 text-gray-400" />
            <span>{donor.phone}</span>
          </div>
          <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-300">
            <MdMail className="h-5 w-5 text-gray-400" />
            <span>{donor.email}</span>
          </div>
          <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-300">
            <MdStar className="h-5 w-5 text-amber-500" />
            <span>{donor.totalDonations} total donations</span>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <span className="text-sm font-medium text-gray-600 dark:text-gray-300">Status:</span>
            <Badge variant={donor.availability === 'Available' ? 'success' : 'warning'}>
              {donor.availability}
            </Badge>
          </div>
        </div>
      </div>
    </div>
  );
}
