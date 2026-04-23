// ✅ CONCEPT 2: Dynamic Routing & Folder Names
// Folder name [id] acts as a dynamic route parameter
// When user visits /items/42, the id parameter is automatically "42"
// In Next.js 16+, params is an async promise

import { query } from '@/lib/db';
import Link from 'next/link';

interface ItemDetailPageProps {
  params: Promise<{ id: string }>;
}

interface Item {
  id: number;
  name: string;
  description?: string;
  price?: number;
  created_at: Date;
}

export default async function ItemDetailPage({ params }: ItemDetailPageProps) {
  // In Next.js 15+, params is a Promise - await it!
  const { id } = await params;

  try {
    // Fetch specific item from database
    const result = await query(
      'SELECT * FROM items WHERE id = $1',
      [id]
    );
    const item: Item | undefined = result.rows[0];

    if (!item) {
      return (
        <main className="p-8 max-w-2xl mx-auto">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-red-600 mb-4">Item Not Found</h1>
            <p className="text-gray-600 mb-6">
              We couldn't find the item you're looking for (ID: {id}).
            </p>
            <Link
              href="/welcome"
              className="inline-block px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
            >
              Back to Inventory
            </Link>
          </div>
        </main>
      );
    }

    return (
      <main className="p-8 max-w-2xl mx-auto">
        {/* Back button */}
        <Link
          href="/welcome"
          className="text-blue-500 hover:text-blue-700 mb-6 inline-block"
        >
          Back to Inventory
        </Link>

        {/* Item details */}
        <div className="bg-white rounded-lg border border-gray-200 p-8">
          <h1 className="text-4xl font-bold mb-2">{item.name}</h1>

          {item.description && (
            <p className="text-gray-600 text-lg mb-6 text-black">{item.description}</p>
          )}

          {item.price && (
            <div className="mb-6">
              <span className="text-2xl font-bold text-green-600">
                ${item.price}
              </span>
            </div>
          )}

          <div className="pt-6 border-t border-gray-200">
            <p className="text-sm text-gray-500">
              Created on {new Date(item.created_at).toLocaleDateString()}
            </p>
            <p className="text-sm text-gray-500 mt-1">
              Item ID: {item.id}
            </p>
          </div>

          {/* Action buttons */}
          <div className="mt-8 flex gap-4">
            <button className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">
              Edit
            </button>
            <button className="px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600">
              Delete
            </button>
          </div>
        </div>
      </main>
    );
  } catch (error) {
    console.error('Database error:', error);
    throw error; // This will trigger error.tsx
  }
}

// Optional: Generate static paths for better performance (SSG)
// Uncomment to enable: export const dynamicParams = false;
// This means ONLY these specific IDs will be pre-generated at build time
