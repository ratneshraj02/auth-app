'use client';

import Link from 'next/link';
import { Suspense, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import axios, { AxiosError } from 'axios';
import { toast } from 'react-hot-toast';
import { AuthShell } from '@/components/AuthShell';

function ResetPasswordContent() {
	const router = useRouter();
	const searchParams = useSearchParams();
	const token = searchParams.get('token') || '';
	const [password, setPassword] = useState('');
	const [confirmPassword, setConfirmPassword] = useState('');
	const [loading, setLoading] = useState(false);

	const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();

		if (password !== confirmPassword) {
			toast.error('Passwords do not match');
			return;
		}

		try {
			setLoading(true);
			await axios.post('/api/users/resetpassword', { token, password });
			toast.success('Password reset. Please sign in.');
			router.push('/login');
		} catch (error) {
			const err = error as AxiosError<{ error?: string; message?: string }>;
			toast.error(err.response?.data?.error || err.response?.data?.message || 'Could not reset password');
		} finally {
			setLoading(false);
		}
	};

	return (
		<AuthShell
			eyebrow="Set a new password"
			title="Reset your password"
			description="Choose a new password for your account. Pick something you haven’t used before."
			footer={
				<p>
					Back to{' '}
					<Link href="/login" className="font-medium text-[var(--accent)] hover:text-[var(--accent-hover)]">
						sign in
					</Link>
				</p>
			}
		>
			{!token ? (
				<div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-5 text-sm text-[var(--muted)]">
					<p className="font-medium text-[var(--foreground)]">Missing reset token</p>
					<p className="mt-2 leading-6">
						This page needs a valid reset link. Request a new one from the forgot password page.
					</p>
					<Link href="/forgotpassword" className="mt-4 inline-block font-medium text-[var(--accent)] hover:text-[var(--accent-hover)]">
						Request a new link
					</Link>
				</div>
			) : (
				<form onSubmit={onSubmit} className="space-y-5">
					<div className="space-y-2">
						<label htmlFor="password" className="block text-sm font-medium text-[var(--foreground)]">
							New password
						</label>
						<input
							id="password"
							type="password"
							autoComplete="new-password"
							required
							minLength={8}
							value={password}
							onChange={(e) => setPassword(e.target.value)}
							placeholder="At least 8 characters"
							className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-2)] px-4 py-3 text-sm text-[var(--foreground)] placeholder:text-[var(--muted)] outline-none transition focus:border-[var(--accent)] focus:ring-4 focus:ring-[var(--ring)]"
						/>
					</div>

					<div className="space-y-2">
						<label htmlFor="confirmPassword" className="block text-sm font-medium text-[var(--foreground)]">
							Confirm new password
						</label>
						<input
							id="confirmPassword"
							type="password"
							autoComplete="new-password"
							required
							minLength={8}
							value={confirmPassword}
							onChange={(e) => setConfirmPassword(e.target.value)}
							placeholder="Re-enter your password"
							className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-2)] px-4 py-3 text-sm text-[var(--foreground)] placeholder:text-[var(--muted)] outline-none transition focus:border-[var(--accent)] focus:ring-4 focus:ring-[var(--ring)]"
						/>
					</div>

					<button
						type="submit"
						disabled={loading || !password || !confirmPassword}
						className="inline-flex w-full items-center justify-center rounded-xl bg-[var(--accent)] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[var(--accent-hover)] focus:outline-none focus:ring-4 focus:ring-[var(--ring)] disabled:cursor-not-allowed disabled:opacity-60"
					>
						{loading ? 'Resetting password...' : 'Reset password'}
					</button>
				</form>
			)}
		</AuthShell>
	);
}

export default function ResetPasswordPage() {
	return (
		<Suspense
			fallback={
				<div className="auth-grid flex min-h-screen items-center justify-center px-4 py-10">
					<div className="w-full max-w-md rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-8 text-sm text-[var(--muted)]">
						Loading...
					</div>
				</div>
			}
		>
			<ResetPasswordContent />
		</Suspense>
	);
}
