'use client';

import axios from 'axios';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import Link from 'next/link';

type User = {
	_id: string;
};

export default function ProfilePage() {
	const router = useRouter();
	const [user, setUser] = useState<User | null>(null);
	const onLogout = async () => {
		try {
			const response = await axios.get('/api/users/logout');
			toast.success('User Logout Successfully');

			router.push('/login');
		} catch (error: any) {
			toast.error(error.message);
		}
	};

	const getUserDetails = async () => {
		try {
			const response = await axios.get('/api/users/me');
			const user = response.data.data;
			setUser(user);
		} catch (error: any) {
			console.log('Error Message : ', error);
			throw new Error(error.message);
		}
	};

	return (
		<div className="flex flex-col item-center justify-center min-h-screen py-2">
			<h2 className="text text-center">Profile Page</h2>

			<h2 className="p-3 rounded bg-green-500">
				{user == null ? (
					'Nothing'
				) : (
					<Link href={`/profile/${user._id}`}>{user._id}</Link>
				)}
			</h2>

			<button
				onClick={onLogout}
				className="bg-red-500 mt-4 hover:bg-red-600 text-white font-bold py-3 px-4 rounded">
				Logout
			</button>

			<button
				onClick={getUserDetails}
				className="bg-purple-600 mt-4 hover:bg-red-600 text-white font-bold py-3 px-4 rounded">
				Profile
			</button>
		</div>
	);
}
