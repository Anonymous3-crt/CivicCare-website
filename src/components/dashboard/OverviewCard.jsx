import { Link } from 'react-router-dom';
import { MdLocalHospital, MdPeople, MdAirportShuttle, MdHotel, MdWaterDrop, MdWater, MdWork, MdBusiness } from 'react-icons/md';
import { MdArrowForward } from 'react-icons/md';

const iconMap = {
  hospital: MdLocalHospital,
  doctors: MdPeople,
  ambulance: MdAirportShuttle,
  beds: MdHotel,
  flood: MdWater,
  blood: MdWaterDrop,
  jobs: MdWork,
  companies: MdBusiness,
};

const colorMap = {
  civic: 'bg-civic-100 text-civic-600 dark:bg-civic-900/40 dark:text-civic-400',
  green: 'bg-green-100 text-green-600 dark:bg-green-900/40 dark:text-green-400',
  amber: 'bg-amber-100 text-amber-600 dark:bg-amber-900/40 dark:text-amber-400',
  red: 'bg-red-100 text-red-600 dark:bg-red-900/40 dark:text-red-400',
  violet: 'bg-violet-100 text-violet-600 dark:bg-violet-900/40 dark:text-violet-400',
  sky: 'bg-sky-100 text-sky-600 dark:bg-sky-900/40 dark:text-sky-400',
  cyan: 'bg-cyan-100 text-cyan-600 dark:bg-cyan-900/40 dark:text-cyan-400',
};

export default function OverviewCard({ value, label, icon, color = 'civic', link }) {
  const Icon = iconMap[icon] || MdLocalHospital;

  const content = (
    <div className="group rounded-2xl border border-gray-100 bg-white p-5 transition-all duration-300 hover:shadow-lg hover:shadow-gray-200/50 hover:-translate-y-1 sm:p-6 dark:border-gray-800 dark:bg-gray-900 dark:hover:shadow-gray-900/50">
      <div className="flex items-start justify-between">
        <div className={`inline-flex rounded-xl p-3 ${colorMap[color] || colorMap.civic}`}>
          <Icon className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
        </div>
        {link && <MdArrowForward className="h-4 w-4 text-gray-300 opacity-0 transition-all group-hover:opacity-100" aria-hidden="true" />}
      </div>
      <div className="mt-4 text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl dark:text-white">{value}</div>
      <div className="mt-1 text-sm text-gray-500 dark:text-gray-400">{label}</div>
    </div>
  );

  if (link) {
    return <Link to={link} aria-label={`View ${label}`}>{content}</Link>;
  }
  return content;
}
