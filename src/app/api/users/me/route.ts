import { NextResponse, NextRequest } from 'next/server';
import User from '@/models/user.model';
import { getDataFromToken } from '@/helpers/getDataFromToken';
import connectDB from '@/app/db/db';

connectDB();

export async function GET(request: NextRequest) {
	try {
		const userId = await getDataFromToken(request);

		const user = await User.findById(userId);
		

		if (!user) {
			return NextResponse.json({ error: 'User not fetched' }, { status: 400 });
		}

		return NextResponse.json(
			{ message: 'User Fetched', data: user },
			{ status: 201 },
		);
	} catch (error: any) {
		console.log('Error Message : ', error.message);
	}
}
