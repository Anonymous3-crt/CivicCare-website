import { useParams, useNavigate } from 'react-router-dom';
import { MdArrowBack, MdLocationOn, MdAccessTime, MdCalendarToday, MdBusinessCenter, MdCheck } from 'react-icons/md';
import Container from '../../components/ui/Container';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { jobs, employers } from '../../data/employment';

const typeColors = {
  'Full Time': 'success',
  'Part Time': 'warning',
  'Internship': 'civic',
};

export default function JobDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const job = jobs.find((j) => j.id === Number(id));
  const employer = job ? employers.find((e) => e.id === job.companyId) : null;

  if (!job) {
    return (
      <div className="flex min-h-screen items-center justify-center pt-20">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Job Not Found</h2>
          <p className="mt-2 text-gray-500">This job listing doesn't exist.</p>
          <Button variant="primary" className="mt-6" onClick={() => navigate('/jobs')}>Back to Jobs</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 sm:pt-24">
      <section className="border-b border-gray-100 bg-white pb-6 pt-6 dark:border-gray-800 dark:bg-gray-900">
        <Container>
          <button onClick={() => navigate(-1)} className="mb-4 flex items-center gap-2 text-sm text-gray-500 transition-colors hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200">
            <MdArrowBack className="h-4 w-4" /> Back
          </button>

          <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start gap-4">
              <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-gray-100 dark:bg-gray-800">
                <img src={job.companyLogo} alt={job.company} className="h-full w-full object-cover" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl">{job.title}</h1>
                  <Badge variant={typeColors[job.type] || 'default'}>{job.type}</Badge>
                  {job.remote && <Badge variant="success">Remote</Badge>}
                </div>
                <p className="mt-1 text-lg text-gray-500 dark:text-gray-400">{job.company}</p>
                <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                  <span className="flex items-center gap-1"><MdLocationOn className="h-4 w-4" /> {job.location}</span>
                  <span className="flex items-center gap-1"><MdBusinessCenter className="h-4 w-4" /> {job.experience}</span>
                  <span className="flex items-center gap-1"><MdCalendarToday className="h-4 w-4" /> Deadline: {job.deadline}</span>
                  <span className="flex items-center gap-1"><MdAccessTime className="h-4 w-4" /> Posted: {job.postedDate}</span>
                </div>
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-3">
              <span className="text-xl font-bold text-gray-900 dark:text-white">{job.salary}</span>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-10 sm:py-14">
        <Container>
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h2 className="mb-4 text-xl font-bold text-gray-900 dark:text-white">Description</h2>
                <p className="text-gray-600 leading-relaxed dark:text-gray-300">{job.description}</p>
              </div>

              <div>
                <h2 className="mb-4 text-xl font-bold text-gray-900 dark:text-white">Requirements</h2>
                <ul className="space-y-3">
                  {job.requirements.map((req, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-gray-600 dark:text-gray-300">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-civic-100 text-civic-600 dark:bg-civic-900/40 dark:text-civic-400">
                        <MdCheck className="h-3 w-3" />
                      </span>
                      {req}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="mb-4 text-xl font-bold text-gray-900 dark:text-white">Responsibilities</h2>
                <ul className="space-y-3">
                  {job.responsibilities.map((resp, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-gray-600 dark:text-gray-300">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-civic-100 text-civic-600 dark:bg-civic-900/40 dark:text-civic-400">
                        <MdCheck className="h-3 w-3" />
                      </span>
                      {resp}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="mb-4 text-xl font-bold text-gray-900 dark:text-white">Benefits</h2>
                <ul className="space-y-3">
                  {job.benefits.map((ben, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-gray-600 dark:text-gray-300">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-600 dark:bg-green-900/40 dark:text-green-400">
                        <MdCheck className="h-3 w-3" />
                      </span>
                      {ben}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="space-y-6">
              <div className="rounded-2xl border border-gray-100 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
                <h3 className="mb-4 text-lg font-bold text-gray-900 dark:text-white">Skills Required</h3>
                <div className="flex flex-wrap gap-2">
                  {job.skills.map((skill) => (
                    <Badge key={skill} variant="civic" className="text-sm px-3 py-1">{skill}</Badge>
                  ))}
                </div>
              </div>

              {employer && (
                <div className="rounded-2xl border border-gray-100 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
                  <h3 className="mb-4 text-lg font-bold text-gray-900 dark:text-white">About {employer.name}</h3>
                  <div className="mb-4 flex items-center gap-3">
                    <div className="h-12 w-12 overflow-hidden rounded-xl bg-gray-100 dark:bg-gray-800">
                      <img src={employer.logo} alt={employer.name} className="h-full w-full object-cover" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 dark:text-white">{employer.name}</p>
                      <p className="text-sm text-gray-500">{employer.industry}</p>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed dark:text-gray-300">{employer.description}</p>
                  <div className="mt-4 space-y-2 text-sm text-gray-500 dark:text-gray-400">
                    <p>{employer.location} · {employer.employees} employees</p>
                    <p>Founded {employer.founded}</p>
                  </div>
                </div>
              )}

              <Button
                variant="primary"
                size="lg"
                className="w-full"
                onClick={() => alert('Application submitted! (Simulation)')}
              >
                Apply Now
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
