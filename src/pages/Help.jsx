import { useState } from 'react';
import { MdHelp, MdSearch, MdExpandMore } from 'react-icons/md';
import Container from '../components/ui/Container';
import SearchBar from '../components/ui/SearchBar';
import Badge from '../components/ui/Badge';
import { faqItems } from '../data/help';

const categories = [...new Set(faqItems.map((f) => f.category))];

export default function Help() {
  const [search, setSearch] = useState('');
  const [activeCat, setActiveCat] = useState('All');
  const [openId, setOpenId] = useState(null);

  const filtered = faqItems.filter((f) => {
    const matchesSearch = f.q.toLowerCase().includes(search.toLowerCase()) || f.a.toLowerCase().includes(search.toLowerCase());
    const matchesCat = activeCat === 'All' || f.category === activeCat;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="min-h-screen pt-20 sm:pt-24">
      <section className="bg-gradient-to-br from-civic-600 to-civic-800 pb-16 pt-12 sm:pb-20 sm:pt-16">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <Badge variant="civic" className="mb-4 bg-white/20 text-white backdrop-blur-sm">
              <MdHelp className="mr-1 h-4 w-4" /> Help Center
            </Badge>
            <h1 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">How can we help you?</h1>
            <p className="mt-3 text-civic-100/80">Search our FAQ or browse by category.</p>
            <div className="mt-8">
              <SearchBar
                value={search}
                onChange={setSearch}
                placeholder="Search for answers..."
                className="mx-auto max-w-lg"
              />
            </div>
          </div>
        </Container>
      </section>

      <section className="-mt-8 sm:-mt-10">
        <Container>
          <div className="flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-gray-100 bg-white p-3 shadow-sm dark:border-gray-800 dark:bg-gray-900">
            <button onClick={() => setActiveCat('All')} className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all ${activeCat === 'All' ? 'bg-civic-600 text-white' : 'text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800'}`}>All</button>
            {categories.map((cat) => (
              <button key={cat} onClick={() => setActiveCat(cat)} className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all ${activeCat === cat ? 'bg-civic-600 text-white' : 'text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800'}`}>{cat}</button>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-10 sm:py-14">
        <Container>
          <div className="mx-auto max-w-3xl space-y-3">
            {filtered.length === 0 ? (
              <div className="py-16 text-center">
                <MdSearch className="mx-auto h-10 w-10 text-gray-300" />
                <p className="mt-3 text-sm font-medium text-gray-500">No results found</p>
              </div>
            ) : (
              filtered.map((item) => (
                <div key={item.id} className="overflow-hidden rounded-2xl border border-gray-100 bg-white transition-all dark:border-gray-800 dark:bg-gray-900">
                  <button
                    onClick={() => setOpenId(openId === item.id ? null : item.id)}
                    className="flex w-full items-center justify-between p-5 text-left sm:p-6"
                    aria-expanded={openId === item.id}
                  >
                    <span className="pr-4 text-sm font-semibold text-gray-900 dark:text-white">{item.q}</span>
                    <MdExpandMore className={`h-5 w-5 shrink-0 text-gray-400 transition-transform ${openId === item.id ? 'rotate-180' : ''}`} />
                  </button>
                  {openId === item.id && (
                    <div className="border-t border-gray-100 px-5 pb-5 sm:px-6 sm:pb-6 dark:border-gray-800">
                      <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-300">{item.a}</p>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </Container>
      </section>
    </div>
  );
}
