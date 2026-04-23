import { query } from "@/lib/db";
import { jwtVerify } from "jose/jwt/verify";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
    // takes a string value from the request body credentials="include" that indicates to include cookies and returns a JSON response with the user information if authenticated, or 401 response if not authenticated. Any other errors should return a 500 response with an error message.
    // We need to decrypt the JWT token from the cookie and verify it to get the user information. Fetch the user information from a database.
    try {
        const cookieStore = await cookies();
        const token = cookieStore.get('session')?.value;
        if (!token) {
            return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
        }
        const secret = new TextEncoder().encode(process.env.JWT_SECRET);
        const { payload } = await jwtVerify(token, secret);
        const userId = payload.userId;

        // Fetch user information from database
        const res = await query('SELECT id, name, email FROM users WHERE id = $1', [userId]);
        const user = res.rows[0];
        if (!user) {
            return NextResponse.json({ error: "User not found" }, { status: 404 });
        }
        return NextResponse.json({ user });
    } catch (error) {
        return NextResponse.json({ error: `Internal Server Error (${(error as Error).message})` }, { status: 500 });
    }
}