import Button from '../ui/Button';
import Container from '../ui/Container';
import { MdArrowForward, MdPlayArrow } from 'react-icons/md';

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-20">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 -mr-40 h-96 w-96 rounded-full bg-civic-100/50 blur-3xl dark:bg-civic-900/20" />
        <div className="absolute -bottom-20 -left-40 h-80 w-80 rounded-full bg-blue-100/40 blur-3xl dark:bg-blue-900/10" />
      </div>

      <Container>
        <div className="mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-civic-200 bg-civic-50 px-4 py-1.5 text-xs font-medium text-civic-700 dark:border-civic-800 dark:bg-civic-900/30 dark:text-civic-300">
            <span className="flex h-2 w-2 rounded-full bg-civic-500 animate-pulse" />
            Empowering Communities Across Africa
          </div>

          <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900 dark:text-white text-balance leading-[1.1]">
            Helping Communities Through{' '}
            <span className="bg-gradient-to-r from-civic-600 to-blue-500 bg-clip-text text-transparent">
              Technology
            </span>
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
            CivicCare Africa connects communities with essential healthcare, blood donation networks,
            flood response systems, and employment opportunities — all powered by innovative technology.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button to="/services" variant="primary" size="lg">
              Explore Platform
              <MdArrowForward className="h-5 w-5" />
            </Button>
            <Button to="/about" variant="secondary" size="lg">
              <MdPlayArrow className="h-5 w-5" />
              Learn More
            </Button>
          </div>
        </div>

        <div className="mt-16 sm:mt-20">
          <div className="relative mx-auto max-w-5xl rounded-2xl border border-gray-200 bg-gray-50 p-2 dark:border-gray-800 dark:bg-gray-900">
            <div className="aspect-video rounded-xl bg-gradient-to-br from-civic-100 via-blue-50 to-white dark:from-civic-950 dark:via-gray-900 dark:to-gray-950 flex items-center justify-center">
              <div className="text-center">
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-white/80 shadow-lg backdrop-blur dark:bg-gray-800/80">
                  <svg
                    className="h-10 w-10 text-civic-600 dark:text-civic-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3.75 6h16.5M3.75 12h16.5m-16.5 6h16.5"
                    />
                  </svg>
                </div>
                <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">
                  Interactive Platform Preview
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
