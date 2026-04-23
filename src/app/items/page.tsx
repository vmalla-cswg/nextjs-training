import { query } from '@/lib/db';
import ItemsShowcase from './ItemsShowcase';

export const revalidate = 60;

interface Item {
  id: number;
  name: string;
  description?: string;
  price?: number;
  created_at: Date;
}

export default async function ItemsPage() {
  try {
    const result = await query('SELECT * FROM items ORDER BY created_at DESC');
    const items: Item[] = result.rows;

    return (
      <main className="p-8 max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-2">Inventory</h1>
        <p className="text-gray-600 text-sm mb-6">
          Server Component (fetches data) → Client Component (interactive)
        </p>
        
        <ItemsShowcase initialItems={items} />
      </main>
    );
  } catch (error) {
    console.error('Database error:', error);
    throw error;
  }
}
