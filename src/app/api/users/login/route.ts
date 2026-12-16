import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import connectDB from '@/app/db/db';
import User from '@/models/user.model';

export async function POST(request: NextRequest) {
	try {
		await connectDB();

		const { email, password } = await request.json();

		if (!email || !password) {
			return NextResponse.json(
				{ error: 'Email and password are required' },
				{ status: 400 },
			);
		}

		const user = await User.findOne({ email: email.toLowerCase() });
		if (!user) {
			return NextResponse.json(
				{ error: 'Invalid email or password' },
				{ status: 401 },
			);
		}

		const validPassword = await bcrypt.compare(password, user.password);
		if (!validPassword) {
			return NextResponse.json(
				{ error: 'Invalid email or password' },
				{ status: 401 },
			);
		}

		const token = jwt.sign(
			{ id: user._id, email: user.email, username: user.username },
			process.env.TOKEN_SECRET!,
			{ expiresIn: '1d' },
		);

		const response = NextResponse.json(
			{ message: 'Login successful', success: true },
			{ status: 200 },
		);

		response.cookies.set('token', token, {
			httpOnly: true,
			secure: process.env.NODE_ENV === 'production',
			sameSite: 'lax',
			path: '/',
			maxAge: 60 * 60 * 24,
		});

		return response;
	} catch (error: unknown) {
		const message = error instanceof Error ? error.message : 'Internal server error';
		return NextResponse.json({ error: message }, { status: 500 });
	}
}
