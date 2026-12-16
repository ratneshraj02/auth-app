import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import connectDB from '@/app/db/db';
import User from '@/models/user.model';
import { sendMail } from '@/helpers/mailer';

export async function POST(request: NextRequest) {
	try {
		await connectDB();

		const { username, email, password } = await request.json();

		if (!username || !email || !password) {
			return NextResponse.json(
				{ error: 'Username, email, and password are required' },
				{ status: 400 },
			);
		}

		if (password.length < 8) {
			return NextResponse.json(
				{ error: 'Password must be at least 8 characters' },
				{ status: 400 },
			);
		}

		const existingUser = await User.findOne({
			$or: [{ email: email.toLowerCase() }, { username: username.toLowerCase() }],
		});

		if (existingUser) {
			return NextResponse.json(
				{ error: 'A user with that email or username already exists' },
				{ status: 409 },
			);
		}

		const salt = await bcrypt.genSalt(10);
		const hashedPassword = await bcrypt.hash(password, salt);

		const user = await User.create({
			username,
			email,
			password: hashedPassword,
		});

		// Attempt to send verification email, but don't fail signup if mail isn't configured.
		try {
			await sendMail({ email, emailType: 'VERIFY', userId: user._id.toString() });
		} catch (mailError) {
			console.error('Verification email could not be sent:', mailError);
		}

		return NextResponse.json(
			{
				message: 'Account created successfully. Please verify your email.',
				success: true,
			},
			{ status: 201 },
		);
	} catch (error: unknown) {
		const message = error instanceof Error ? error.message : 'Internal server error';
		return NextResponse.json({ error: message }, { status: 500 });
	}
}
