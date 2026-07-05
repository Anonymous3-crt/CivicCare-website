import { useState } from 'react';
import { MdBusiness, MdSearch } from 'react-icons/md';
import Container from '../../components/ui/Container';
import SearchBar from '../../components/ui/SearchBar';
import FilterBar from '../../components/ui/FilterBar';
import EmployerCard from '../../components/employment/EmployerCard';
import { employers, industries } from '../../data/employment';

const industryOptions = [{ value: 'all', label: 'All Industries' }, ...industries.map((i) => ({ value: i, label: i }))];

export default function Employers() {
  const [search, setSearch] = useState('');
  const [filterIndustry, setFilterIndustry] = useState('all');

  const filtered = employers.filter((e) => {
    const matchesSearch = e.name.toLowerCase().includes(search.toLowerCase()) ||
      e.description.toLowerCase().includes(search.toLowerCase()) ||
      e.location.toLowerCase().includes(search.toLowerCase());
    const matchesIndustry = filterIndustry === 'all' || e.industry === filterIndustry;
    return matchesSearch && matchesIndustry;
  });

  return (
    <div className="min-h-screen pt-20 sm:pt-24">
      <section className="border-b border-gray-100 bg-white pb-8 pt-8 dark:border-gray-800 dark:bg-gray-900">
        <Container>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-100 dark:bg-violet-900/40">
              <MdBusiness className="h-5 w-5 text-violet-600 dark:text-violet-400" />
            </div>
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
                Employers
              </h1>
              <p className="mt-1 text-gray-500 dark:text-gray-400">
                {filtered.length} verified compan{filtered.length !== 1 ? 'ies' : 'y'} hiring now
              </p>
            </div>
          </div>
          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
            <SearchBar
              value={search}
              onChange={setSearch}
              placeholder="Search companies by name, industry, or location..."
              className="flex-1"
            />
            <FilterBar options={industryOptions} selected={filterIndustry} onChange={setFilterIndustry} />
          </div>
        </Container>
      </section>

      <section className="py-10 sm:py-14">
        <Container>
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <MdSearch className="h-12 w-12 text-gray-300" />
              <p className="mt-4 text-lg font-medium text-gray-500">No employers found</p>
              <p className="mt-1 text-sm text-gray-400">Try adjusting your search or filters</p>
            </div>
          ) : (
            <div className="grid gap-6">
              {filtered.map((employer) => (
                <EmployerCard key={employer.id} employer={employer} />
              ))}
            </div>
          )}
        </Container>
      </section>
    </div>
  );
}
