'use client';

import axios from 'axios';
import Link from 'next/link';
import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';

function VerifyEmailContent() {
	const searchParams = useSearchParams();
	const token = searchParams.get('token') || '';
	const [status, setStatus] = useState<'loading' | 'success' | 'error' | 'idle'>(
		token ? 'loading' : 'idle',
	);
	const [message, setMessage] = useState(
		token ? 'We’re confirming your email address.' : 'No verification token was found in the link.',
	);

	useEffect(() => {
		if (!token) return;

		const verifyUserEmail = async () => {
			try {
				await axios.post('/api/users/verifyemail', { token });
				setStatus('success');
				setMessage('Your email has been verified. You can now sign in to your account.');
			} catch {
				setStatus('error');
				setMessage('This verification link is invalid or has expired.');
			}
		};

		verifyUserEmail();
	}, [token]);

	return (
		<div className="auth-grid flex min-h-screen items-center justify-center px-4 py-10">
			<div className="w-full max-w-md rounded-3xl border border-[var(--border)] bg-[color-mix(in_srgb,var(--surface)_92%,transparent)] p-8 shadow-[0_20px_60px_-20px_rgba(28,26,23,0.25)] backdrop-blur">
				<p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">
					Email verification
				</p>
				<h1 className="text-3xl font-semibold tracking-tight text-[var(--foreground)]">
					{status === 'success'
						? 'You’re verified'
						: status === 'error'
							? 'Verification failed'
							: status === 'idle'
								? 'Missing token'
								: 'Verifying your email'}
				</h1>
				<p className="mt-3 text-sm leading-6 text-[var(--muted)]">{message}</p>

				<div className="mt-8 rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-5">
					{status === 'loading' ? (
						<div className="flex items-center gap-3 text-sm text-[var(--muted)]">
							<span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-[var(--border)] border-t-[var(--accent)]" />
							<span>Confirming your token...</span>
						</div>
					) : status === 'success' ? (
						<div className="flex items-start gap-3">
							<span className="mt-0.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[color-mix(in_srgb,var(--success)_14%,transparent)] text-[var(--success)]">
								<svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
									<path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
								</svg>
							</span>
							<div>
								<p className="text-sm font-medium text-[var(--foreground)]">Email confirmed</p>
								<p className="mt-1 text-sm text-[var(--muted)]">Your account is ready to use.</p>
							</div>
						</div>
					) : (
						<div className="flex items-start gap-3">
							<span className="mt-0.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[color-mix(in_srgb,var(--danger)_12%,transparent)] text-[var(--danger)]">
								<svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
									<path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z" />
								</svg>
							</span>
							<div>
								<p className="text-sm font-medium text-[var(--foreground)]">
									{status === 'idle' ? 'No token provided' : 'Could not verify'}
								</p>
								<p className="mt-1 text-sm text-[var(--muted)]">
									{status === 'idle'
										? 'Open the verification link from your email to confirm your account.'
										: 'Try signing up again or request a new verification email.'}
								</p>
							</div>
						</div>
					)}
				</div>

				<div className="mt-6 flex flex-col gap-3 sm:flex-row">
					<Link
						href="/login"
						className="inline-flex flex-1 items-center justify-center rounded-xl bg-[var(--accent)] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[var(--accent-hover)]"
					>
						Go to sign in
					</Link>
					<Link
						href="/"
						className="inline-flex flex-1 items-center justify-center rounded-xl border border-[var(--border)] bg-transparent px-4 py-3 text-sm font-semibold text-[var(--foreground)] transition hover:bg-[var(--surface-2)]"
					>
						Home
					</Link>
				</div>
			</div>
		</div>
	);
}

export default function VerifyEmailPage() {
	return (
		<Suspense
			fallback={
				<div className="auth-grid flex min-h-screen items-center justify-center px-4 py-10">
					<div className="w-full max-w-md rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-8 text-sm text-[var(--muted)]">
						Loading verification...
					</div>
				</div>
			}
		>
			<VerifyEmailContent />
		</Suspense>
	);
}
