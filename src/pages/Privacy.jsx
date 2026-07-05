import Container from '../components/ui/Container';

export default function Privacy() {
  return (
    <div className="min-h-screen pt-20 sm:pt-24">
      <section className="border-b border-gray-100 bg-white pb-8 pt-8 dark:border-gray-800 dark:bg-gray-900">
        <Container>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">Privacy Policy</h1>
          <p className="mt-2 text-gray-500 dark:text-gray-400">Last updated: July 2026</p>
        </Container>
      </section>

      <section className="py-10 sm:py-14">
        <Container>
          <div className="prose prose-gray mx-auto max-w-3xl dark:prose-invert space-y-6">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">1. Information We Collect</h2>
            <p className="text-gray-600 leading-relaxed dark:text-gray-300">We collect information you provide directly, including name, email address, phone number, and location data when you use our services. We also automatically collect usage data to improve our platform.</p>

            <h2 className="text-xl font-bold text-gray-900 dark:text-white">2. How We Use Your Information</h2>
            <p className="text-gray-600 leading-relaxed dark:text-gray-300">Your information is used to provide and improve our services, connect you with healthcare providers, match blood donors with recipients, coordinate flood response, and facilitate job applications.</p>

            <h2 className="text-xl font-bold text-gray-900 dark:text-white">3. Data Sharing</h2>
            <p className="text-gray-600 leading-relaxed dark:text-gray-300">We do not sell your personal data. Information may be shared with authorized healthcare facilities, emergency services, and employers solely for service delivery purposes.</p>

            <h2 className="text-xl font-bold text-gray-900 dark:text-white">4. Data Security</h2>
            <p className="text-gray-600 leading-relaxed dark:text-gray-300">We implement industry-standard security measures including encryption, access controls, and regular security audits to protect your personal information.</p>

            <h2 className="text-xl font-bold text-gray-900 dark:text-white">5. Your Rights</h2>
            <p className="text-gray-600 leading-relaxed dark:text-gray-300">You have the right to access, correct, or delete your personal data at any time. Contact our support team to exercise these rights.</p>

            <h2 className="text-xl font-bold text-gray-900 dark:text-white">6. Contact</h2>
            <p className="text-gray-600 leading-relaxed dark:text-gray-300">For privacy-related inquiries, contact us at privacy@civicare.africa</p>
          </div>
        </Container>
      </section>
    </div>
  );
}
