import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MdArrowBack, MdCloudUpload } from 'react-icons/md';
import Container from '../../components/ui/Container';
import Button from '../../components/ui/Button';
import { categories } from '../../data/floodWatch';

const severityOptions = [
  { value: 'low', label: 'Low', color: 'border-green-300 bg-green-50 text-green-700 dark:border-green-700 dark:bg-green-900/20 dark:text-green-300' },
  { value: 'medium', label: 'Medium', color: 'border-amber-300 bg-amber-50 text-amber-700 dark:border-amber-700 dark:bg-amber-900/20 dark:text-amber-300' },
  { value: 'high', label: 'High', color: 'border-orange-300 bg-orange-50 text-orange-700 dark:border-orange-700 dark:bg-orange-900/20 dark:text-orange-300' },
  { value: 'critical', label: 'Critical', color: 'border-red-300 bg-red-50 text-red-700 dark:border-red-700 dark:bg-red-900/20 dark:text-red-300' },
];

export default function Report() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    category: '',
    description: '',
    location: '',
    severity: '',
  });
  const [preview, setPreview] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => setPreview(ev.target.result);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const update = (field, value) => setForm((prev) => ({ ...prev, [field]: value }));

  if (submitted) {
    return (
      <div className="flex min-h-screen items-center justify-center pt-20">
        <Container>
          <div className="mx-auto max-w-md text-center">
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/40">
              <svg className="h-10 w-10 text-green-600 dark:text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Report Submitted!</h2>
            <p className="mt-3 text-gray-500 dark:text-gray-400">
              Thank you for helping your community. Your report will be reviewed shortly.
            </p>
            <div className="mt-8 flex justify-center gap-3">
              <Button variant="secondary" onClick={() => { setSubmitted(false); setForm({ category: '', description: '', location: '', severity: '' }); setPreview(null); }}>
                Submit Another
              </Button>
              <Button variant="primary" onClick={() => navigate('/flood')}>
                Back to Dashboard
              </Button>
            </div>
          </div>
        </Container>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 sm:pt-24">
      <section className="border-b border-gray-100 bg-white pb-6 pt-6 dark:border-gray-800 dark:bg-gray-900">
        <Container>
          <button
            onClick={() => navigate(-1)}
            className="mb-4 flex items-center gap-2 text-sm text-gray-500 transition-colors hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
          >
            <MdArrowBack className="h-4 w-4" /> Back
          </button>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
            Submit a Report
          </h1>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Report flooding, drainage issues, or infrastructure damage in your area
          </p>
        </Container>
      </section>

      <section className="py-10 sm:py-14">
        <Container>
          <div className="mx-auto max-w-2xl">
            <form onSubmit={handleSubmit} className="space-y-6 rounded-2xl border border-gray-100 bg-white p-6 sm:p-8 dark:border-gray-800 dark:bg-gray-900">
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">Upload Photo</label>
                <div
                  onClick={() => document.getElementById('report-image-page').click()}
                  className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-200 p-8 transition-colors hover:border-civic-400 hover:bg-civic-50/50 dark:border-gray-700 dark:hover:border-civic-500 dark:hover:bg-civic-900/20"
                >
                  {preview ? (
                    <img src={preview} alt="Preview" className="max-h-48 rounded-lg object-cover" />
                  ) : (
                    <>
                      <MdCloudUpload className="h-12 w-12 text-gray-300" />
                      <p className="mt-3 text-sm font-medium text-gray-600 dark:text-gray-400">Click to upload an image</p>
                      <p className="mt-1 text-xs text-gray-400">JPG, PNG, or WEBP (max 5MB)</p>
                    </>
                  )}
                </div>
                <input id="report-image-page" type="file" accept="image/*" className="hidden" onChange={handleImage} />
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">Category</label>
                  <select
                    required
                    value={form.category}
                    onChange={(e) => update('category', e.target.value)}
                    className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm focus:border-civic-500 focus:outline-none focus:ring-2 focus:ring-civic-500/20 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
                  >
                    <option value="">Select category</option>
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">Location</label>
                  <input
                    type="text"
                    required
                    value={form.location}
                    onChange={(e) => update('location', e.target.value)}
                    className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm focus:border-civic-500 focus:outline-none focus:ring-2 focus:ring-civic-500/20 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
                    placeholder="e.g. Ikeja, Lagos"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">Severity</label>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {severityOptions.map((sev) => (
                    <button
                      key={sev.value}
                      type="button"
                      onClick={() => update('severity', sev.value)}
                      className={`rounded-lg border-2 px-4 py-3 text-center text-sm font-medium transition-all ${
                        form.severity === sev.value ? sev.color + ' ring-2 ring-civic-500 ring-offset-2 dark:ring-offset-gray-900' : 'border-gray-200 text-gray-600 hover:border-gray-300 dark:border-gray-700 dark:text-gray-400'
                      }`}
                    >
                      {sev.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">Description</label>
                <textarea
                  required
                  rows={4}
                  value={form.description}
                  onChange={(e) => update('description', e.target.value)}
                  className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm focus:border-civic-500 focus:outline-none focus:ring-2 focus:ring-civic-500/20 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
                  placeholder="Describe the issue in detail. Include any relevant information about the location, severity, and impact..."
                />
              </div>

              <Button type="submit" variant="primary" size="lg" className="w-full">
                Submit Report
              </Button>
            </form>
          </div>
        </Container>
      </section>
    </div>
  );
}
