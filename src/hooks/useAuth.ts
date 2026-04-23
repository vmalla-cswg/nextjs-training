// CONCEPT 4: Custom Hooks
// Custom hooks "decouple repetitive logic" into reusable functions
// This keeps components clean and logic testable
// A hook is just a function that uses other hooks (useState, useEffect, etc.)

'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { User } from '@/types/User';
import { METHODS } from 'http';

interface UseAuthReturn {
  user: User | null;
  loading: boolean;
  error: string | null;
}

export function useAuth(): UseAuthReturn {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    async function checkAuth() {
      try {
        // Check if user is authenticated by calling our API route that verifies the JWT token in cookies with POST method
        const res = await fetch(
          '/api/auth/me', {
          method: 'POST',
          credentials: 'include', // Include cookies
        });

        if (res.ok) {
          // User is authenticated
          const data = await res.json();
          setUser(data.user);
          setError(null);
        } else if (res.status === 401) {
          // User is not authenticated
          setUser(null);
          setError('Not authenticated');
          router.push('/login');
        } else {
          throw new Error('Auth check failed');
        }
      } catch (err) {
        console.error('Auth check error:', err);
        setUser(null);
        setError(err instanceof Error ? err.message : 'Auth error');
      } finally {
        setLoading(false);
      }
    }

    checkAuth();
  }, [router]);

  return { user, loading, error };
}

// 🎨 Example usage in a component:
// export default function MyComponent() {
//   const { user, loading, error } = useAuth();
//
//   if (loading) return <p>Loading...</p>;
//   if (error) return <p>Error: {error}</p>;
//   if (!user) return <p>Please log in</p>;
//
//   return <p>Welcome, {user.name}!</p>;
// }
