import { useState } from 'react';
import { MdClose, MdLocationOn, MdPerson, MdCalendarToday, MdCategory, MdWater } from 'react-icons/md';
import Container from '../../components/ui/Container';
import SearchBar from '../../components/ui/SearchBar';
import FilterBar from '../../components/ui/FilterBar';
import Badge from '../../components/ui/Badge';
import ReportCard from '../../components/flood/ReportCard';
import StatusBadge from '../../components/flood/StatusBadge';
import Timeline from '../../components/flood/Timeline';
import { floodReports, categories, statuses } from '../../data/floodWatch';

const categoryOptions = [{ value: 'all', label: 'All Categories' }, ...categories.map((c) => ({ value: c, label: c }))];
const statusOptions = [{ value: 'all', label: 'All Status' }, ...statuses.map((s) => ({ value: s, label: s }))];

const severityConfig = {
  low: { bg: 'bg-green-100 dark:bg-green-900/40', text: 'text-green-700 dark:text-green-300', dot: 'bg-green-500' },
  medium: { bg: 'bg-amber-100 dark:bg-amber-900/40', text: 'text-amber-700 dark:text-amber-300', dot: 'bg-amber-500' },
  high: { bg: 'bg-orange-100 dark:bg-orange-900/40', text: 'text-orange-700 dark:text-orange-300', dot: 'bg-orange-500' },
  critical: { bg: 'bg-red-100 dark:bg-red-900/40', text: 'text-red-700 dark:text-red-300', dot: 'bg-red-500' },
};

export default function Community() {
  const [search, setSearch] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedReport, setSelectedReport] = useState(null);

  const filtered = floodReports.filter((r) => {
    const matchesSearch =
      r.location.toLowerCase().includes(search.toLowerCase()) ||
      r.description.toLowerCase().includes(search.toLowerCase()) ||
      r.reportedBy.toLowerCase().includes(search.toLowerCase());
    const matchesCat = filterCategory === 'all' || r.category === filterCategory;
    const matchesStatus = filterStatus === 'all' || r.status === filterStatus;
    return matchesSearch && matchesCat && matchesStatus;
  });

  return (
    <div className="min-h-screen pt-20 sm:pt-24">
      <section className="border-b border-gray-100 bg-white pb-8 pt-8 dark:border-gray-800 dark:bg-gray-900">
        <Container>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-cyan-100 dark:bg-cyan-900/40">
              <MdWater className="h-5 w-5 text-cyan-600 dark:text-cyan-400" />
            </div>
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
                Community Reports
              </h1>
              <p className="mt-1 text-gray-500 dark:text-gray-400">
                {filtered.length} report{filtered.length !== 1 ? 's' : ''} found
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-4">
            <SearchBar
              value={search}
              onChange={setSearch}
              placeholder="Search reports by location, description, or reporter..."
            />
            <div className="flex flex-wrap gap-4">
              <FilterBar
                options={categoryOptions}
                selected={filterCategory}
                onChange={setFilterCategory}
              />
              <FilterBar
                options={statusOptions}
                selected={filterStatus}
                onChange={setFilterStatus}
              />
            </div>
          </div>
        </Container>
      </section>

      <section className="py-10 sm:py-14">
        <Container>
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <MdWater className="h-12 w-12 text-gray-300" />
              <p className="mt-4 text-lg font-medium text-gray-500">No reports found</p>
              <p className="mt-1 text-sm text-gray-400">Try adjusting your search or filters</p>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filtered.map((report) => (
                <ReportCard
                  key={report.id}
                  report={report}
                  onSelect={setSelectedReport}
                />
              ))}
            </div>
          )}
        </Container>
      </section>

      {selectedReport && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setSelectedReport(null)} />
          <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-gray-100 bg-white shadow-2xl dark:border-gray-800 dark:bg-gray-900">
            <button
              onClick={() => setSelectedReport(null)}
              className="absolute right-4 top-4 z-10 rounded-full bg-white/80 p-1.5 text-gray-500 backdrop-blur-sm transition-colors hover:bg-white hover:text-gray-700 dark:bg-gray-800/80 dark:text-gray-400 dark:hover:bg-gray-800"
            >
              <MdClose className="h-5 w-5" />
            </button>

            <div className="relative h-56 sm:h-64">
              <img
                src={selectedReport.photo}
                alt={selectedReport.category}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center gap-2">
                <Badge variant="civic">{selectedReport.category}</Badge>
                <StatusBadge status={selectedReport.status} />
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Report Details</h2>
                <div className="mt-4 space-y-3 text-sm text-gray-600 dark:text-gray-300">
                  <div className="flex items-center gap-3">
                    <MdCategory className="h-5 w-5 text-gray-400" />
                    <span>Category: <strong>{selectedReport.category}</strong></span>
                  </div>
                  <div className="flex items-center gap-3">
                    <MdLocationOn className="h-5 w-5 text-gray-400" />
                    <span>Location: <strong>{selectedReport.location}</strong></span>
                  </div>
                  <div className="flex items-center gap-3">
                    <MdCalendarToday className="h-5 w-5 text-gray-400" />
                    <span>Reported on: <strong>{selectedReport.date}</strong></span>
                  </div>
                  <div className="flex items-center gap-3">
                    <MdPerson className="h-5 w-5 text-gray-400" />
                    <span>Reported by: <strong>{selectedReport.reportedBy}</strong></span>
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <h3 className="mb-3 text-lg font-semibold text-gray-900 dark:text-white">Severity</h3>
                <span className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-medium ${(severityConfig[selectedReport.severity] || severityConfig.low).bg} ${(severityConfig[selectedReport.severity] || severityConfig.low).text}`}>
                  <span className={`h-2 w-2 rounded-full ${(severityConfig[selectedReport.severity] || severityConfig.low).dot}`} />
                  {selectedReport.severity.charAt(0).toUpperCase() + selectedReport.severity.slice(1)}
                </span>
              </div>

              <div className="mb-6">
                <h3 className="mb-3 text-lg font-semibold text-gray-900 dark:text-white">Description</h3>
                <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-300">{selectedReport.description}</p>
              </div>

              <div className="mb-6">
                <h3 className="mb-3 text-lg font-semibold text-gray-900 dark:text-white">Status Progress</h3>
                <Timeline currentStatus={selectedReport.status} />
              </div>

              {selectedReport.assignedTo && (
                <div className="rounded-xl bg-civic-50 p-4 dark:bg-civic-900/20">
                  <p className="text-sm text-civic-700 dark:text-civic-300">
                    <strong>Assigned to:</strong> {selectedReport.assignedTo}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
