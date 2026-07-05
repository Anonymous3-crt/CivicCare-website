import Container from '../ui/Container';
import SectionTitle from '../ui/SectionTitle';
import Badge from '../ui/Badge';
import { solutions } from '../../data/solutions';

export default function Solutions() {
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <SectionTitle
          title="Our Solutions"
          subtitle="Purpose-built technology platforms designed to create lasting impact across African communities."
        />

        <div className="grid gap-8 lg:grid-cols-2">
          {solutions.map((solution) => {
            const Icon = solution.icon;
            return (
              <div
                key={solution.id}
                className="group relative overflow-hidden rounded-2xl border border-gray-100 bg-white p-6 sm:p-8 transition-all duration-300 hover:shadow-xl hover:shadow-gray-200/50 hover:-translate-y-1 dark:border-gray-800 dark:bg-gray-900 dark:hover:shadow-gray-900/50"
              >
                <div
                  className={`absolute top-0 right-0 h-32 w-32 -translate-y-8 translate-x-8 rounded-full bg-gradient-to-br ${solution.color} opacity-10 blur-2xl transition-opacity duration-300 group-hover:opacity-20`}
                />

                <div className="relative">
                  <div className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${solution.color} text-white shadow-lg`}>
                    <Icon className="h-7 w-7" />
                  </div>

                  <h3 className="mt-6 text-xl font-semibold text-gray-900 dark:text-white">
                    {solution.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                    {solution.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {solution.features.map((feature) => (
                      <Badge key={feature} variant="civic">
                        {feature}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
