import Link from "next/link";

const features = [
  {
    title: "Email & password auth",
    description:
      "Sign up, sign in, and sign out with a straightforward credential flow backed by JWT cookies.",
  },
  {
    title: "Email verification",
    description:
      "New accounts receive a verification link so you can confirm ownership of an email address.",
  },
  {
    title: "Password recovery",
    description:
      "Forgot your password? Request a reset link and set a new password securely.",
  },
  {
    title: "Protected profile",
    description:
      "Authenticated users get a profile area that reads account data from a protected API route.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[var(--background)]">
      <header className="border-b border-[var(--border)]/70 bg-[color-mix(in_srgb,var(--background)_82%,transparent)] backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <Link href="/" className="flex items-center gap-3">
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
            <span className="text-sm font-semibold tracking-wide text-[var(--foreground)]">
              auth.app
            </span>
          </Link>

          <nav className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/login"
              className="rounded-xl px-4 py-2 text-sm font-medium text-[var(--muted)] transition hover:bg-[var(--surface-2)] hover:text-[var(--foreground)]"
            >
              Sign in
            </Link>
            <Link
              href="/signup"
              className="rounded-xl bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[var(--accent-hover)]"
            >
              Create account
            </Link>
          </nav>
        </div>
      </header>

      <main>
        <section className="auth-grid relative overflow-hidden border-b border-[var(--border)]/70">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute left-[-6rem] top-16 h-72 w-72 rounded-full bg-[radial-gradient(circle,_rgba(201,106,43,0.18),_transparent_68%)] blur-2xl" />
            <div className="absolute right-[-4rem] top-32 h-80 w-80 rounded-full bg-[radial-gradient(circle,_rgba(201,106,43,0.12),_transparent_70%)] blur-2xl" />
          </div>

          <div className="relative mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-16">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)]/80 px-3 py-1 text-xs font-medium text-[var(--muted)] shadow-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                Secure authentication, made simple
              </p>
              <h1 className="mt-6 max-w-3xl text-4xl font-semibold tracking-tight text-[var(--foreground)] sm:text-5xl lg:text-6xl">
                The small auth flow
                <span className="text-[var(--accent)]"> your app deserves.</span>
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-7 text-[var(--muted)] sm:text-lg">
                A clean Next.js authentication starter with sign-up, email
                verification, password reset, and a protected profile — all
                wired to real API routes.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/signup"
                  className="inline-flex items-center justify-center rounded-xl bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[var(--accent-hover)]"
                >
                  Get started
                </Link>
                <Link
                  href="/login"
                  className="inline-flex items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] px-6 py-3 text-sm font-semibold text-[var(--foreground)] transition hover:bg-[var(--surface-2)]"
                >
                  I already have an account
                </Link>
              </div>

              <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-[var(--muted)]">
                <span className="inline-flex items-center gap-2">
                  <span className="text-[var(--success)]">●</span> JWT sessions
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="text-[var(--success)]">●</span> MongoDB storage
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="text-[var(--success)]">●</span> Email verification
                </span>
              </div>
            </div>

            <div className="rounded-3xl border border-[var(--border)] bg-[color-mix(in_srgb,var(--surface)_92%,transparent)] p-6 shadow-[0_24px_70px_-30px_rgba(28,26,23,0.35)] backdrop-blur sm:p-8">
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-5">
                <div>
                  <p className="text-sm font-semibold text-[var(--foreground)]">
                    Account overview
                  </p>
                  <p className="mt-1 text-sm text-[var(--muted)]">
                    What this app handles for you
                  </p>
                </div>
                <span className="rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-medium text-[var(--accent)]">
                  Live API
                </span>
              </div>

              <div className="mt-5 space-y-3">
                {[
                  ["Sign up", "Create a new account", "/api/users/signup"],
                  ["Sign in", "Get a secure session cookie", "/api/users/login"],
                  ["Verify email", "Confirm your address", "/api/users/verifyemail"],
                  ["Reset password", "Recover access safely", "/api/users/resetpassword"],
                ].map(([label, detail, endpoint]) => (
                  <div
                    key={endpoint}
                    className="flex items-center justify-between gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] px-4 py-3"
                  >
                    <div>
                      <p className="text-sm font-medium text-[var(--foreground)]">
                        {label}
                      </p>
                      <p className="mt-0.5 text-xs text-[var(--muted)]">{detail}</p>
                    </div>
                    <code className="hidden rounded-md bg-[var(--surface)] px-2 py-1 font-mono text-[11px] text-[var(--muted)] sm:block">
                      {endpoint}
                    </code>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">
              What&apos;s included
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[var(--foreground)] sm:text-4xl">
              Everything you need for a solid auth flow.
            </h2>
            <p className="mt-4 text-base leading-7 text-[var(--muted)]">
              The UI is built around the existing API routes in this project, so
              you can sign up, verify, sign in, recover a password, and view your
              profile end to end.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6"
              >
                <div className="mb-4 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-sm font-semibold text-[var(--accent)]">
                  0{index + 1}
                </div>
                <h3 className="text-base font-semibold text-[var(--foreground)]">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-[var(--border)]">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 text-sm text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>auth.app — a Next.js authentication starter.</p>
          <div className="flex items-center gap-4">
            <Link href="/login" className="transition hover:text-[var(--foreground)]">
              Sign in
            </Link>
            <Link href="/signup" className="transition hover:text-[var(--foreground)]">
              Sign up
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
