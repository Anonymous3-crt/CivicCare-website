import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MdAdd, MdWater, MdArrowForward, MdWarning } from 'react-icons/md';
import Container from '../../components/ui/Container';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import StatisticsCard from '../../components/ui/StatisticsCard';
import ReportCard from '../../components/flood/ReportCard';
import MapPin from '../../components/flood/MapPin';
import MapCard from '../../components/flood/MapCard';
import CreateReportModal from '../../components/flood/CreateReportModal';
import { floodStats, floodReports, mapLocations } from '../../data/floodWatch';

function NigeriaMap({ locations, activeId, onPinClick }) {
  return (
    <svg viewBox="0 0 200 160" className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
      <rect x="10" y="15" width="180" height="130" rx="8" fill="#e2e8f0" className="dark:fill-gray-800" />
      <path
        d="M10,25 L40,15 L100,15 L160,20 L190,25 L190,100 L160,120 L100,140 L50,135 L10,120 Z"
        fill="#f1f5f9"
        stroke="#cbd5e1"
        strokeWidth="0.5"
        className="dark:fill-gray-750 dark:stroke-gray-700"
      />
      <text x="100" y="80" textAnchor="middle" fill="#94a3b8" fontSize="14" fontWeight="500" className="dark:fill-gray-600">
        NIGERIA
      </text>

      {locations.map((loc) => (
        <MapPin
          key={loc.id}
          x={loc.x}
          y={loc.y}
          severity={loc.severity}
          isActive={activeId === loc.id}
          onClick={() => onPinClick(loc)}
        />
      ))}
    </svg>
  );
}

export default function FloodDashboard() {
  const navigate = useNavigate();
  const [activePin, setActivePin] = useState(null);
  const [reportModalOpen, setReportModalOpen] = useState(false);

  const recentReports = floodReports.slice(0, 4);

  return (
    <div className="min-h-screen pt-20 sm:pt-24">
      <section className="relative overflow-hidden bg-gradient-to-br from-cyan-600 via-blue-700 to-indigo-900 pb-20 pt-12 sm:pb-28 sm:pt-16">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.1),transparent_50%)]" />
        <Container className="relative">
          <div className="max-w-2xl">
            <Badge variant="civic" className="mb-4 bg-white/20 text-white backdrop-blur-sm">
              <MdWater className="mr-1 h-4 w-4" /> Flood Watch & Response
            </Badge>
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Stay Alert,{' '}
              <span className="text-cyan-200">Stay Safe</span>
            </h1>
            <p className="mt-4 max-w-xl text-lg text-cyan-100/80">
              Real-time flood monitoring, community reporting, and emergency response coordination across Nigeria.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button variant="primary" size="lg" className="bg-white text-cyan-700 hover:bg-cyan-50" onClick={() => setReportModalOpen(true)}>
                <MdAdd className="h-5 w-5" /> Submit Report
              </Button>
              <Button variant="secondary" size="lg" className="border-white/30 text-white hover:bg-white/10" onClick={() => navigate('/community')}>
                View Reports
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <section className="-mt-12 sm:-mt-16">
        <Container>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {floodStats.map((stat) => (
              <StatisticsCard key={stat.id} {...stat} />
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <div className="mb-8 flex items-end justify-between">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
                Live Incident Map
              </h2>
              <p className="mt-2 text-gray-500 dark:text-gray-400">
                Click on pins to view incident details
              </p>
            </div>
            <div className="hidden items-center gap-3 sm:flex">
              <span className="flex items-center gap-1.5 text-xs text-gray-500">
                <span className="h-2.5 w-2.5 rounded-full bg-green-500" /> Low
              </span>
              <span className="flex items-center gap-1.5 text-xs text-gray-500">
                <span className="h-2.5 w-2.5 rounded-full bg-amber-500" /> Medium
              </span>
              <span className="flex items-center gap-1.5 text-xs text-gray-500">
                <span className="h-2.5 w-2.5 rounded-full bg-orange-500" /> High
              </span>
              <span className="flex items-center gap-1.5 text-xs text-gray-500">
                <span className="h-2.5 w-2.5 rounded-full bg-red-500" /> Critical
              </span>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-gray-100 bg-white p-4 sm:p-6 dark:border-gray-800 dark:bg-gray-900">
            <NigeriaMap
              locations={mapLocations}
              activeId={activePin?.id}
              onPinClick={setActivePin}
            />
            <MapCard location={activePin} onClose={() => setActivePin(null)} />
          </div>
        </Container>
      </section>

      <section className="bg-gray-50 py-16 dark:bg-gray-900/50 sm:py-20">
        <Container>
          <div className="mb-8 flex items-end justify-between">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
                Recent Reports
              </h2>
              <p className="mt-2 text-gray-500 dark:text-gray-400">
                Latest community-submitted reports across Nigeria
              </p>
            </div>
            <Button variant="ghost" size="sm" onClick={() => navigate('/community')} className="hidden sm:flex">
              View All <MdArrowForward className="h-4 w-4" />
            </Button>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {recentReports.map((report) => (
              <ReportCard key={report.id} report={report} />
            ))}
          </div>

          <Button variant="ghost" size="sm" onClick={() => navigate('/community')} className="mt-6 flex sm:hidden">
            View All Reports <MdArrowForward className="h-4 w-4" />
          </Button>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <div className="rounded-2xl border border-amber-200 bg-gradient-to-r from-amber-50 to-orange-50 p-6 sm:p-8 dark:border-amber-900/50 dark:from-amber-950/30 dark:to-orange-950/30">
            <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-amber-100 dark:bg-amber-900/40">
                <MdWarning className="h-6 w-6 text-amber-600 dark:text-amber-400" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">See Something? Report It!</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Help your community by reporting floods, blocked drains, or infrastructure damage.
                </p>
              </div>
              <Button variant="primary" size="lg" onClick={() => setReportModalOpen(true)}>
                <MdAdd className="h-5 w-5" /> Submit a Report
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <CreateReportModal isOpen={reportModalOpen} onClose={() => setReportModalOpen(false)} />
    </div>
  );
}
