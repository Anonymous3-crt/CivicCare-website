import { useState } from 'react';
import { MdDarkMode, MdLanguage, MdNotifications, MdAccessibility, MdPerson, MdCheck } from 'react-icons/md';
import Container from '../components/ui/Container';
import Alert from '../components/ui/Alert';

const sections = [
  {
    id: 'theme', title: 'Theme', icon: MdDarkMode, description: 'Customize your appearance',
    fields: [
      { label: 'Color Scheme', type: 'select', options: ['System', 'Light', 'Dark'], value: 'System' },
      { label: 'Compact Mode', type: 'toggle', value: false },
    ],
  },
  {
    id: 'language', title: 'Language & Region', icon: MdLanguage, description: 'Language and regional preferences',
    fields: [
      { label: 'Language', type: 'select', options: ['English', 'French', 'Portuguese', 'Swahili', 'Hausa', 'Yoruba', 'Igbo'], value: 'English' },
      { label: 'Time Zone', type: 'select', options: ['WAT (UTC+1)', 'CAT (UTC+2)', 'EAT (UTC+3)'], value: 'WAT (UTC+1)' },
    ],
  },
  {
    id: 'notifications', title: 'Notifications', icon: MdNotifications, description: 'Manage notification preferences',
    fields: [
      { label: 'Emergency Alerts', type: 'toggle', value: true },
      { label: 'Blood Donation Requests', type: 'toggle', value: true },
      { label: 'Flood Warnings', type: 'toggle', value: true },
      { label: 'Job Recommendations', type: 'toggle', value: false },
      { label: 'Email Notifications', type: 'toggle', value: true },
    ],
  },
  {
    id: 'accessibility', title: 'Accessibility', icon: MdAccessibility, description: 'Accessibility settings',
    fields: [
      { label: 'Reduce Motion', type: 'toggle', value: false },
      { label: 'High Contrast Mode', type: 'toggle', value: false },
      { label: 'Font Size', type: 'select', options: ['Small', 'Medium', 'Large'], value: 'Medium' },
    ],
  },
  {
    id: 'profile', title: 'Profile', icon: MdPerson, description: 'Your personal information',
    fields: [
      { label: 'Full Name', type: 'text', value: 'Chidi Okonkwo' },
      { label: 'Email', type: 'text', value: 'chidi@civicare.africa' },
      { label: 'Phone', type: 'text', value: '+234 803 111 2233' },
      { label: 'Location', type: 'text', value: 'Lagos, Nigeria' },
    ],
  },
];

export default function Settings() {
  const [saved, setSaved] = useState(false);
  const [values, setValues] = useState({});

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="min-h-screen pt-20 sm:pt-24">
      <section className="border-b border-gray-100 bg-white pb-8 pt-8 dark:border-gray-800 dark:bg-gray-900">
        <Container>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">Settings</h1>
          <p className="mt-2 text-gray-500 dark:text-gray-400">Manage your account and application preferences.</p>
        </Container>
      </section>

      <section className="py-10 sm:py-14">
        <Container>
          <div className="mx-auto max-w-3xl space-y-8">
            {saved && <Alert variant="success" title="Settings saved" message="Your preferences have been updated." dismissible={false} />}

            {sections.map((section) => {
              const Icon = section.icon;
              return (
                <div key={section.id} className="rounded-2xl border border-gray-100 bg-white p-6 sm:p-8 dark:border-gray-800 dark:bg-gray-900">
                  <div className="mb-6 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-100 dark:bg-gray-800">
                      <Icon className="h-5 w-5 text-gray-600 dark:text-gray-400" />
                    </div>
                    <div>
                      <h2 className="text-lg font-bold text-gray-900 dark:text-white">{section.title}</h2>
                      <p className="text-sm text-gray-500 dark:text-gray-400">{section.description}</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    {section.fields.map((field) => (
                      <div key={field.label} className="flex items-center justify-between gap-4">
                        <label className="text-sm text-gray-700 dark:text-gray-300">{field.label}</label>
                        {field.type === 'toggle' && (
                          <button
                            role="switch"
                            aria-checked={values[field.label] ?? field.value}
                            onClick={() => setValues((v) => ({ ...v, [field.label]: !(v[field.label] ?? field.value) }))}
                            className={`relative h-6 w-11 rounded-full transition-colors ${(values[field.label] ?? field.value) ? 'bg-civic-600' : 'bg-gray-200 dark:bg-gray-700'}`}
                          >
                            <span className={`absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-transform ${(values[field.label] ?? field.value) ? 'translate-x-5' : ''}`} />
                          </button>
                        )}
                        {field.type === 'select' && (
                          <select
                            defaultValue={field.value}
                            className="rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-sm text-gray-700 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300"
                          >
                            {field.options.map((o) => <option key={o}>{o}</option>)}
                          </select>
                        )}
                        {field.type === 'text' && (
                          <input
                            type="text"
                            defaultValue={field.value}
                            className="w-48 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-sm text-gray-700 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 text-right"
                          />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}

            <div className="flex justify-end">
              <button
                onClick={handleSave}
                className="inline-flex items-center gap-2 rounded-xl bg-civic-600 px-6 py-3 text-sm font-medium text-white shadow-sm transition-all hover:bg-civic-700 active:scale-[0.97]"
              >
                <MdCheck className="h-4 w-4" /> Save Settings
              </button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
