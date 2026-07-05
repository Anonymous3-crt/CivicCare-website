import Container from '../ui/Container';
import SectionTitle from '../ui/SectionTitle';
import Card from '../ui/Card';
import { testimonials } from '../../data/testimonials';

export default function Testimonials() {
  return (
    <section className="py-16 sm:py-24 bg-gray-50/50 dark:bg-gray-900/50">
      <Container>
        <SectionTitle
          title="What People Say"
          subtitle="Hear from the community members and partners who use CivicCare Africa every day."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((item) => (
            <Card key={item.id} className="flex flex-col">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-civic-100 text-sm font-semibold text-civic-700 dark:bg-civic-900/40 dark:text-civic-300">
                  {item.avatar}
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900 dark:text-white">{item.name}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{item.role}</p>
                </div>
              </div>
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                &ldquo;{item.quote}&rdquo;
              </blockquote>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
