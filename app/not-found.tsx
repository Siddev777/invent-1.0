import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center space-y-6 px-4 text-center">
      <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-brand/10 text-brand">404</div>
      <h1 className="text-3xl font-semibold text-neutral-900 dark:text-white">Page not found</h1>
      <p className="max-w-xl text-neutral-600 dark:text-neutral-300">
        The page you are looking for has moved or no longer exists. Explore our solutions or return home.
      </p>
      <Link href="/" className="rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white shadow-soft">
        Go to homepage
      </Link>
    </div>
  );
}
