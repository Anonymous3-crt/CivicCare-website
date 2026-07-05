import { useNavigate } from 'react-router-dom';
import { MdLocalHospital, MdAirportShuttle, MdPhone, MdArrowForward } from 'react-icons/md';
import Container from '../../components/ui/Container';
import SectionTitle from '../../components/ui/SectionTitle';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import StatisticsCard from '../../components/ui/StatisticsCard';
import DoctorCard from '../../components/healthcare/DoctorCard';
import { healthcareStats, hospitals, doctors, ambulances, emergencyContacts } from '../../data/healthcare';

export default function HealthcareDashboard() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen pt-20 sm:pt-24">
      <section className="relative overflow-hidden bg-gradient-to-br from-civic-600 via-civic-700 to-civic-900 pb-20 pt-12 sm:pb-28 sm:pt-16">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.1),transparent_50%)]" />
        <Container className="relative">
          <div className="max-w-2xl">
            <Badge variant="civic" className="mb-4 bg-white/20 text-white backdrop-blur-sm">Healthcare Dashboard</Badge>
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Your Health,{' '}
              <span className="text-civic-200">Our Priority</span>
            </h1>
            <p className="mt-4 max-w-xl text-lg text-civic-100/80">
              Find hospitals, book appointments, check bed availability, and access emergency services across Nigeria.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button variant="primary" size="lg" className="bg-white text-civic-700 hover:bg-civic-50" onClick={() => navigate('/hospitals')}>
                <MdLocalHospital className="h-5 w-5" /> Find Hospitals
              </Button>
              <Button variant="secondary" size="lg" className="border-white/30 text-white hover:bg-white/10" onClick={() => navigate('/blood')}>
                Donate Blood
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <section className="-mt-12 sm:-mt-16">
        <Container>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {healthcareStats.map((stat) => (
              <StatisticsCard key={stat.id} {...stat} />
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <div className="flex items-end justify-between">
            <SectionTitle
              title="Nearby Hospitals"
              subtitle="Top-rated healthcare facilities near you"
              align="left"
              className="mb-0! ml-0!"
            />
            <Button variant="ghost" size="sm" onClick={() => navigate('/hospitals')} className="hidden sm:flex">
              View All <MdArrowForward className="h-4 w-4" />
            </Button>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {hospitals.slice(0, 3).map((hospital) => (
              <div
                key={hospital.id}
                onClick={() => navigate(`/hospital/${hospital.id}`)}
                className="group cursor-pointer overflow-hidden rounded-2xl border border-gray-100 bg-white transition-all duration-300 hover:shadow-xl hover:-translate-y-1 dark:border-gray-800 dark:bg-gray-900"
              >
                <div className="relative h-48 overflow-hidden">
                  <img src={hospital.image} alt={hospital.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  <div className="absolute bottom-3 left-3 flex gap-2">
                    <Badge variant={hospital.availableBeds > 20 ? 'success' : 'warning'}>
                      {hospital.availableBeds} beds
                    </Badge>
                    <Badge variant="danger">{hospital.emergencyStatus}</Badge>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-gray-900 dark:text-white">{hospital.name}</h3>
                  <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{hospital.address}</p>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-sm text-gray-400">{hospital.phone}</span>
                    <span className="flex items-center gap-1 text-sm font-medium text-amber-500">
                      ★ {hospital.rating}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <Button variant="ghost" size="sm" onClick={() => navigate('/hospitals')} className="mt-6 flex sm:hidden">
            View All Hospitals <MdArrowForward className="h-4 w-4" />
          </Button>
        </Container>
      </section>

      <section className="bg-gray-50 py-16 dark:bg-gray-900/50 sm:py-20">
        <Container>
          <SectionTitle
            title="Available Doctors"
            subtitle="Book appointments with top specialists"
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {doctors.slice(0, 6).map((doctor) => (
              <DoctorCard key={doctor.id} doctor={doctor} />
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="rounded-2xl border border-gray-100 bg-white p-6 dark:border-gray-800 dark:bg-gray-900 sm:p-8">
              <h3 className="mb-6 flex items-center gap-2 text-lg font-bold text-gray-900 dark:text-white">
                <MdAirportShuttle className="h-5 w-5 text-civic-600" />
                Available Ambulances
              </h3>
              <div className="space-y-4">
                {ambulances.map((amb) => (
                  <div key={amb.id} className="flex items-center justify-between rounded-xl border border-gray-100 p-4 dark:border-gray-800">
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">{amb.location}</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">{amb.hospital}</p>
                    </div>
                    <div className="text-right">
                      <Badge
                        variant={amb.status === 'Available' ? 'success' : amb.status === 'En Route' ? 'warning' : 'danger'}
                      >
                        {amb.status}
                      </Badge>
                      <p className="mt-1 text-xs text-gray-400">{amb.phone}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-gray-100 bg-white p-6 dark:border-gray-800 dark:bg-gray-900 sm:p-8">
              <h3 className="mb-6 flex items-center gap-2 text-lg font-bold text-gray-900 dark:text-white">
                <MdPhone className="h-5 w-5 text-red-500" />
                Emergency Contacts
              </h3>
              <div className="space-y-3">
                {emergencyContacts.map((contact) => (
                  <a
                    key={contact.id}
                    href={`tel:${contact.phone}`}
                    className="flex items-center justify-between rounded-xl border border-gray-100 p-4 transition-colors hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-800/50"
                  >
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">{contact.name}</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">{contact.type}</p>
                    </div>
                    <span className="text-lg font-bold text-civic-600 dark:text-civic-400">{contact.phone}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
