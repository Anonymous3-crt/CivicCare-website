import { useNavigate } from 'react-router-dom';
import { MdLocalHospital, MdWaterDrop, MdWater, MdWork, MdArrowForward } from 'react-icons/md';

const iconMap = {
  hospital: MdLocalHospital,
  blood: MdWaterDrop,
  flood: MdWater,
  jobs: MdWork,
};
const colorMap = {
  civic: 'from-civic-500 to-civic-600',
  red: 'from-red-500 to-red-600',
  cyan: 'from-cyan-500 to-cyan-600',
  violet: 'from-violet-500 to-violet-600',
};

export default function SummaryCard({ title, icon, color = 'civic', link, stats = [] }) {
  const navigate = useNavigate();
  const Icon = iconMap[icon] || MdLocalHospital;

  return (
    <div className="group overflow-hidden rounded-2xl border border-gray-100 bg-white transition-all duration-300 hover:shadow-xl hover:-translate-y-1 dark:border-gray-800 dark:bg-gray-900">
      <div className={`bg-gradient-to-r ${colorMap[color] || colorMap.civic} p-5 sm:p-6`}>
        <div className="flex items-center gap-3">
          <Icon className="h-6 w-6 text-white/90" aria-hidden="true" />
          <h3 className="text-lg font-bold text-white">{title}</h3>
        </div>
      </div>
      <div className="p-5 sm:p-6">
        <div className="grid grid-cols-2 gap-4">
          {stats.map((stat, i) => (
            <div key={i}>
              <div className="text-xl font-bold text-gray-900 sm:text-2xl dark:text-white">{stat.value}</div>
              <div className="text-xs text-gray-500 dark:text-gray-400">{stat.label}</div>
            </div>
          ))}
        </div>
        <button
          onClick={() => navigate(link)}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-gray-200 py-2.5 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-50 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-800"
        >
          View Details <MdArrowForward className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
