import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { encrypt, decrypt } from './session';

export async function login(user) {
    // Create the session
    const expires = new Date(Date.now() + 24 * 60 * 60 * 1000); // 1 day
    const session = await encrypt({ user, expires });

    // Save the session in a cookie
    (await cookies()).set('session', session, { expires, httpOnly: true, sameSite: 'strict', path: '/' });
}

export async function logout() {
    (await cookies()).set('session', '', { expires: new Date(0), path: '/' });
}

export async function getSession() {
    const session = (await cookies()).get('session')?.value;
    if (!session) return null;
    return await decrypt(session);
}

export async function updateSession(request) {
    const session = request.cookies.get('session')?.value;
    if (!session) return; // No session to update

    // Refresh expiration logic could go here
    const parsed = await decrypt(session);
    if (!parsed) return;

    parsed.expires = new Date(Date.now() + 24 * 60 * 60 * 1000);
    const res = NextResponse.next();
    res.cookies.set({
        name: 'session',
        value: await encrypt(parsed),
        httpOnly: true,
        expires: parsed.expires,
    });
    return res;
}
