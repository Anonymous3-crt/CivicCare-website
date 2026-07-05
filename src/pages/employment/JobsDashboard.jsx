import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MdWork, MdSearch } from 'react-icons/md';
import Container from '../../components/ui/Container';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import SearchBar from '../../components/ui/SearchBar';
import FilterBar from '../../components/ui/FilterBar';
import JobCard from '../../components/employment/JobCard';
import { jobStats, jobs, jobTypes } from '../../data/employment';

const typeOptions = [{ value: 'all', label: 'All Types' }, ...jobTypes.map((t) => ({ value: t, label: t }))];
const sortOptions = [
  { value: 'newest', label: 'Newest' },
  { value: 'oldest', label: 'Oldest' },
  { value: 'salary', label: 'Salary' },
];

export default function JobsDashboard() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [sort, setSort] = useState('newest');
  const [savedJobs, setSavedJobs] = useState(new Set());

  const filtered = [...jobs]
    .filter((j) => {
      const matchesSearch = j.title.toLowerCase().includes(search.toLowerCase()) ||
        j.company.toLowerCase().includes(search.toLowerCase()) ||
        j.location.toLowerCase().includes(search.toLowerCase()) ||
        j.skills.some((s) => s.toLowerCase().includes(search.toLowerCase()));
      const matchesType = filterType === 'all' || j.type === filterType;
      return matchesSearch && matchesType;
    })
    .sort((a, b) => {
      if (sort === 'newest') return new Date(b.postedDate) - new Date(a.postedDate);
      if (sort === 'oldest') return new Date(a.postedDate) - new Date(b.postedDate);
      if (sort === 'salary') return b.salary.length - a.salary.length;
      return 0;
    });

  const toggleSave = (id) => {
    setSavedJobs((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  return (
    <div className="min-h-screen pt-20 sm:pt-24">
      <section className="relative overflow-hidden bg-gradient-to-br from-violet-600 via-purple-700 to-indigo-900 pb-20 pt-12 sm:pb-28 sm:pt-16">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.1),transparent_50%)]" />
        <Container className="relative">
          <div className="max-w-2xl">
            <Badge variant="civic" className="mb-4 bg-white/20 text-white backdrop-blur-sm">
              <MdWork className="mr-1 h-4 w-4" /> Employment Hub
            </Badge>
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Find Your{' '}
              <span className="text-violet-200">Dream Job</span>
            </h1>
            <p className="mt-4 max-w-xl text-lg text-violet-100/80">
              Connect with top employers across Africa. Browse hundreds of opportunities and take the next step in your career.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button variant="primary" size="lg" className="bg-white text-violet-700 hover:bg-violet-50" onClick={() => navigate('/jobs')}>
                <MdWork className="h-5 w-5" /> Browse Jobs
              </Button>
              <Button variant="secondary" size="lg" className="border-white/30 text-white hover:bg-white/10" onClick={() => navigate('/employers')}>
                View Employers
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <section className="-mt-12 sm:-mt-16">
        <Container>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {jobStats.map((stat) => (
              <div key={stat.id} className="rounded-2xl border border-gray-100 bg-white p-6 transition-all hover:shadow-lg hover:-translate-y-1 dark:border-gray-800 dark:bg-gray-900">
                <div className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900 dark:text-white">
                  {stat.value}{stat.suffix}
                </div>
                <div className="mt-1 text-sm text-gray-500 dark:text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <div className="mb-8 flex items-end justify-between">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
                Available Positions
              </h2>
              <p className="mt-2 text-gray-500 dark:text-gray-400">{filtered.length} jobs found</p>
            </div>
          </div>

          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <SearchBar
              value={search}
              onChange={setSearch}
              placeholder="Search jobs, companies, skills..."
              className="flex-1"
            />
            <FilterBar options={typeOptions} selected={filterType} onChange={setFilterType} />
            <FilterBar options={sortOptions} selected={sort} onChange={setSort} />
          </div>

          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <MdSearch className="h-12 w-12 text-gray-300" />
              <p className="mt-4 text-lg font-medium text-gray-500">No jobs found</p>
              <p className="mt-1 text-sm text-gray-400">Try adjusting your search or filters</p>
            </div>
          ) : (
            <div className="grid gap-5">
              {filtered.map((job) => (
                <JobCard key={job.id} job={job} saved={savedJobs.has(job.id)} onSave={toggleSave} />
              ))}
            </div>
          )}
        </Container>
      </section>
    </div>
  );
}
