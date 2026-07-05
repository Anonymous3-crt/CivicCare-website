import { useState } from 'react';
import { MdDescription, MdSearch, MdCalendarToday, MdWork, MdPerson } from 'react-icons/md';
import Container from '../../components/ui/Container';
import Badge from '../../components/ui/Badge';
import SearchBar from '../../components/ui/SearchBar';
import FilterBar from '../../components/ui/FilterBar';
import Button from '../../components/ui/Button';
import { applications, jobs, applicants } from '../../data/employment';

const statusColors = {
  Pending: 'default',
  Reviewed: 'civic',
  Shortlisted: 'warning',
  Interview: 'success',
  Rejected: 'danger',
};

const statusOptions = [
  { value: 'all', label: 'All Status' },
  { value: 'Pending', label: 'Pending' },
  { value: 'Reviewed', label: 'Reviewed' },
  { value: 'Shortlisted', label: 'Shortlisted' },
  { value: 'Interview', label: 'Interview' },
  { value: 'Rejected', label: 'Rejected' },
];

export default function Applications() {
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const enriched = applications.map((app) => {
    const job = jobs.find((j) => j.id === app.jobId);
    const applicant = applicants.find((a) => a.id === app.applicantId);
    return { ...app, job, applicant };
  }).filter((app) => app.job && app.applicant);

  const filtered = enriched.filter((app) => {
    const matchesSearch =
      app.job.title.toLowerCase().includes(search.toLowerCase()) ||
      app.applicant.name.toLowerCase().includes(search.toLowerCase()) ||
      app.job.company.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = filterStatus === 'all' || app.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="min-h-screen pt-20 sm:pt-24">
      <section className="border-b border-gray-100 bg-white pb-8 pt-8 dark:border-gray-800 dark:bg-gray-900">
        <Container>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-100 dark:bg-violet-900/40">
              <MdDescription className="h-5 w-5 text-violet-600 dark:text-violet-400" />
            </div>
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
                Applications
              </h1>
              <p className="mt-1 text-gray-500 dark:text-gray-400">
                {filtered.length} application{filtered.length !== 1 ? 's' : ''}
              </p>
            </div>
          </div>
          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
            <SearchBar
              value={search}
              onChange={setSearch}
              placeholder="Search by job title, applicant, or company..."
              className="flex-1"
            />
            <FilterBar options={statusOptions} selected={filterStatus} onChange={setFilterStatus} />
          </div>
        </Container>
      </section>

      <section className="py-10 sm:py-14">
        <Container>
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <MdSearch className="h-12 w-12 text-gray-300" />
              <p className="mt-4 text-lg font-medium text-gray-500">No applications found</p>
              <p className="mt-1 text-sm text-gray-400">Try adjusting your search or filters</p>
            </div>
          ) : (
            <div className="space-y-4">
              {filtered.map((app) => (
                <div key={app.id} className="rounded-2xl border border-gray-100 bg-white p-5 transition-all hover:shadow-md sm:p-6 dark:border-gray-800 dark:bg-gray-900">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-start gap-4">
                      <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800">
                        <img src={app.applicant.photo} alt={app.applicant.name} className="h-full w-full object-cover" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white">{app.applicant.name}</h3>
                        <p className="mt-0.5 text-sm text-gray-500 dark:text-gray-400">
                          Applied for <strong>{app.job.title}</strong> at {app.job.company}
                        </p>
                        <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-gray-400">
                          <span className="flex items-center gap-1">
                            <MdCalendarToday className="h-3.5 w-3.5" /> {app.appliedDate}
                          </span>
                          <span className="flex items-center gap-1">
                            <MdWork className="h-3.5 w-3.5" /> {app.job.type}
                          </span>
                          <span className="flex items-center gap-1">
                            <MdPerson className="h-3.5 w-3.5" /> {app.job.location}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge variant={statusColors[app.status] || 'default'}>{app.status}</Badge>
                      <Button variant="ghost" size="sm">
                        View Details
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Container>
      </section>
    </div>
  );
}
