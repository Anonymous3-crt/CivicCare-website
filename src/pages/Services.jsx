import Container from '../components/ui/Container';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import { MdArrowForward, MdLocalHospital, MdBloodtype, MdWaterDrop, MdWork } from 'react-icons/md';

const services = [
  {
    id: 1,
    icon: MdLocalHospital,
    title: 'Healthcare Platform',
    description:
      'Our comprehensive healthcare platform connects patients with doctors through secure video consultations. Access medical advice, locate nearby clinics and pharmacies, and manage your health records — all from your smartphone.',
    features: ['Telemedicine', 'Clinic Locator', 'Health Records', 'Pharmacy Finder'],
    color: 'from-civic-500 to-blue-600',
    gradient: 'from-civic-50 to-blue-50 dark:from-civic-950 dark:to-blue-950',
  },
  {
    id: 2,
    icon: MdBloodtype,
    title: 'Blood Donation Network',
    description:
      'An intelligent platform that connects voluntary blood donors with hospitals and patients in need. Real-time inventory tracking, donation scheduling, and community drive coordination save lives every day.',
    features: ['Donor Matching', 'Inventory Tracking', 'Drive Coordination', 'Emergency Alerts'],
    color: 'from-red-500 to-rose-600',
    gradient: 'from-red-50 to-rose-50 dark:from-red-950 dark:to-rose-950',
  },
  {
    id: 3,
    icon: MdWaterDrop,
    title: 'Flood Watch & Response',
    description:
      'A community-powered flood monitoring system that provides real-time alerts, risk zone mapping, and emergency coordination tools. Citizens can report flooding and receive timely evacuation information.',
    features: ['Real-time Alerts', 'Risk Mapping', 'Community Reports', 'Relief Coordination'],
    color: 'from-cyan-500 to-teal-600',
    gradient: 'from-cyan-50 to-teal-50 dark:from-cyan-950 dark:to-teal-950',
  },
  {
    id: 4,
    icon: MdWork,
    title: 'Employment Hub',
    description:
      'A complete career platform featuring job listings across multiple sectors, skills development programs, mentorship connections, and micro-loan access for aspiring entrepreneurs across Africa.',
    features: ['Job Listings', 'Skills Training', 'Mentorship', 'Micro-loans'],
    color: 'from-emerald-500 to-green-600',
    gradient: 'from-emerald-50 to-green-50 dark:from-emerald-950 dark:to-green-950',
  },
];

export default function Services() {
  return (
    <>
      <section className="pt-28 pb-16 sm:pt-36 sm:pb-20">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-civic-200 bg-civic-50 px-4 py-1.5 text-xs font-medium text-civic-700 dark:border-civic-800 dark:bg-civic-900/30 dark:text-civic-300">
              Our Services
            </div>
            <h1 className="mt-6 text-4xl sm:text-5xl font-bold tracking-tight text-gray-900 dark:text-white text-balance">
              Technology Solutions for{' '}
              <span className="bg-gradient-to-r from-civic-600 to-blue-500 bg-clip-text text-transparent">
                Real Impact
              </span>
            </h1>
            <p className="mt-6 text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
              Each platform is purpose-built to address specific challenges, designed with local
              communities, and deployed at scale across Africa.
            </p>
          </div>
        </Container>
      </section>

      <section className="pb-16 sm:pb-24">
        <Container>
          <div className="space-y-12">
            {services.map((service, index) => {
              const Icon = service.icon;
              const isEven = index % 2 === 0;

              return (
                <div
                  key={service.id}
                  className={`flex flex-col lg:flex-row items-center gap-8 lg:gap-16 ${
                    isEven ? '' : 'lg:flex-row-reverse'
                  }`}
                >
                  <div className={`w-full lg:w-1/2 rounded-2xl bg-gradient-to-br ${service.gradient} p-8 sm:p-12 border border-gray-100 dark:border-gray-800`}>
                    <div className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${service.color} text-white shadow-lg`}>
                      <Icon className="h-8 w-8" />
                    </div>
                    <h3 className="mt-6 text-2xl font-bold text-gray-900 dark:text-white">
                      {service.title}
                    </h3>
                    <p className="mt-4 text-base leading-relaxed text-gray-600 dark:text-gray-400">
                      {service.description}
                    </p>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {service.features.map((feature) => (
                        <Badge key={feature} variant="civic">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                    <Button variant="primary" size="sm" className="mt-6">
                      Learn More
                      <MdArrowForward className="h-4 w-4" />
                    </Button>
                  </div>

                  <div className={`w-full lg:w-1/2 rounded-2xl bg-gradient-to-br ${service.gradient} aspect-video flex items-center justify-center border border-gray-100 dark:border-gray-800`}>
                    <Icon className="h-24 w-24 text-gray-300 dark:text-gray-700" />
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-24 bg-gray-50/50 dark:bg-gray-900/50">
        <Container className="text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white text-balance">
            Not Sure Which Service You Need?
          </h2>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 max-w-xl mx-auto">
            Contact our team and we will help you find the right solution for your community.
          </p>
          <div className="mt-8">
            <Button to="/contact" variant="primary" size="lg">
              Get in Touch
              <MdArrowForward className="h-5 w-5" />
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
