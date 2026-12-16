import Link from "next/link";

type AuthShellProps = {
  eyebrow: string;
  title: string;
  description: string;
  children: React.ReactNode;
  footer: React.ReactNode;
};

export function AuthShell({
  eyebrow,
  title,
  description,
  children,
  footer,
}: AuthShellProps) {
  return (
    <div className="auth-grid relative flex min-h-screen items-center justify-center px-4 py-10 sm:px-6">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,_rgba(201,106,43,0.22),_transparent_68%)] blur-2xl" />
        <div className="absolute bottom-0 right-0 h-64 w-64 rounded-full bg-[radial-gradient(circle,_rgba(201,106,43,0.12),_transparent_70%)] blur-2xl" />
      </div>

      <div className="relative z-10 w-full max-w-md">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-3 text-sm font-medium tracking-wide text-[var(--muted)] transition-colors hover:text-[var(--foreground)]"
        >
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--accent)] shadow-sm">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M7.5 10.5V8.25a4.5 4.5 0 1 1 9 0v2.25m-10.5 0h12a1.5 1.5 0 0 1 1.5 1.5v6.75a1.5 1.5 0 0 1-1.5 1.5h-12a1.5 1.5 0 0 1-1.5-1.5V12a1.5 1.5 0 0 1 1.5-1.5Z"
              />
            </svg>
          </span>
          <span>auth.app</span>
        </Link>

        <div className="rounded-3xl border border-[var(--border)] bg-[color-mix(in_srgb,var(--surface)_92%,transparent)] p-7 shadow-[0_20px_60px_-20px_rgba(28,26,23,0.25)] backdrop-blur sm:p-8">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">
            {eyebrow}
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-[var(--foreground)] sm:text-[2rem]">
            {title}
          </h1>
          <p className="mt-3 text-sm leading-6 text-[var(--muted)]">{description}</p>

          <div className="mt-8">{children}</div>

          <div className="mt-6 border-t border-[var(--border)] pt-6 text-sm text-[var(--muted)]">
            {footer}
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-[var(--muted)]">
          Built with Next.js, MongoDB, and a bit of care.
        </p>
      </div>
    </div>
  );
}
