import connectDB from '@/app/db/db';
import User from '@/models/user.model';
import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';


connectDB();

export async function POST(request: NextRequest, response: NextResponse) {
	try {
        const requestBody = await request.json();
        const { username, email, password } = requestBody;
        
		//validation
		if (!username) {
			return NextResponse.json(
				{ message: 'username is required' },
				{ status: 402 },
			);
		}

		if (!email) {
			return NextResponse.json(
				{ message: 'email is required' },
				{ status: 402 },
			);
		}

		if (!password) {
			NextResponse.json({ message: 'password is required' }, { status: 402 });

			if (password.length >= 8) {
				return NextResponse.json(
					{ message: 'password must be eight or more character' },
					{ status: 402 },
				);
			}
		}

		//check if user is exist or not
		const existingUser = await User.findOne({ email });

		if (existingUser) {
			return NextResponse.json(
				{ message: 'User already exist!' },
				{ status: 400 },
			);
		}

		//hash password
		const salt = await bcrypt.genSalt(10);
		const hashPassword = await bcrypt.hash(password, salt);

		//create user
		const user = await User.create({
			username,
			email,
			password: hashPassword,
		});

		return NextResponse.json(
			{ message: 'User created successfully', success: true },
			{ status: 201 },
		);
	} catch (error: any) {
		return NextResponse.json({ error: error.message }, { status: 500 });
	}
}
