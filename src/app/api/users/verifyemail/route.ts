import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/app/db/db';
import User from '@/models/user.model';

export async function POST(request: NextRequest) {
	try {
		await connectDB();

		const { token } = await request.json();

		if (!token) {
			return NextResponse.json({ error: 'Verification token is required' }, { status: 400 });
		}

		const user = await User.findOne({
			verifyToken: token,
			verifyTokenExpiry: { $gt: new Date() },
		});

		if (!user) {
			return NextResponse.json(
				{ error: 'Invalid or expired verification token' },
				{ status: 400 },
			);
		}

		user.isVerify = true;
		user.verifyToken = undefined;
		user.verifyTokenExpiry = undefined;
		await user.save();

		return NextResponse.json(
			{ message: 'Email verified successfully', success: true },
			{ status: 200 },
		);
	} catch (error: unknown) {
		const message = error instanceof Error ? error.message : 'Internal server error';
		return NextResponse.json({ error: message }, { status: 500 });
	}
}
