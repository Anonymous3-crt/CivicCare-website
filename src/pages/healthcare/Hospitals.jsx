import { useState } from 'react';
import Container from '../../components/ui/Container';
import SearchBar from '../../components/ui/SearchBar';
import FilterBar from '../../components/ui/FilterBar';
import HospitalCard from '../../components/healthcare/HospitalCard';
import { hospitals } from '../../data/healthcare';

const sortOptions = [
  { value: 'all', label: 'All' },
  { value: 'rating', label: 'Top Rated' },
  { value: 'beds', label: 'Most Beds' },
  { value: 'name', label: 'Name' },
];

export default function Hospitals() {
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('all');

  const filtered = [...hospitals]
    .filter(
      (h) =>
        h.name.toLowerCase().includes(search.toLowerCase()) ||
        h.address.toLowerCase().includes(search.toLowerCase()) ||
        h.departments.some((d) => d.toLowerCase().includes(search.toLowerCase()))
    )
    .sort((a, b) => {
      if (sort === 'rating') return b.rating - a.rating;
      if (sort === 'beds') return b.availableBeds - a.availableBeds;
      if (sort === 'name') return a.name.localeCompare(b.name);
      return 0;
    });

  return (
    <div className="min-h-screen pt-20 sm:pt-24">
      <section className="border-b border-gray-100 bg-white pb-8 pt-8 dark:border-gray-800 dark:bg-gray-900">
        <Container>
          <div className="mb-2">
            <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
              Hospitals
            </h1>
            <p className="mt-2 text-gray-500 dark:text-gray-400">
              {filtered.length} hospitals found in our network
            </p>
          </div>
          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
            <SearchBar
              value={search}
              onChange={setSearch}
              placeholder="Search hospitals, departments..."
              className="flex-1"
            />
            <FilterBar
              options={sortOptions}
              selected={sort}
              onChange={setSort}
            />
          </div>
        </Container>
      </section>

      <section className="py-10 sm:py-14">
        <Container>
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <p className="text-lg font-medium text-gray-500 dark:text-gray-400">No hospitals found</p>
              <p className="mt-1 text-sm text-gray-400 dark:text-gray-500">Try adjusting your search</p>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((hospital) => (
                <HospitalCard key={hospital.id} hospital={hospital} />
              ))}
            </div>
          )}
        </Container>
      </section>
    </div>
  );
}
