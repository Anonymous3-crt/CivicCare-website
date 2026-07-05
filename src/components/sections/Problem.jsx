import { MdArrowForward } from 'react-icons/md';
import Container from '../ui/Container';
import SectionTitle from '../ui/SectionTitle';
import Card from '../ui/Card';
import { problems } from '../../data/problems';
import Button from '../ui/Button';

export default function Problem() {
  return (
    <section className="py-16 sm:py-24 bg-gray-50/50 dark:bg-gray-900/50">
      <Container>
        <SectionTitle
          title="The Challenges We Address"
          subtitle="Across Africa, millions face systemic barriers to essential services. CivicCare Africa tackles four critical areas head-on."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {problems.map((problem) => {
            const Icon = problem.icon;
            return (
              <Card key={problem.id} className="flex flex-col">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-civic-50 text-civic-600 dark:bg-civic-900/40 dark:text-civic-400">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-gray-900 dark:text-white">
                  {problem.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                  {problem.description}
                </p>
                <Button variant="ghost" size="sm" className="mt-4 self-start !px-0">
                  Read More
                  <MdArrowForward className="h-4 w-4" />
                </Button>
              </Card>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
