import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/app/db/db';
import User from '@/models/user.model';
import { sendMail } from '@/helpers/mailer';

export async function POST(request: NextRequest) {
	try {
		await connectDB();

		const { email } = await request.json();

		if (!email) {
			return NextResponse.json({ error: 'Email is required' }, { status: 400 });
		}

		const user = await User.findOne({ email: email.toLowerCase() });

		// Return a generic response to avoid leaking which emails exist.
		if (!user) {
			return NextResponse.json({
				message: 'If an account exists for that email, a reset link has been sent.',
				success: true,
			});
		}

		try {
			await sendMail({ email: user.email, emailType: 'RESET', userId: user._id.toString() });
		} catch (mailError) {
			console.error('Password reset email could not be sent:', mailError);
			return NextResponse.json(
				{ error: 'Could not send reset email. Please try again later.' },
				{ status: 500 },
			);
		}

		return NextResponse.json({
			message: 'If an account exists for that email, a reset link has been sent.',
			success: true,
		});
	} catch (error: unknown) {
		const message = error instanceof Error ? error.message : 'Internal server error';
		return NextResponse.json({ error: message }, { status: 500 });
	}
}
