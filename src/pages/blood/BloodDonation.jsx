import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MdWaterDrop, MdSearch, MdArrowForward, MdEmergency } from 'react-icons/md';
import Container from '../../components/ui/Container';
import SectionTitle from '../../components/ui/SectionTitle';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import SearchBar from '../../components/ui/SearchBar';
import FilterBar from '../../components/ui/FilterBar';
import EmergencyBanner from '../../components/ui/EmergencyBanner';
import EmergencyModal from '../../components/ui/EmergencyModal';
import BloodCard from '../../components/blood/BloodCard';
import DonorProfile from '../../components/blood/DonorProfile';
import { hospitals } from '../../data/healthcare';
import { donors, bloodGroups, hospitalRequests, emergencyRequests } from '../../data/bloodDonation';

const BLOOD_GROUP_OPTIONS = [{ value: 'all', label: 'All Types' }, ...bloodGroups.map((g) => ({ value: g, label: g }))];
const URGENCY_COLOR = { Critical: 'danger', Urgent: 'warning', Normal: 'default' };

export default function BloodDonation() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [emergencyOpen, setEmergencyOpen] = useState(false);
  const [selectedDonor, setSelectedDonor] = useState(null);

  const filteredDonors = donors.filter((d) => {
    const matchesSearch = d.name.toLowerCase().includes(search.toLowerCase()) || d.location.toLowerCase().includes(search.toLowerCase());
    const matchesType = filterType === 'all' || d.bloodGroup === filterType;
    return matchesSearch && matchesType;
  });

  return (
    <div className="min-h-screen pt-20 sm:pt-24">
      <section className="relative overflow-hidden bg-gradient-to-br from-red-600 via-red-700 to-rose-900 pb-20 pt-12 sm:pb-28 sm:pt-16">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(255,255,255,0.1),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(255,255,255,0.05),transparent_50%)]" />
        <Container className="relative">
          <div className="mx-auto max-w-3xl text-center">
            <Badge className="mb-4 inline-flex bg-white/20 text-white backdrop-blur-sm">
              <MdWaterDrop className="mr-1 h-4 w-4" /> Blood Donation Network
            </Badge>
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Every Drop{' '}
              <span className="text-red-200">Counts</span>
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-lg text-red-100/80">
              Join our blood donation network. Connect donors with those in need and save lives across Nigeria.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button variant="primary" size="lg" className="bg-white text-red-700 hover:bg-red-50" onClick={() => setEmergencyOpen(true)}>
                <MdEmergency className="h-5 w-5" /> Emergency Request
              </Button>
              <Button variant="secondary" size="lg" className="border-white/30 text-white hover:bg-white/10" onClick={() => navigate('/donors')}>
                Find Donors
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <section className="-mt-12 sm:-mt-16">
        <Container>
          <EmergencyBanner
            message="Emergency: 4 patients urgently need blood donations. Your donation can save a life today!"
            actionLabel="View Requests"
            onAction={() => setEmergencyOpen(true)}
          />
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <SectionTitle
            title="Available Donors"
            subtitle="Find blood donors near you"
          />
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <SearchBar
              value={search}
              onChange={setSearch}
              placeholder="Search donors by name or location..."
              className="flex-1"
            />
            <FilterBar
              options={BLOOD_GROUP_OPTIONS}
              selected={filterType}
              onChange={setFilterType}
            />
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredDonors.map((donor) => (
              <BloodCard
                key={donor.id}
                donor={donor}
                onRequest={() => setEmergencyOpen(true)}
                onViewProfile={setSelectedDonor}
              />
            ))}
          </div>
          {filteredDonors.length === 0 && (
            <div className="py-20 text-center">
              <MdSearch className="mx-auto h-12 w-12 text-gray-300" />
              <p className="mt-4 text-lg font-medium text-gray-500">No donors found</p>
              <p className="mt-1 text-sm text-gray-400">Try adjusting your search or filters</p>
            </div>
          )}
          <div className="mt-10 text-center">
            <Button variant="secondary" size="lg" onClick={() => navigate('/donors')}>
              View All Donors <MdArrowForward className="h-5 w-5" />
            </Button>
          </div>
        </Container>
      </section>

      <section className="bg-gray-50 py-16 dark:bg-gray-900/50 sm:py-20">
        <Container>
          <SectionTitle
            title="Hospital Blood Requests"
            subtitle="Hospitals currently requesting blood donations"
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {hospitalRequests.map((req) => (
              <div key={req.id} className="rounded-2xl border border-gray-100 bg-white p-5 transition-all hover:shadow-md dark:border-gray-800 dark:bg-gray-900 sm:p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-bold text-gray-900 dark:text-white">{req.hospital}</h3>
                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{req.location}</p>
                  </div>
                  <Badge variant={URGENCY_COLOR[req.urgency]}>{req.urgency}</Badge>
                </div>
                <div className="mt-4 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-100 dark:bg-red-900/40">
                    <MdWaterDrop className="h-5 w-5 text-red-600 dark:text-red-400" />
                  </div>
                  <div>
                    <p className="text-lg font-bold text-gray-900 dark:text-white">{req.bloodType}</p>
                    <p className="text-sm text-gray-500">{req.units} units needed</p>
                  </div>
                </div>
                <Button variant="primary" size="sm" className="mt-4 w-full" onClick={() => setEmergencyOpen(true)}>
                  Donate Now
                </Button>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <SectionTitle
            title="Emergency Requests"
            subtitle="Patients urgently needing blood"
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {emergencyRequests.map((req) => (
              <div key={req.id} className="relative overflow-hidden rounded-2xl border border-red-100 bg-white p-5 shadow-sm sm:p-6 dark:border-red-900/30 dark:bg-gray-900">
                <div className="absolute right-0 top-0 h-24 w-24 translate-x-6 -translate-y-6">
                  <div className="h-full w-full rounded-full bg-red-100/50 dark:bg-red-900/20" />
                </div>
                <div className="relative">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-bold text-gray-900 dark:text-white">{req.patientName}</h3>
                      <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{req.hospital} • {req.location}</p>
                    </div>
                    <Badge variant={URGENCY_COLOR[req.urgency]}>{req.urgency}</Badge>
                  </div>
                  <div className="mt-4 flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-100 dark:bg-red-900/40">
                      <MdWaterDrop className="h-6 w-6 text-red-600 dark:text-red-400" />
                    </div>
                    <div>
                      <p className="text-xl font-bold text-red-600 dark:text-red-400">{req.bloodType}</p>
                      <p className="text-xs text-gray-400">Needed urgently</p>
                    </div>
                  </div>
                  {req.notes && (
                    <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">{req.notes}</p>
                  )}
                  <Button variant="primary" size="sm" className="mt-4" onClick={() => setEmergencyOpen(true)}>
                    <MdEmergency className="h-4 w-4" /> I Can Help
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <EmergencyModal
        isOpen={emergencyOpen}
        onClose={() => setEmergencyOpen(false)}
        hospitals={hospitals}
      />

      {selectedDonor && (
        <DonorProfile donor={selectedDonor} onClose={() => setSelectedDonor(null)} />
      )}
    </div>
  );
}
