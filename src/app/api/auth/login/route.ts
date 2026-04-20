import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import bcrypt from 'bcryptjs';

import { SignJWT } from 'jose';
import { cookies } from 'next/headers';

export async function POST(request: Request) {
    const { email, password } = await request.json();
    try {
        const res = await query('SELECT * FROM users WHERE email = $1', [email]);
        const user = res.rows[0];

        if (user && (await bcrypt.compare(password, user.password_hash))) {

            const secret = new TextEncoder().encode(process.env.JWT_SECRET);
            const token = await new SignJWT({ userId: user.id, email: user.email })
                .setProtectedHeader({ alg: 'HS256' })
                .setExpirationTime('2h')
                .sign(secret);

            const cookieStore = await cookies();
            cookieStore.set('session', token, {
                httpOnly: true,
                secure: true,
                sameSite: 'lax',
                maxAge: 60 * 60 * 2, // 2 hours
                path: '/',
            });

            return NextResponse.json({ success: true });
        }

        return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    }
    catch (error) {
        return NextResponse.json({ error: `Internal Server Error (${(error as Error).message})` }, { status: 500 });
    }
}