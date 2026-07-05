import Hero from '../components/sections/Hero';
import Problem from '../components/sections/Problem';
import Solutions from '../components/sections/Solutions';
import Statistics from '../components/sections/Statistics';
import Testimonials from '../components/sections/Testimonials';
import FAQ from '../components/sections/FAQ';

export default function Home() {
  return (
    <>
      <Hero />
      <Problem />
      <Solutions />
      <Statistics />
      <Testimonials />
      <FAQ />
    </>
  );
}
