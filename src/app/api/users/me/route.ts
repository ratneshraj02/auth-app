import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/app/db/db';
import User from '@/models/user.model';
import { getDataFromToken } from '@/helpers/getDataFromToken';

export async function GET(request: NextRequest) {
	try {
		await connectDB();

		const userId = getDataFromToken(request);
		if (!userId) {
			return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
		}

		const user = await User.findById(userId).select(
			'-password -forgotPasswordToken -forgotPasswordTokenExpiry -verifyToken -verifyTokenExpiry -__v',
		);

		if (!user) {
			return NextResponse.json({ error: 'User not found' }, { status: 404 });
		}

		return NextResponse.json(
			{ message: 'User fetched', data: user, success: true },
			{ status: 200 },
		);
	} catch (error: unknown) {
		const message = error instanceof Error ? error.message : 'Internal server error';
		return NextResponse.json({ error: message }, { status: 401 });
	}
}
