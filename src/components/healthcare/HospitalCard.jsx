import { MdStar, MdLocationOn, MdPhone, MdAccessTime, MdArrowForward, MdDirections, MdEmergency } from 'react-icons/md';
import Badge from '../ui/Badge';
import Button from '../ui/Button';

export default function HospitalCard({ hospital }) {
  return (
    <div className="group overflow-hidden rounded-2xl border border-gray-100 bg-white transition-all duration-300 hover:shadow-xl hover:shadow-gray-200/50 hover:-translate-y-1 dark:border-gray-800 dark:bg-gray-900 dark:hover:shadow-gray-900/50">
      <div className="relative h-48 overflow-hidden sm:h-56">
        <img
          src={hospital.image}
          alt={hospital.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        <div className="absolute bottom-3 left-3 right-3 flex items-start justify-between">
          <Badge variant={hospital.availableBeds > 20 ? 'success' : hospital.availableBeds > 10 ? 'warning' : 'danger'}>
            {hospital.availableBeds} beds available
          </Badge>
          <Badge variant="danger">{hospital.emergencyStatus}</Badge>
        </div>
      </div>

      <div className="p-5 sm:p-6">
        <div className="mb-2 flex items-center gap-2">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white">{hospital.name}</h3>
          <div className="ml-auto flex items-center gap-1 text-sm font-medium text-amber-500">
            <MdStar className="h-4 w-4" />
            {hospital.rating}
          </div>
        </div>

        <div className="space-y-2 text-sm text-gray-500 dark:text-gray-400">
          <div className="flex items-start gap-2">
            <MdLocationOn className="mt-0.5 h-4 w-4 shrink-0 text-gray-400" />
            <span>{hospital.address}</span>
          </div>
          <div className="flex items-center gap-2">
            <MdPhone className="h-4 w-4 shrink-0 text-gray-400" />
            <span>{hospital.phone}</span>
          </div>
          <div className="flex items-center gap-2">
            <MdAccessTime className="h-4 w-4 shrink-0 text-gray-400" />
            <span>{hospital.openHours}</span>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {hospital.departments.slice(0, 3).map((dept) => (
            <Badge key={dept} variant="civic">{dept}</Badge>
          ))}
          {hospital.departments.length > 3 && (
            <Badge>+{hospital.departments.length - 3}</Badge>
          )}
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          <Button to={`/hospital/${hospital.id}`} variant="primary" size="sm">
            View <MdArrowForward className="h-4 w-4" />
          </Button>
          <Button href={`https://maps.google.com/?q=${hospital.lat},${hospital.lng}`} variant="secondary" size="sm">
            <MdDirections className="h-4 w-4" /> Directions
          </Button>
          <Button href={`tel:${hospital.emergencyContact}`} variant="ghost" size="sm">
            <MdEmergency className="h-4 w-4 text-red-500" /> Emergency
          </Button>
        </div>
      </div>
    </div>
  );
}
