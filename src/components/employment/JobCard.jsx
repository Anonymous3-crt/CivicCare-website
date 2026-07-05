import { useNavigate } from 'react-router-dom';
import { MdLocationOn, MdBookmarkBorder, MdBookmark, MdArrowForward, MdCalendarToday, MdBusinessCenter } from 'react-icons/md';
import Badge from '../ui/Badge';
import Button from '../ui/Button';

const typeColors = {
  'Full Time': 'success',
  'Part Time': 'warning',
  'Internship': 'civic',
};

export default function JobCard({ job, onSave, saved = false }) {
  const navigate = useNavigate();

  return (
    <div className="group rounded-2xl border border-gray-100 bg-white p-5 transition-all duration-300 hover:shadow-xl hover:shadow-gray-200/50 hover:-translate-y-1 sm:p-6 dark:border-gray-800 dark:bg-gray-900 dark:hover:shadow-gray-900/50">
      <div className="flex items-start gap-4">
        <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-gray-100 dark:bg-gray-800">
          <img src={job.companyLogo} alt={job.company} className="h-full w-full object-cover" loading="lazy" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3
                onClick={() => navigate(`/job/${job.id}`)}
                className="cursor-pointer text-lg font-bold text-gray-900 transition-colors hover:text-civic-600 dark:text-white dark:hover:text-civic-400"
              >
                {job.title}
              </h3>
              <p className="mt-0.5 text-sm text-gray-500 dark:text-gray-400">{job.company}</p>
            </div>
            <button
              onClick={() => onSave?.(job.id)}
              className="shrink-0 rounded-lg p-1.5 text-gray-300 transition-colors hover:bg-gray-100 hover:text-civic-600 dark:text-gray-600 dark:hover:bg-gray-800 dark:hover:text-civic-400"
            >
              {saved ? <MdBookmark className="h-5 w-5 text-civic-600" /> : <MdBookmarkBorder className="h-5 w-5" />}
            </button>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-gray-500 dark:text-gray-400">
            <span className="flex items-center gap-1">
              <MdLocationOn className="h-4 w-4" /> {job.location}
            </span>
            <span className="flex items-center gap-1">
              <MdBusinessCenter className="h-4 w-4" /> {job.experience}
            </span>
            {job.deadline && (
              <span className="flex items-center gap-1">
                <MdCalendarToday className="h-4 w-4" /> Deadline: {job.deadline}
              </span>
            )}
          </div>

          <div className="mt-3 flex items-center gap-2">
            <Badge variant={typeColors[job.type] || 'default'}>{job.type}</Badge>
            <Badge variant={job.remote ? 'success' : 'default'}>{job.remote ? 'Remote' : 'On-site'}</Badge>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-1.5">
            {job.skills.slice(0, 3).map((skill) => (
              <span key={skill} className="rounded-md bg-gray-100 px-2 py-0.5 text-xs text-gray-600 dark:bg-gray-800 dark:text-gray-400">
                {skill}
              </span>
            ))}
            {job.skills.length > 3 && (
              <span className="text-xs text-gray-400">+{job.skills.length - 3}</span>
            )}
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-4 dark:border-gray-800">
            <span className="text-sm font-semibold text-gray-900 dark:text-white">{job.salary}</span>
            <div className="flex gap-2">
              <Button variant="ghost" size="sm" onClick={() => navigate(`/job/${job.id}`)}>
                View <MdArrowForward className="h-4 w-4" />
              </Button>
              <Button variant="primary" size="sm" onClick={() => navigate(`/job/${job.id}`)}>
                Apply
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
