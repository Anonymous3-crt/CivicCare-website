import { MdHome, MdSearchOff } from 'react-icons/md';
import Container from '../components/ui/Container';
import Button from '../components/ui/Button';

export default function NotFound() {
  return (
    <section className="flex min-h-screen items-center justify-center">
      <Container className="text-center">
        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-3xl bg-civic-50 dark:bg-civic-900/40">
          <MdSearchOff className="h-12 w-12 text-civic-600 dark:text-civic-400" />
        </div>
        <h1 className="mt-8 text-7xl sm:text-8xl font-bold tracking-tight text-gray-900 dark:text-white">
          404
        </h1>
        <p className="mt-4 text-xl text-gray-600 dark:text-gray-400 text-balance">
          Oops! The page you are looking for does not exist or has been moved.
        </p>
        <p className="mt-2 text-sm text-gray-500 dark:text-gray-500">
          It might have been removed, renamed, or is temporarily unavailable.
        </p>
        <div className="mt-8">
          <Button to="/" variant="primary" size="lg">
            <MdHome className="h-5 w-5" />
            Back to Home
          </Button>
        </div>
      </Container>
    </section>
  );
}
