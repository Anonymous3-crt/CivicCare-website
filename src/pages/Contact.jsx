import { MdEmail, MdPhone, MdLocationOn, MdAccessTime, MdSend } from 'react-icons/md';
import Container from '../components/ui/Container';
import Button from '../components/ui/Button';

const contactInfo = [
  {
    icon: MdEmail,
    label: 'Email',
    value: 'hello@civicare.africa',
    href: 'mailto:hello@civicare.africa',
  },
  {
    icon: MdPhone,
    label: 'Phone',
    value: '+234 800 CIVICARE',
    href: 'tel:+2348002484227',
  },
  {
    icon: MdLocationOn,
    label: 'Location',
    value: 'Lagos, Nigeria',
  },
  {
    icon: MdAccessTime,
    label: 'Response Time',
    value: 'Within 24 hours',
  },
];

export default function Contact() {
  return (
    <>
      <section className="pt-28 pb-16 sm:pt-36 sm:pb-20">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-civic-200 bg-civic-50 px-4 py-1.5 text-xs font-medium text-civic-700 dark:border-civic-800 dark:bg-civic-900/30 dark:text-civic-300">
              Contact Us
            </div>
            <h1 className="mt-6 text-4xl sm:text-5xl font-bold tracking-tight text-gray-900 dark:text-white text-balance">
              Let&apos;s{' '}
              <span className="bg-gradient-to-r from-civic-600 to-blue-500 bg-clip-text text-transparent">
                Work Together
              </span>
            </h1>
            <p className="mt-6 text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
              Have a question, partnership idea, or want to bring CivicCare to your community?
              We&apos;d love to hear from you.
            </p>
          </div>
        </Container>
      </section>

      <section className="pb-16 sm:pb-24">
        <Container>
          <div className="grid gap-8 lg:grid-cols-5">
            <div className="lg:col-span-2 space-y-6">
              {contactInfo.map((info) => {
                const Icon = info.icon;
                return (
                  <div key={info.label} className="flex items-start gap-4">
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-civic-50 text-civic-600 dark:bg-civic-900/40 dark:text-civic-400">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">
                        {info.label}
                      </p>
                      {info.href ? (
                        <a
                          href={info.href}
                          className="text-sm text-gray-600 transition-colors hover:text-civic-600 dark:text-gray-400 dark:hover:text-civic-400"
                        >
                          {info.value}
                        </a>
                      ) : (
                        <p className="text-sm text-gray-600 dark:text-gray-400">{info.value}</p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="lg:col-span-3 rounded-2xl border border-gray-100 bg-white p-6 sm:p-8 dark:border-gray-800 dark:bg-gray-900">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                Send Us a Message
              </h2>
              <form
                onSubmit={(e) => e.preventDefault()}
                className="mt-6 space-y-5"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-gray-700 dark:text-gray-300"
                    >
                      Full Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      placeholder="Your name"
                      className="mt-1.5 block w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm outline-none transition-colors focus:border-civic-500 focus:ring-2 focus:ring-civic-500/20 dark:border-gray-700 dark:bg-gray-800 dark:text-white dark:placeholder:text-gray-500"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-gray-700 dark:text-gray-300"
                    >
                      Email Address
                    </label>
                    <input
                      id="email"
                      type="email"
                      placeholder="you@example.com"
                      className="mt-1.5 block w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm outline-none transition-colors focus:border-civic-500 focus:ring-2 focus:ring-civic-500/20 dark:border-gray-700 dark:bg-gray-800 dark:text-white dark:placeholder:text-gray-500"
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="subject"
                    className="block text-sm font-medium text-gray-700 dark:text-gray-300"
                  >
                    Subject
                  </label>
                  <input
                    id="subject"
                    type="text"
                    placeholder="How can we help?"
                    className="mt-1.5 block w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm outline-none transition-colors focus:border-civic-500 focus:ring-2 focus:ring-civic-500/20 dark:border-gray-700 dark:bg-gray-800 dark:text-white dark:placeholder:text-gray-500"
                  />
                </div>
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-gray-700 dark:text-gray-300"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    placeholder="Tell us more about what you're looking for..."
                    className="mt-1.5 block w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm outline-none transition-colors focus:border-civic-500 focus:ring-2 focus:ring-civic-500/20 dark:border-gray-700 dark:bg-gray-800 dark:text-white dark:placeholder:text-gray-500 resize-y"
                  />
                </div>
                <Button type="submit" variant="primary" size="lg">
                  <MdSend className="h-5 w-5" />
                  Send Message
                </Button>
              </form>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
