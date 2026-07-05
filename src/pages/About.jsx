import { MdVisibility, MdHandshake, MdLightbulb, MdRocketLaunch } from 'react-icons/md';
import Container from '../components/ui/Container';
import SectionTitle from '../components/ui/SectionTitle';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { MdArrowForward } from 'react-icons/md';

const values = [
  {
    icon: MdVisibility,
    title: 'Our Vision',
    description:
      'A digitally inclusive Africa where every community has equitable access to healthcare, safety, and economic opportunity through the power of technology.',
  },
  {
    icon: MdRocketLaunch,
    title: 'Our Mission',
    description:
      'To build and deploy innovative technology solutions that solve real-world challenges, connect people with essential services, and empower communities to thrive.',
  },
  {
    icon: MdHandshake,
    title: 'Community First',
    description:
      'We believe in co-creating solutions with the communities we serve. Every product is designed with local input, cultural sensitivity, and a deep understanding of on-the-ground realities.',
  },
  {
    icon: MdLightbulb,
    title: 'Innovation',
    description:
      'We leverage cutting-edge technology including AI, mobile platforms, and real-time data analytics to deliver solutions that are both impactful and scalable across the continent.',
  },
];

const team = [
  { name: 'Dr. Sarah Okafor', role: 'CEO & Co-Founder', initials: 'SO' },
  { name: 'Kwame Mensah', role: 'CTO & Co-Founder', initials: 'KM' },
  { name: 'Amina Hassan', role: 'Head of Operations', initials: 'AH' },
  { name: 'David Njoroge', role: 'Lead Engineer', initials: 'DN' },
];

export default function About() {
  return (
    <>
      <section className="pt-28 pb-16 sm:pt-36 sm:pb-20">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-civic-200 bg-civic-50 px-4 py-1.5 text-xs font-medium text-civic-700 dark:border-civic-800 dark:bg-civic-900/30 dark:text-civic-300">
              About Us
            </div>
            <h1 className="mt-6 text-4xl sm:text-5xl font-bold tracking-tight text-gray-900 dark:text-white text-balance">
              Building a Better Future for{' '}
              <span className="bg-gradient-to-r from-civic-600 to-blue-500 bg-clip-text text-transparent">
                African Communities
              </span>
            </h1>
            <p className="mt-6 text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
              CivicCare Africa was founded in 2024 with a bold vision: to harness technology for
              solving Africa&apos;s most pressing civic challenges. What started as a small initiative
              has grown into a movement spanning multiple countries and thousands of lives impacted.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-24 bg-gray-50/50 dark:bg-gray-900/50">
        <Container>
          <SectionTitle
            title="Our Values"
            subtitle="These core principles guide every decision we make and every product we build."
          />
          <div className="grid gap-6 sm:grid-cols-2">
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <Card key={value.title}>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-civic-50 text-civic-600 dark:bg-civic-900/40 dark:text-civic-400">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-gray-900 dark:text-white">
                    {value.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                    {value.description}
                  </p>
                </Card>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <SectionTitle
            title="Meet Our Team"
            subtitle="A passionate group of technologists, healthcare professionals, and community organizers dedicated to making a difference."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => (
              <Card key={member.name} className="text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-civic-100 text-lg font-semibold text-civic-700 dark:bg-civic-900/40 dark:text-civic-300">
                  {member.initials}
                </div>
                <h3 className="mt-4 text-base font-semibold text-gray-900 dark:text-white">
                  {member.name}
                </h3>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{member.role}</p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-24 bg-gradient-to-br from-civic-600 to-blue-700 dark:from-civic-800 dark:to-blue-900">
        <Container className="text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white text-balance">
            Ready to Make a Difference?
          </h2>
          <p className="mt-4 text-lg text-white/80 max-w-2xl mx-auto">
            Join us in building a digitally inclusive Africa. Explore our platform and see how you can
            contribute.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              to="/services"
              variant="secondary"
              size="lg"
              className="!bg-white !text-civic-700 !border-white hover:!bg-civic-50"
            >
              Explore Services
              <MdArrowForward className="h-5 w-5" />
            </Button>
            <Button to="/contact" variant="ghost" size="lg" className="!text-white hover:!bg-white/10">
              Contact Us
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
