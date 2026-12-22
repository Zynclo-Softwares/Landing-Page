import { Link, useLocation } from 'react-router-dom';
import Logo from '@/components/landing/Logo';

export default function PageNotFound() {
  const { pathname } = useLocation();

  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 py-16 text-center">
      <Link to="/" className="rounded-lg"><Logo /></Link>
      <h1 className="section-title mt-10">Page not found</h1>
      <p className="mt-4 max-w-md text-lg leading-relaxed text-slate-600 dark:text-slate-400">
        There&apos;s nothing at <span className="break-all font-medium text-slate-900 dark:text-slate-100">{pathname}</span>. The link may be old or mistyped.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link to="/" className="button button-primary">Go to the homepage</Link>
        <Link to="/#support" className="button button-secondary">Contact support</Link>
      </div>
    </main>
  );
}
