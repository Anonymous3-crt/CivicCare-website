import { useState } from 'react';
import { MdClose, MdCloudUpload } from 'react-icons/md';
import Button from '../ui/Button';
import { categories } from '../../data/floodWatch';

const severityOptions = [
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' },
  { value: 'critical', label: 'Critical' },
];

export default function CreateReportModal({ isOpen, onClose }) {
  const [form, setForm] = useState({
    category: '',
    description: '',
    location: '',
    severity: '',
  });
  const [preview, setPreview] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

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
    setTimeout(() => {
      setSubmitted(false);
      setForm({ category: '', description: '', location: '', severity: '' });
      setPreview(null);
      onClose();
    }, 2500);
  };

  const update = (field, value) => setForm((prev) => ({ ...prev, [field]: value }));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl border border-gray-100 bg-white p-6 shadow-2xl sm:p-8 dark:border-gray-800 dark:bg-gray-900">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full p-1 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-800"
        >
          <MdClose className="h-5 w-5" />
        </button>

        {submitted ? (
          <div className="flex flex-col items-center py-12 text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/40">
              <svg className="h-8 w-8 text-green-600 dark:text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">Report Submitted!</h3>
            <p className="mt-2 text-gray-500 dark:text-gray-400">
              Your report has been received and will be reviewed shortly.
            </p>
          </div>
        ) : (
          <>
            <h3 className="mb-1 text-lg font-bold text-gray-900 dark:text-white">Submit a Report</h3>
            <p className="mb-6 text-sm text-gray-500 dark:text-gray-400">
              Report flooding, drainage issues, or infrastructure damage
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Upload Photo</label>
                <div
                  onClick={() => document.getElementById('report-image').click()}
                  className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-200 p-6 transition-colors hover:border-civic-400 hover:bg-civic-50/50 dark:border-gray-700 dark:hover:border-civic-500 dark:hover:bg-civic-900/20"
                >
                  {preview ? (
                    <img src={preview} alt="Preview" className="max-h-40 rounded-lg object-cover" />
                  ) : (
                    <>
                      <MdCloudUpload className="h-10 w-10 text-gray-300" />
                      <p className="mt-2 text-sm text-gray-500">Click to upload an image</p>
                      <p className="text-xs text-gray-400">JPG, PNG, or WEBP</p>
                    </>
                  )}
                </div>
                <input id="report-image" type="file" accept="image/*" className="hidden" onChange={handleImage} />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Category</label>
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
                <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Description</label>
                <textarea
                  required
                  rows={3}
                  value={form.description}
                  onChange={(e) => update('description', e.target.value)}
                  className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm focus:border-civic-500 focus:outline-none focus:ring-2 focus:ring-civic-500/20 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
                  placeholder="Describe the issue..."
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Location</label>
                <input
                  type="text"
                  required
                  value={form.location}
                  onChange={(e) => update('location', e.target.value)}
                  className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm focus:border-civic-500 focus:outline-none focus:ring-2 focus:ring-civic-500/20 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
                  placeholder="e.g. Ikeja, Lagos"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Severity</label>
                <div className="flex gap-2">
                  {severityOptions.map((sev) => (
                    <button
                      key={sev.value}
                      type="button"
                      onClick={() => update('severity', sev.value)}
                      className={`flex-1 rounded-lg border px-3 py-2 text-sm font-medium transition-all ${
                        form.severity === sev.value
                          ? 'border-civic-500 bg-civic-50 text-civic-700 dark:border-civic-400 dark:bg-civic-900/20 dark:text-civic-300'
                          : 'border-gray-200 text-gray-600 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-800'
                      }`}
                    >
                      {sev.label}
                    </button>
                  ))}
                </div>
              </div>

              <Button type="submit" variant="primary" size="lg" className="w-full">
                Submit Report
              </Button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
