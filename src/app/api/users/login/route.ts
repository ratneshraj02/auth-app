import connectDB from '@/app/db/db';
import User from '@/models/user.model';
import { NextResponse, NextRequest } from 'next/server';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

connectDB();

export async function POST(request: NextRequest, response: NextResponse) {
	try {
		const requestBody = await request.json();

		const { email, password } = requestBody;

		//check user is exists or not
		const user = await User.findOne({ email });

		if (!user) {
			return NextResponse.json(
				{ message: 'User does not exist' },
				{ status: 400 },
			);
		}

		//check the password
		const validatePassword = await bcrypt.compare(password, user.password);

		if (!validatePassword) {
			return NextResponse.json(
				{ message: 'Invalid email and Password' },
				{ status: 400 },
			);
		}

		//create token data
		const tokenData = {
			id: user._id,
		};

		//create token
		const token = await jwt.sign(tokenData, process.env.TOKEN_SECRET!, {
			expiresIn: '1h',
		});

		const response = NextResponse.json(
			{ message: 'Login Successfully', success: true },
			{ status: 200 },
		);

        response.cookies.set('token', token, { httpOnly: true });

        return response;
        

	} catch (error: any) {
		return NextResponse.json({ error: error.message }, { status: 500 });
	}
}
