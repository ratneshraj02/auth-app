import Link from 'next/link';

export const instant = false;

export default async function UserProfile({
	params,
}: {
	params: Promise<{ id: string }>;
}) {
	const { id } = await params;

	return (
		<div className="min-h-screen bg-[var(--background)]">
			<header className="border-b border-[var(--border)] bg-[color-mix(in_srgb,var(--surface)_88%,transparent)]">
				<div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
					<Link href="/profile" className="text-sm font-medium text-[var(--muted)] transition hover:text-[var(--foreground)]">
						← Back to profile
					</Link>
					<span className="text-sm font-semibold tracking-wide text-[var(--foreground)]">auth.app</span>
				</div>
			</header>

			<main className="mx-auto flex max-w-3xl flex-col px-4 py-14 sm:px-6">
				<p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">Public profile</p>
				<h1 className="mt-3 text-3xl font-semibold tracking-tight text-[var(--foreground)] sm:text-4xl">
					User profile
				</h1>
				<p className="mt-3 text-sm leading-6 text-[var(--muted)]">
					This page shows the profile route for a specific user ID.
				</p>

				<div className="mt-8 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_12px_40px_-24px_rgba(28,26,23,0.35)] sm:p-8">
					<div className="flex items-center gap-4">
						<div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)]">
							<svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
								<path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6.75a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.5 20.1a7.5 7.5 0 0 1 15 0A17.9 17.9 0 0 1 12 21.75c-2.68 0-5.216-.584-7.5-1.65Z" />
							</svg>
						</div>
						<div>
							<p className="text-sm text-[var(--muted)]">User ID</p>
							<p className="mt-1 break-all font-mono text-sm font-medium text-[var(--foreground)]">{id}</p>
						</div>
					</div>

					<div className="mt-6 rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-4 text-sm leading-6 text-[var(--muted)]">
						This dynamic route confirms the app can resolve and render user-specific pages at{' '}
						<span className="font-mono text-[var(--foreground)]">/profile/{id}</span>.
					</div>
				</div>
			</main>
		</div>
	);
}
