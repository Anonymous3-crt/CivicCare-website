import { useState } from 'react';
import { MdWaterDrop } from 'react-icons/md';
import Container from '../../components/ui/Container';
import SearchBar from '../../components/ui/SearchBar';
import FilterBar from '../../components/ui/FilterBar';
import EmergencyModal from '../../components/ui/EmergencyModal';
import BloodCard from '../../components/blood/BloodCard';
import DonorProfile from '../../components/blood/DonorProfile';
import { donors, bloodGroups } from '../../data/bloodDonation';
import { hospitals } from '../../data/healthcare';

const BLOOD_GROUP_OPTIONS = [{ value: 'all', label: 'All Types' }, ...bloodGroups.map((g) => ({ value: g, label: g }))];
const AVAILABILITY_OPTIONS = [
  { value: 'all', label: 'All' },
  { value: 'Available', label: 'Available' },
  { value: 'Unavailable', label: 'Unavailable' },
];

export default function Donors() {
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterAvailability, setFilterAvailability] = useState('all');
  const [emergencyOpen, setEmergencyOpen] = useState(false);
  const [selectedDonor, setSelectedDonor] = useState(null);

  const filtered = donors.filter((d) => {
    const matchesSearch = d.name.toLowerCase().includes(search.toLowerCase()) || d.location.toLowerCase().includes(search.toLowerCase());
    const matchesType = filterType === 'all' || d.bloodGroup === filterType;
    const matchesAvail = filterAvailability === 'all' || d.availability === filterAvailability;
    return matchesSearch && matchesType && matchesAvail;
  });

  return (
    <div className="min-h-screen pt-20 sm:pt-24">
      <section className="border-b border-gray-100 bg-white pb-8 pt-8 dark:border-gray-800 dark:bg-gray-900">
        <Container>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-100 dark:bg-red-900/40">
              <MdWaterDrop className="h-5 w-5 text-red-600 dark:text-red-400" />
            </div>
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
                Blood Donors
              </h1>
              <p className="mt-1 text-gray-500 dark:text-gray-400">
                {filtered.length} registered donors ready to help
              </p>
            </div>
          </div>
          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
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
              className="flex-shrink-0"
            />
            <FilterBar
              options={AVAILABILITY_OPTIONS}
              selected={filterAvailability}
              onChange={setFilterAvailability}
              className="flex-shrink-0"
            />
          </div>
        </Container>
      </section>

      <section className="py-10 sm:py-14">
        <Container>
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <MdWaterDrop className="h-12 w-12 text-gray-300" />
              <p className="mt-4 text-lg font-medium text-gray-500">No donors found</p>
              <p className="mt-1 text-sm text-gray-400">Try adjusting your search or filters</p>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filtered.map((donor) => (
                <BloodCard
                  key={donor.id}
                  donor={donor}
                  onRequest={() => setEmergencyOpen(true)}
                  onViewProfile={setSelectedDonor}
                />
              ))}
            </div>
          )}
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
