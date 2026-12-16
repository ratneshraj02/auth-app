import { NextResponse, NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
	const path = request.nextUrl.pathname;
	const token = request.cookies.get('token')?.value || '';

	const isPublicPath =
		path === '/' ||
		path === '/login' ||
		path === '/signup' ||
		path === '/verifyemail' ||
		path === '/forgotpassword' ||
		path === '/resetpassword';

	const isAuthPage = path === '/login' || path === '/signup';

	// Logged-in users shouldn't see login/signup again.
	if (isAuthPage && token) {
		return NextResponse.redirect(new URL('/profile', request.nextUrl));
	}

	// Protected routes require a token.
	if (!isPublicPath && !token) {
		return NextResponse.redirect(new URL('/login', request.nextUrl));
	}

	return NextResponse.next();
}

export const config = {
	matcher: [
		'/',
		'/profile/:path*',
		'/login',
		'/signup',
		'/verifyemail',
		'/forgotpassword',
		'/resetpassword',
	],
};
