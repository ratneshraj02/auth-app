'use client';

import Link from 'next/link';
import { useState } from 'react';
import axios, { AxiosError } from 'axios';
import { toast } from 'react-hot-toast';
import { AuthShell } from '@/components/AuthShell';

export default function ForgotPasswordPage() {
	const [email, setEmail] = useState('');
	const [loading, setLoading] = useState(false);
	const [submitted, setSubmitted] = useState(false);

	const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		try {
			setLoading(true);
			await axios.post('/api/users/forgotpassword', { email });
			setSubmitted(true);
			toast.success('If that email exists, a reset link is on the way.');
		} catch (error) {
			const err = error as AxiosError<{ error?: string; message?: string }>;
			toast.error(err.response?.data?.error || err.response?.data?.message || 'Something went wrong');
		} finally {
			setLoading(false);
		}
	};

	return (
		<AuthShell
			eyebrow="Password reset"
			title="Forgot your password?"
			description="Enter the email you used to sign up. We’ll send you a link to reset your password."
			footer={
				<p>
					Remembered it?{' '}
					<Link href="/login" className="font-medium text-[var(--accent)] hover:text-[var(--accent-hover)]">
						Back to sign in
					</Link>
				</p>
			}
		>
			{submitted ? (
				<div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-5">
					<div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--accent-soft)] text-[var(--accent)]">
						<svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
							<path strokeLinecap="round" strokeLinejoin="round" d="M21.75 7.5v9a1.5 1.5 0 0 1-1.5 1.5h-16.5a1.5 1.5 0 0 1-1.5-1.5v-9m19.5 0A1.5 1.5 0 0 0 20.25 6H3.75A1.5 1.5 0 0 0 2.25 7.5m19.5 0v.243a1.5 1.5 0 0 1-.78 1.317l-7.5 4.125a1.5 1.5 0 0 1-1.44 0L4.53 9.06a1.5 1.5 0 0 1-.78-1.317V7.5" />
						</svg>
					</div>
					<h2 className="text-base font-semibold text-[var(--foreground)]">Check your inbox</h2>
					<p className="mt-2 text-sm leading-6 text-[var(--muted)]">
						If an account exists for <span className="font-medium text-[var(--foreground)]">{email}</span>, we sent a password reset link.
						It expires in 1 hour.
					</p>
					<button
						onClick={() => setSubmitted(false)}
						className="mt-4 text-sm font-medium text-[var(--accent)] hover:text-[var(--accent-hover)]"
					>
						Use a different email
					</button>
				</div>
			) : (
				<form onSubmit={onSubmit} className="space-y-5">
					<div className="space-y-2">
						<label htmlFor="email" className="block text-sm font-medium text-[var(--foreground)]">
							Email address
						</label>
						<input
							id="email"
							type="email"
							autoComplete="email"
							required
							value={email}
							onChange={(e) => setEmail(e.target.value)}
							placeholder="you@example.com"
							className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-2)] px-4 py-3 text-sm text-[var(--foreground)] placeholder:text-[var(--muted)] outline-none transition focus:border-[var(--accent)] focus:ring-4 focus:ring-[var(--ring)]"
						/>
					</div>

					<button
						type="submit"
						disabled={!email || loading}
						className="inline-flex w-full items-center justify-center rounded-xl bg-[var(--accent)] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[var(--accent-hover)] focus:outline-none focus:ring-4 focus:ring-[var(--ring)] disabled:cursor-not-allowed disabled:opacity-60"
					>
						{loading ? 'Sending link...' : 'Send reset link'}
					</button>
				</form>
			)}
		</AuthShell>
	);
}
