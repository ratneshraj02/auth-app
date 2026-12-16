'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import axios, { AxiosError } from 'axios';
import { toast } from 'react-hot-toast';
import { AuthShell } from '@/components/AuthShell';

export default function LoginPage() {
	const router = useRouter();
	const [user, setUser] = useState({ email: '', password: '' });
	const [loading, setLoading] = useState(false);
	const buttonDisabled = !(user.email && user.password);

	const onLogin = async (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		try {
			setLoading(true);
			await axios.post('/api/users/login', user);
			toast.success('Welcome back.');
			router.push('/profile');
		} catch (error) {
			const err = error as AxiosError<{ error?: string; message?: string }>;
			toast.error(err.response?.data?.error || err.response?.data?.message || 'Login failed');
		} finally {
			setLoading(false);
		}
	};

	return (
		<AuthShell
			eyebrow="Welcome back"
			title="Sign in to your account"
			description="Enter your details to pick up where you left off."
			footer={
				<p>
					Don&apos;t have an account?{' '}
					<Link href="/signup" className="font-medium text-[var(--accent)] hover:text-[var(--accent-hover)]">
						Create one
					</Link>
				</p>
			}
		>
			<form onSubmit={onLogin} className="space-y-5">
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
					<div className="flex items-center justify-between gap-4">
						<label htmlFor="password" className="block text-sm font-medium text-[var(--foreground)]">
							Password
						</label>
						<Link
							href="/forgotpassword"
							className="text-sm text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
						>
							Forgot password?
						</Link>
					</div>
					<input
						id="password"
						type="password"
						autoComplete="current-password"
						required
						value={user.password}
						onChange={(e) => setUser({ ...user, password: e.target.value })}
						placeholder="Enter your password"
						className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-2)] px-4 py-3 text-sm text-[var(--foreground)] placeholder:text-[var(--muted)] outline-none transition focus:border-[var(--accent)] focus:ring-4 focus:ring-[var(--ring)]"
					/>
				</div>

				<button
					type="submit"
					disabled={buttonDisabled || loading}
					className="inline-flex w-full items-center justify-center rounded-xl bg-[var(--accent)] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[var(--accent-hover)] focus:outline-none focus:ring-4 focus:ring-[var(--ring)] disabled:cursor-not-allowed disabled:opacity-60"
				>
					{loading ? 'Signing in...' : 'Sign in'}
				</button>
			</form>
		</AuthShell>
	);
}
