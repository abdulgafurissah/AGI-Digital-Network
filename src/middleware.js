import { NextResponse } from 'next/server';
import { decrypt } from '@/lib/session';

export async function middleware(request) {
    // Use request.cookies for middleware, decrypt manually
    const cookie = request.cookies.get('session')?.value;
    const session = cookie ? await decrypt(cookie) : null;

    // Protect Admin Routes
    if (request.nextUrl.pathname.startsWith('/admin')) {
        // Exception for login page
        if (request.nextUrl.pathname === '/admin/login') {
            return NextResponse.next();
        }

        // Check if session exists
        if (!session) {
            return NextResponse.redirect(new URL('/admin/login', request.url));
        }

        // Optional: Check role if we stored it
        // if (session.user.role !== 'admin') { ... }
    }

    return NextResponse.next();
}

export const config = {
    matcher: ['/admin/:path*'],
};
