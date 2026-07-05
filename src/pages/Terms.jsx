import Container from '../components/ui/Container';

export default function Terms() {
  return (
    <div className="min-h-screen pt-20 sm:pt-24">
      <section className="border-b border-gray-100 bg-white pb-8 pt-8 dark:border-gray-800 dark:bg-gray-900">
        <Container>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">Terms of Service</h1>
          <p className="mt-2 text-gray-500 dark:text-gray-400">Last updated: July 2026</p>
        </Container>
      </section>

      <section className="py-10 sm:py-14">
        <Container>
          <div className="prose prose-gray mx-auto max-w-3xl dark:prose-invert space-y-6">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">1. Acceptance of Terms</h2>
            <p className="text-gray-600 leading-relaxed dark:text-gray-300">By accessing and using CivicCare Africa, you agree to be bound by these Terms of Service. If you do not agree, please do not use our platform.</p>

            <h2 className="text-xl font-bold text-gray-900 dark:text-white">2. Description of Service</h2>
            <p className="text-gray-600 leading-relaxed dark:text-gray-300">CivicCare Africa provides a community platform connecting users with healthcare services, blood donation networks, flood monitoring, and employment opportunities.</p>

            <h2 className="text-xl font-bold text-gray-900 dark:text-white">3. User Responsibilities</h2>
            <p className="text-gray-600 leading-relaxed dark:text-gray-300">Users agree to provide accurate information, use the platform responsibly, and not engage in fraudulent or harmful activities.</p>

            <h2 className="text-xl font-bold text-gray-900 dark:text-white">4. Limitation of Liability</h2>
            <p className="text-gray-600 leading-relaxed dark:text-gray-300">CivicCare Africa acts as an intermediary platform and is not liable for the quality of medical services, blood donations, or employment outcomes.</p>

            <h2 className="text-xl font-bold text-gray-900 dark:text-white">5. Modifications</h2>
            <p className="text-gray-600 leading-relaxed dark:text-gray-300">We reserve the right to modify these terms at any time. Users will be notified of significant changes.</p>

            <h2 className="text-xl font-bold text-gray-900 dark:text-white">6. Governing Law</h2>
            <p className="text-gray-600 leading-relaxed dark:text-gray-300">These terms are governed by the laws of the Federal Republic of Nigeria.</p>
          </div>
        </Container>
      </section>
    </div>
  );
}
