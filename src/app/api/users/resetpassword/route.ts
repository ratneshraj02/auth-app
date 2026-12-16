import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import connectDB from '@/app/db/db';
import User from '@/models/user.model';

export async function POST(request: NextRequest) {
	try {
		await connectDB();

		const { token, password } = (await request.json()) as {
			token?: string;
			password?: string;
		};

		if (!token || !password) {
			return NextResponse.json(
				{ error: 'Token and new password are required' },
				{ status: 400 },
			);
		}

		if (password.length < 8) {
			return NextResponse.json(
				{ error: 'Password must be at least 8 characters' },
				{ status: 400 },
			);
		}

		const user = await User.findOne({
			forgotPasswordToken: token,
			forgotPasswordTokenExpiry: { $gt: new Date() },
		});

		if (!user) {
			return NextResponse.json(
				{ error: 'Invalid or expired reset token' },
				{ status: 400 },
			);
		}

		const isSamePassword = await bcrypt.compare(password, user.password);
		if (isSamePassword) {
			return NextResponse.json(
				{ error: 'New password cannot be the same as the old one' },
				{ status: 400 },
			);
		}

		user.password = await bcrypt.hash(password, 10);
		user.forgotPasswordToken = undefined;
		user.forgotPasswordTokenExpiry = undefined;
		await user.save();

		return NextResponse.json({
			success: true,
			message: 'Password reset successful. You can now log in.',
		});
	} catch (error: unknown) {
		const message = error instanceof Error ? error.message : 'Unable to reset password';
		return NextResponse.json({ error: message }, { status: 500 });
	}
}
