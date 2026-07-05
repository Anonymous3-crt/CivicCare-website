import { MdEmail, MdPhone, MdHeadset, MdMessage } from 'react-icons/md';
import Container from '../components/ui/Container';
import { supportCategories } from '../data/help';

export default function Support() {
  return (
    <div className="min-h-screen pt-20 sm:pt-24">
      <section className="border-b border-gray-100 bg-white pb-8 pt-8 dark:border-gray-800 dark:bg-gray-900">
        <Container>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-civic-100 dark:bg-civic-900/40">
              <MdHeadset className="h-5 w-5 text-civic-600 dark:text-civic-400" />
            </div>
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">Support</h1>
              <p className="mt-1 text-gray-500 dark:text-gray-400">Get help from our support team.</p>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-10 sm:py-14">
        <Container>
          <div className="mx-auto max-w-4xl">
            <div className="mb-10 grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-gray-100 bg-white p-6 text-center dark:border-gray-800 dark:bg-gray-900">
                <MdEmail className="mx-auto h-7 w-7 text-civic-600" />
                <h3 className="mt-3 font-semibold text-gray-900 dark:text-white">Email Us</h3>
                <p className="mt-1 text-sm text-gray-500">hello@civicare.africa</p>
                <p className="text-sm text-gray-400">Response within 24h</p>
              </div>
              <div className="rounded-2xl border border-gray-100 bg-white p-6 text-center dark:border-gray-800 dark:bg-gray-900">
                <MdPhone className="mx-auto h-7 w-7 text-civic-600" />
                <h3 className="mt-3 font-semibold text-gray-900 dark:text-white">Call Us</h3>
                <p className="mt-1 text-sm text-gray-500">+234 800 CIVICARE</p>
                <p className="text-sm text-gray-400">Mon-Fri, 8AM-6PM</p>
              </div>
              <div className="rounded-2xl border border-gray-100 bg-white p-6 text-center dark:border-gray-800 dark:bg-gray-900">
                <MdMessage className="mx-auto h-7 w-7 text-civic-600" />
                <h3 className="mt-3 font-semibold text-gray-900 dark:text-white">Live Chat</h3>
                <p className="mt-1 text-sm text-gray-500">Chat with our team</p>
                <p className="text-sm text-gray-400">Available 24/7</p>
              </div>
            </div>

            <h2 className="mb-6 text-xl font-bold text-gray-900 dark:text-white">Browse by Topic</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {supportCategories.map((cat) => (
                <div key={cat.id} className="rounded-2xl border border-gray-100 bg-white p-5 transition-all hover:shadow-md dark:border-gray-800 dark:bg-gray-900 sm:p-6">
                  <h3 className="font-semibold text-gray-900 dark:text-white">{cat.title}</h3>
                  <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">{cat.description}</p>
                  <a href={`mailto:${cat.email}`} className="mt-3 inline-block text-sm font-medium text-civic-600 hover:text-civic-700 dark:text-civic-400">
                    {cat.email}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
