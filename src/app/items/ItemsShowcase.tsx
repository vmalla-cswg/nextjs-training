// BONUS: Combined Example - Putting It All Together
// This example demonstrates ALL concepts working together

// Server Component: Fetches data + passes to Client Component
// Dynamic Routing: [id] for individual items
// Loading/Error: Automatic UI states
// Custom Hooks: useLocalStorage for preferences
// Performance: ISR for automatic cache updates

'use client';

import { useState, useEffect } from 'react';
import { useLocalStorage } from '@/hooks/useCustomHooks';

interface Item {
  id: number;
  name: string;
  description?: string;
  price?: number;
  created_at: Date;
}

interface ItemsShowcaseProps {
  initialItems: Item[];
}

export default function ItemsShowcase({ initialItems }: ItemsShowcaseProps) {
  // 1. CUSTOM HOOK: Persist sort preference
  const [sortBy, setSortBy] = useLocalStorage<'name' | 'price' | 'date'>('itemSort', 'date');

  // 2. CLIENT STATE: For interactivity
  const [searchTerm, setSearchTerm] = useState('');
  const [viewType, setViewType] = useState<'cards' | 'table'>('cards');

  // 3. FILTERING LOGIC
  const filtered = initialItems.filter(item =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.description?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // 4. SORTING LOGIC
  const sorted = [...filtered].sort((a, b) => {
    switch (sortBy) {
      case 'name':
        return a.name.localeCompare(b.name);
      case 'price':
        return (a.price || 0) - (b.price || 0);
      case 'date':
      default:
        return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    }
  });

  return (
    <div className="space-y-6">
      {/* CONTROLS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Search */}
        <input
          type="text"
          placeholder="Search items..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 md:col-span-2"
        />

        {/* View Type Toggle */}
        <div className="flex gap-2">
          <button
            onClick={() => setViewType('cards')}
            className={`flex-1 px-3 py-2 rounded-lg font-semibold transition-colors ${
              viewType === 'cards'
                ? 'bg-blue-500 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Cards
          </button>
          <button
            onClick={() => setViewType('table')}
            className={`flex-1 px-3 py-2 rounded-lg font-semibold transition-colors ${
              viewType === 'table'
                ? 'bg-blue-500 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Table
          </button>
        </div>
      </div>

      {/* SORTING OPTIONS (Stored in localStorage via custom hook) */}
      <div className="flex gap-2 flex-wrap">
        {(['name', 'price', 'date'] as const).map(option => (
          <button
            key={option}
            onClick={() => setSortBy(option)}
            className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
              sortBy === option
                ? 'bg-green-500 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            {option === 'name' ? '🔤 Name' : option === 'price' ? '💰 Price' : '📅 Date'}
          </button>
        ))}
      </div>

      {/* RESULTS COUNT */}
      <p className="text-sm text-gray-600">
        Found {sorted.length} of {initialItems.length} items
      </p>

      {/* CARD VIEW */}
      {viewType === 'cards' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {sorted.map(item => (
            <a
              key={item.id}
              href={`/items/${item.id}`}
              className="p-4 bg-white border border-gray-200 rounded-lg hover:shadow-lg hover:border-blue-400 transition-all cursor-pointer"
            >
              <h3 className="font-semibold text-lg text-gray-900 hover:text-blue-600">
                {item.name}
              </h3>
              {item.description && (
                <p className="text-sm text-gray-600 mt-2">{item.description}</p>
              )}
              <div className="flex justify-between items-end mt-4">
                {item.price && (
                  <p className="text-lg font-bold text-green-600">${item.price}</p>
                )}
                <p className="text-xs text-gray-400">
                  {new Date(item.created_at).toLocaleDateString()}
                </p>
              </div>
            </a>
          ))}
        </div>
      )}

      {/* TABLE VIEW */}
      {viewType === 'table' && (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b-2 border-gray-300 bg-gray-50">
              <tr>
                <th className="px-4 py-2 text-left font-semibold text-gray-700">Name</th>
                <th className="px-4 py-2 text-left font-semibold text-gray-700">Description</th>
                <th className="px-4 py-2 text-right font-semibold text-gray-700">Price</th>
                <th className="px-4 py-2 text-left font-semibold text-gray-700">Date</th>
              </tr>
            </thead>
            <tbody>
              {sorted.map((item, idx) => (
                <tr
                  key={item.id}
                  className={`border-b border-gray-200 hover:bg-blue-50 transition-colors cursor-pointer ${
                    idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                  }`}
                  onClick={() => window.location.href = `/items/${item.id}`}
                >
                  <td className="px-4 py-2 font-semibold text-gray-900">{item.name}</td>
                  <td className="px-4 py-2 text-gray-600">{item.description || '—'}</td>
                  <td className="px-4 py-2 text-right font-bold text-green-600">
                    {item.price ? `$${item.price.toFixed(2)}` : '—'}
                  </td>
                  <td className="px-4 py-2 text-gray-500">
                    {new Date(item.created_at).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* EMPTY STATE */}
      {sorted.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-400 text-lg">🔍 No items match your search</p>
          <button
            onClick={() => setSearchTerm('')}
            className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
          >
            Clear Search
          </button>
        </div>
      )}

      {/* INFO BOX */}
      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg text-sm">
        <p className="font-semibold text-blue-900 mb-2">💡 Concepts Demonstrated:</p>
        <ul className="text-blue-800 space-y-1 list-disc list-inside">
          <li>
            <strong>Server Component</strong>: This component receives pre-fetched items data
          </li>
          <li>
            <strong>Client Component</strong>: Handles search, sort, view toggle (interactive)
          </li>
          <li>
            <strong>Custom Hook</strong>: <code className="bg-white px-1 rounded">useLocalStorage()</code> persists sort preference
          </li>
          <li>
            <strong>Dynamic Routing</strong>: Click any item to go to /items/[id]
          </li>
          <li>
            <strong>Performance</strong>: ISR ensures data refreshes every 60 seconds
          </li>
        </ul>
      </div>
    </div>
  );
}
