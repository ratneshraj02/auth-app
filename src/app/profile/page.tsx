'use client';

import axios, { AxiosError } from 'axios';
import { toast } from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Link from 'next/link';

type User = {
	_id: string;
	username: string;
	email: string;
	isVerify: boolean;
	isAdmin?: boolean;
	createdAt?: string;
};

export default function ProfilePage() {
	const router = useRouter();
	const [user, setUser] = useState<User | null>(null);
	const [loading, setLoading] = useState(true);
	const [loggingOut, setLoggingOut] = useState(false);

	useEffect(() => {
		let cancelled = false;

		const loadProfile = async () => {
			try {
				const response = await axios.get('/api/users/me');
				if (!cancelled) {
					setUser(response.data.data);
				}
			} catch (error) {
				const err = error as AxiosError<{ error?: string }>;
				if (!cancelled) {
					toast.error(err.response?.data?.error || 'Could not load your profile');
				}
			} finally {
				if (!cancelled) {
					setLoading(false);
				}
			}
		};

		void loadProfile();

		return () => {
			cancelled = true;
		};
	}, []);

	const refreshProfile = async () => {
		try {
			setLoading(true);
			const response = await axios.get('/api/users/me');
			setUser(response.data.data);
		} catch (error) {
			const err = error as AxiosError<{ error?: string }>;
			toast.error(err.response?.data?.error || 'Could not load your profile');
		} finally {
			setLoading(false);
		}
	};

	const onLogout = async () => {
		try {
			setLoggingOut(true);
			await axios.get('/api/users/logout');
			toast.success('You’ve been signed out.');
			router.push('/login');
		} catch (error) {
			const err = error as AxiosError<{ error?: string }>;
			toast.error(err.response?.data?.error || 'Logout failed');
		} finally {
			setLoggingOut(false);
		}
	};

	const initial = user?.username?.charAt(0)?.toUpperCase() || '?';

	return (
		<div className="min-h-screen bg-[var(--background)]">
			<header className="border-b border-[var(--border)] bg-[color-mix(in_srgb,var(--surface)_88%,transparent)] backdrop-blur">
				<div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
					<Link href="/" className="flex items-center gap-3">
						<span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--accent)] shadow-sm">
							<svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
								<path strokeLinecap="round" strokeLinejoin="round" d="M7.5 10.5V8.25a4.5 4.5 0 1 1 9 0v2.25m-10.5 0h12a1.5 1.5 0 0 1 1.5 1.5v6.75a1.5 1.5 0 0 1-1.5 1.5h-12a1.5 1.5 0 0 1-1.5-1.5V12a1.5 1.5 0 0 1 1.5-1.5Z" />
							</svg>
						</span>
						<span className="text-sm font-semibold tracking-wide text-[var(--foreground)]">auth.app</span>
					</Link>
					<button
						onClick={onLogout}
						disabled={loggingOut}
						className="inline-flex items-center rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm font-medium text-[var(--foreground)] transition hover:bg-[var(--surface-2)] disabled:cursor-not-allowed disabled:opacity-60"
					>
						{loggingOut ? 'Signing out...' : 'Sign out'}
					</button>
				</div>
			</header>

			<main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
				<div className="mb-8">
					<p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">Your account</p>
					<h1 className="mt-3 text-3xl font-semibold tracking-tight text-[var(--foreground)] sm:text-4xl">
						Profile
					</h1>
					<p className="mt-3 max-w-2xl text-sm leading-6 text-[var(--muted)]">
						Manage your account details and see the information stored for your session.
					</p>
				</div>

				<div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
					<section className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_12px_40px_-24px_rgba(28,26,23,0.35)] sm:p-8">
						<div className="flex items-start gap-4">
							<div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-xl font-semibold text-[var(--accent)]">
								{loading ? '…' : initial}
							</div>
							<div className="min-w-0 flex-1">
								<div className="flex flex-wrap items-center gap-3">
									<h2 className="text-xl font-semibold tracking-tight text-[var(--foreground)]">
										{loading ? 'Loading profile...' : user?.username || 'Unknown user'}
									</h2>
									{!loading && user && (
										<span
											className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ${
												user.isVerify
													? 'bg-[color-mix(in_srgb,var(--success)_12%,transparent)] text-[var(--success)]'
													: 'bg-[color-mix(in_srgb,#d97706_12%,transparent)] text-[#b45309] dark:text-[#f0b06a]'
											}`}
										>
											{user.isVerify ? 'Email verified' : 'Email not verified'}
										</span>
									)}
								</div>
								<p className="mt-1 text-sm text-[var(--muted)]">
									{loading ? 'Fetching your account details.' : user?.email || 'No email available'}
								</p>
							</div>
						</div>

						<div className="mt-8 grid gap-4 sm:grid-cols-2">
							<div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-4">
								<p className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--muted)]">Username</p>
								<p className="mt-2 text-sm font-medium text-[var(--foreground)]">
									{loading ? '—' : user?.username || '—'}
								</p>
							</div>
							<div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-4">
								<p className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--muted)]">Email</p>
								<p className="mt-2 break-all text-sm font-medium text-[var(--foreground)]">
									{loading ? '—' : user?.email || '—'}
								</p>
							</div>
							<div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-4 sm:col-span-2">
								<p className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--muted)]">User ID</p>
								<div className="mt-2 flex flex-wrap items-center justify-between gap-3">
									<p className="break-all font-mono text-sm text-[var(--foreground)]">
										{loading ? '—' : user?._id || '—'}
									</p>
									{user?._id && (
										<Link
											href={`/profile/${user._id}`}
											className="text-sm font-medium text-[var(--accent)] hover:text-[var(--accent-hover)]"
										>
											Open profile page
										</Link>
									)}
								</div>
							</div>
						</div>
					</section>

					<section className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_12px_40px_-24px_rgba(28,26,23,0.35)] sm:p-8">
						<h3 className="text-base font-semibold text-[var(--foreground)]">Session</h3>
						<p className="mt-2 text-sm leading-6 text-[var(--muted)]">
							You&apos;re signed in with a secure, HTTP-only cookie. Signing out will clear your session from this browser.
						</p>

						<div className="mt-6 space-y-3">
							<div className="flex items-center justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] px-4 py-3">
								<span className="text-sm text-[var(--muted)]">Status</span>
								<span className="inline-flex items-center gap-2 text-sm font-medium text-[var(--foreground)]">
									<span className="h-2 w-2 rounded-full bg-[var(--success)]" />
									Active
								</span>
							</div>
							<div className="flex items-center justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] px-4 py-3">
								<span className="text-sm text-[var(--muted)]">Auth method</span>
								<span className="text-sm font-medium text-[var(--foreground)]">Email & password</span>
							</div>
						</div>

						<div className="mt-8 border-t border-[var(--border)] pt-6">
							<button
								onClick={onLogout}
								disabled={loggingOut}
								className="inline-flex w-full items-center justify-center rounded-xl bg-[var(--foreground)] px-4 py-3 text-sm font-semibold text-[var(--background)] transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
							>
								{loggingOut ? 'Signing out...' : 'Sign out'}
							</button>
							<button
								onClick={refreshProfile}
								disabled={loading}
								className="mt-3 inline-flex w-full items-center justify-center rounded-xl border border-[var(--border)] bg-transparent px-4 py-3 text-sm font-semibold text-[var(--foreground)] transition hover:bg-[var(--surface-2)] disabled:cursor-not-allowed disabled:opacity-60"
							>
								{loading ? 'Refreshing...' : 'Refresh profile'}
							</button>
						</div>
					</section>
				</div>
			</main>
		</div>
	);
}
