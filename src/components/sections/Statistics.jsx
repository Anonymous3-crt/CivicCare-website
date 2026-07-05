import { useEffect, useState, useRef } from 'react';
import { MdLocalHospital, MdBloodtype, MdWaterDrop, MdWork } from 'react-icons/md';
import Container from '../ui/Container';
import { statistics } from '../../data/statistics';

const icons = {
  hospital: MdLocalHospital,
  blood: MdBloodtype,
  flood: MdWaterDrop,
  jobs: MdWork,
};

function CountUp({ end, suffix = '', duration = 2000 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const counted = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !counted.current) {
          counted.current = true;
          const startTime = performance.now();

          function animate(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * end));

            if (progress < 1) {
              requestAnimationFrame(animate);
            }
          }

          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end, duration]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export default function Statistics() {
  return (
    <section className="py-16 sm:py-24 bg-gradient-to-br from-civic-600 to-blue-700 dark:from-civic-800 dark:to-blue-900">
      <Container>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {statistics.map((stat) => {
            const Icon = icons[stat.icon];
            return (
              <div key={stat.id} className="text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-white">
                  <Icon className="h-7 w-7" />
                </div>
                <div className="mt-4 text-3xl sm:text-4xl font-bold text-white tabular-nums">
                  <CountUp end={stat.value} suffix={stat.suffix} />
                </div>
                <p className="mt-2 text-sm text-white/80">{stat.label}</p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
