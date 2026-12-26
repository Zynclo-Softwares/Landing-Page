import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import ThemeToggle from "../theme/ThemeToggle";

/** Header, column and footer shared by the Daily Video Uploader pages. */
export default function PageShell({ backTo, backLabel, title, children }) {
  return (
    <div className="min-h-screen bg-[#fafafa] dark:bg-slate-950">
      <header className="sticky top-0 z-10 border-b border-slate-100 bg-white/80 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/80">
        <div className="mx-auto flex h-14 max-w-3xl items-center gap-3 px-6">
          <Link to={backTo} className="-mx-2 inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded px-2 text-sm text-slate-600 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-white">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            {backLabel}
          </Link>
          <span className="text-slate-200 dark:text-slate-700" aria-hidden="true">|</span>
          <span className="truncate text-sm font-medium text-slate-700 dark:text-slate-300">{title}</span>
          <ThemeToggle className="ml-auto" />
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-6 py-12 sm:py-16">
        {children}
        <p className="mt-10 text-center text-sm text-slate-600 dark:text-slate-400">© 2026 Zynclo. All rights reserved.</p>
      </main>
    </div>
  );
}

export function Section({ title, children }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-900 sm:p-8">
      <h2 className="mb-3 text-lg font-semibold text-slate-900 dark:text-slate-50">{title}</h2>
      <div className="space-y-3 leading-relaxed text-slate-600 dark:text-slate-300">{children}</div>
    </section>
  );
}
