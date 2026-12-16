'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import axios, { AxiosError } from 'axios';
import { toast } from 'react-hot-toast';
import { AuthShell } from '@/components/AuthShell';

export default function SignupPage() {
	const router = useRouter();
	const [user, setUser] = useState({ email: '', password: '', username: '' });
	const [loading, setLoading] = useState(false);
	const buttonDisabled = !(user.email && user.password && user.username);

	const onSignup = async (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		try {
			setLoading(true);
			await axios.post('/api/users/signup', user);
			toast.success('Account created. Check your email to verify.');
			router.push('/login');
		} catch (error) {
			const err = error as AxiosError<{ error?: string; message?: string }>;
			toast.error(err.response?.data?.error || err.response?.data?.message || 'Signup failed');
		} finally {
			setLoading(false);
		}
	};

	return (
		<AuthShell
			eyebrow="Get started"
			title="Create your account"
			description="A few details and you’re in. We’ll send a verification link to your email."
			footer={
				<p>
					Already have an account?{' '}
					<Link href="/login" className="font-medium text-[var(--accent)] hover:text-[var(--accent-hover)]">
						Sign in
					</Link>
				</p>
			}
		>
			<form onSubmit={onSignup} className="space-y-5">
				<div className="space-y-2">
					<label htmlFor="username" className="block text-sm font-medium text-[var(--foreground)]">
						Username
					</label>
					<input
						id="username"
						type="text"
						autoComplete="username"
						required
						value={user.username}
						onChange={(e) => setUser({ ...user, username: e.target.value })}
						placeholder="yourname"
						className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-2)] px-4 py-3 text-sm text-[var(--foreground)] placeholder:text-[var(--muted)] outline-none transition focus:border-[var(--accent)] focus:ring-4 focus:ring-[var(--ring)]"
					/>
				</div>

				<div className="space-y-2">
					<label htmlFor="email" className="block text-sm font-medium text-[var(--foreground)]">
						Email address
					</label>
					<input
						id="email"
						type="email"
						autoComplete="email"
						required
						value={user.email}
						onChange={(e) => setUser({ ...user, email: e.target.value })}
						placeholder="you@example.com"
						className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-2)] px-4 py-3 text-sm text-[var(--foreground)] placeholder:text-[var(--muted)] outline-none transition focus:border-[var(--accent)] focus:ring-4 focus:ring-[var(--ring)]"
					/>
				</div>

				<div className="space-y-2">
					<label htmlFor="password" className="block text-sm font-medium text-[var(--foreground)]">
						Password
					</label>
					<input
						id="password"
						type="password"
						autoComplete="new-password"
						required
						minLength={8}
						value={user.password}
						onChange={(e) => setUser({ ...user, password: e.target.value })}
						placeholder="At least 8 characters"
						className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-2)] px-4 py-3 text-sm text-[var(--foreground)] placeholder:text-[var(--muted)] outline-none transition focus:border-[var(--accent)] focus:ring-4 focus:ring-[var(--ring)]"
					/>
					<p className="text-xs text-[var(--muted)]">Must be at least 8 characters.</p>
				</div>

				<button
					type="submit"
					disabled={buttonDisabled || loading}
					className="inline-flex w-full items-center justify-center rounded-xl bg-[var(--accent)] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[var(--accent-hover)] focus:outline-none focus:ring-4 focus:ring-[var(--ring)] disabled:cursor-not-allowed disabled:opacity-60"
				>
					{loading ? 'Creating account...' : 'Create account'}
				</button>
			</form>
		</AuthShell>
	);
}
