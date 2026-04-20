"use server";
import { query } from '@/lib/db';
import bcrypt from 'bcryptjs';


export async function signUp(formData: FormData) {
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;
  const name = formData.get('name') as string;

  // 1. Hash the password
  const salt = await bcrypt.genSalt(10);
  const hash = await bcrypt.hash(password, salt);

  try {
    // 2. Store in Cloud SQL
    await query(
      'INSERT INTO users (email, password_hash, name) VALUES ($1, $2, $3)',
      [email, hash, name]
    );
    return { success: true };
  } catch (error) {
    return { error: `User already exists or database error(${(error as Error).message})` };
  }
}

export async function login(formData: FormData) {
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;

  try {
    // 1. Fetch user from PostgreSQL
    const res = await query('SELECT * FROM users WHERE email = $1', [email]);
    const user = res.rows[0];

    if (!user) {
      return { success: false, error: "Invalid email or password" };
    }

    // 2. Compare password with encrypted hash
    const isMatch = await bcrypt.compare(password, user.password_hash);

    if (!isMatch) {
      return { success: false, error: "Invalid email or password" };
    }

    // 3. Success
    return { 
      success: true, 
      user: { id: user.id, email: user.email, name: user.name } 
    };
  } catch (err) {
    return { success: false, error: "A server error occurred" };
  }
}