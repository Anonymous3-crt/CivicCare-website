import { MdLocalHospital, MdPeople, MdAirportShuttle, MdHotel } from 'react-icons/md';
import { useEffect, useRef, useState } from 'react';

const iconMap = {
  hospital: MdLocalHospital,
  doctors: MdPeople,
  ambulance: MdAirportShuttle,
  beds: MdHotel,
};

const colorMap = {
  civic: 'bg-civic-100 text-civic-600 dark:bg-civic-900/40 dark:text-civic-400',
  green: 'bg-green-100 text-green-600 dark:bg-green-900/40 dark:text-green-400',
  amber: 'bg-amber-100 text-amber-600 dark:bg-amber-900/40 dark:text-amber-400',
  red: 'bg-red-100 text-red-600 dark:bg-red-900/40 dark:text-red-400',
};

export default function StatisticsCard({ value, suffix = '', label, icon, color = 'civic' }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const duration = 2000;
          const steps = 60;
          const increment = value / steps;
          let current = 0;
          const timer = setInterval(() => {
            current += increment;
            if (current >= value) {
              setCount(value);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [value]);

  const Icon = iconMap[icon] || MdLocalHospital;

  return (
    <div
      ref={ref}
      className="group rounded-2xl border border-gray-100 bg-white p-6 transition-all duration-300 hover:shadow-lg hover:shadow-gray-200/50 hover:-translate-y-1 dark:border-gray-800 dark:bg-gray-900 dark:hover:shadow-gray-900/50"
    >
      <div className={`mb-4 inline-flex rounded-xl p-3 ${colorMap[color] || colorMap.civic}`}>
        <Icon className="h-6 w-6" />
      </div>
      <div className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900 dark:text-white">
        {count}
        {suffix}
      </div>
      <div className="mt-1 text-sm text-gray-500 dark:text-gray-400">{label}</div>
    </div>
  );
}
