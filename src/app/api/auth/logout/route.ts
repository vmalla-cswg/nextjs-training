import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';

export async function GET() {
    try {
        const cookieStore = await cookies();
        cookieStore.delete('session');
        return NextResponse.json({ success: true });
    }
    catch (error) {
        return NextResponse.json({ error: `Internal Server Error (${(error as Error).message})` }, { status: 500 });
    }
}
