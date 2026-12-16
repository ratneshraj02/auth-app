import { NextRequest } from 'next/server';
import jwt from 'jsonwebtoken';

type TokenPayload = {
	id: string;
	email?: string;
	username?: string;
};

export function getDataFromToken(request: NextRequest): string | null {
	try {
		const token = request.cookies.get('token')?.value;
		if (!token) return null;

		const secret = process.env.TOKEN_SECRET;
		if (!secret) return null;

		const decoded = jwt.verify(token, secret) as TokenPayload;
		return decoded.id ?? null;
	} catch {
		return null;
	}
}
