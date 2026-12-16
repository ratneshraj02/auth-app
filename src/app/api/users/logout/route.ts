import { NextResponse } from 'next/server';

export async function GET() {
	try {
		const response = NextResponse.json({
			message: 'Logged out successfully',
			success: true,
		});

		response.cookies.set('token', '', {
			httpOnly: true,
			secure: process.env.NODE_ENV === 'production',
			sameSite: 'lax',
			path: '/',
			expires: new Date(0),
		});

		return response;
	} catch (error: unknown) {
		const message = error instanceof Error ? error.message : 'Something went wrong';
		return NextResponse.json({ error: message, success: false }, { status: 500 });
	}
}
