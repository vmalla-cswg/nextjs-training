// ✅ CONCEPT 1: Client Component
// The "use client" directive marks this as a Client Component
// This component runs in the browser and handles interactivity
// It receives pre-fetched data from the Server Component as props

'use client';

import { useState } from 'react';

interface Item {
  id: number;
  name: string;
  description?: string;
  price?: number;
  created_at: Date;
}

interface ItemClientListProps {
  initialItems: Item[];
}

export default function ItemClientList({ initialItems }: ItemClientListProps) {
  // State is only used for client-side interactivity (filtering, sorting)
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<'name' | 'price'>('name');

  // Filter items based on search
  const filteredItems = initialItems.filter(item =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.description?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Sort items
  const sortedItems = [...filteredItems].sort((a, b) => {
    if (sortBy === 'name') {
      return a.name.localeCompare(b.name);
    } else {
      return (a.price || 0) - (b.price || 0);
    }
  });

  return (
    <div className="space-y-6">
      {/* Search and filter controls - interactive! */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <input
          type="text"
          placeholder="🔍 Search items..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as 'name' | 'price')}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="name">Sort by Name</option>
          <option value="price">Sort by Price</option>
        </select>
      </div>

      {/* Display count */}
      <p className="text-sm text-gray-600">
        Showing {sortedItems.length} of {initialItems.length} items
      </p>

      {/* Items list */}
      {sortedItems.length === 0 ? (
        <p className="text-center text-gray-400 py-8">No items found</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {sortedItems.map(item => (
            <div
              key={item.id}
              className="p-4 border border-gray-200 rounded-lg hover:shadow-lg transition-shadow"
            >
              <h3 className="font-semibold text-lg text-gray-900">{item.name}</h3>
              {item.description && (
                <p className="text-sm text-gray-600 mt-1">{item.description}</p>
              )}
              {item.price && (
                <p className="text-lg font-bold text-green-600 mt-2">
                  ${item.price.toFixed(2)}
                </p>
              )}
              <p className="text-xs text-gray-400 mt-2">
                Created: {new Date(item.created_at).toLocaleDateString()}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
