import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import bcrypt from 'bcryptjs';

export async function POST(request: Request) {
  try {
    const { email, password, name } = await request.json();

    // 1. Validation
    if (!email || !password) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    // 2. Encryption
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(password, salt);

    // 3. Database Interaction
    await query(
      'INSERT INTO users (email, password_hash, name) VALUES ($1, $2, $3)',
      [email, hash, name]
    );

    return NextResponse.json({ message: "User created" }, { status: 201 });
  } catch (error: any) {
    if (error.code === '23505') { // Unique violation in Postgres
      return NextResponse.json({ error: "Email already exists" }, { status: 409 });
    }
    return NextResponse.json({ error: `Internal Server Error (${(error as Error).message})` }, { status: 500 });
  }
}