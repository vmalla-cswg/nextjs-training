// CONCEPT : Performance - ISR (Incremental Static Regeneration)
// ISR = Built at deploy time, but re-validates every X seconds
// This page is FAST (served from cache) but stays somewhat fresh
// Best for: Blog posts, product pages, anything that updates occasionally

import { query } from '@/lib/db';

// ISR Configuration - Re-validate every 20 seconds
export const revalidate = 20;

interface DashboardData {
  totalItems: number;
  totalValue: number;
  lastUpdated: string;
}

export default async function DashboardISRPage() {
  try {
    // Fetch data from database
    const result = await query(`
      SELECT 
        COUNT(*) as total_items,
        COALESCE(SUM(price), 0) as total_value
      FROM items
    `);

    const data = result.rows[0];
    const dashboardData: DashboardData = {
      totalItems: parseInt(data.total_items || 0),
      totalValue: parseFloat(data.total_value || 0),
      lastUpdated: new Date().toISOString(),
    };

    return (
      <main className="p-8 max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-2">Dashboard (ISR)</h1>
        <p className="text-gray-600 mb-8 text-sm">
          Re-validates every 20 seconds | Last updated: {new Date(dashboardData.lastUpdated).toLocaleTimeString()}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Card 1: Total Items */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h2 className="text-sm font-semibold text-gray-600 mb-2">Total Items</h2>
            <p className="text-4xl font-bold text-blue-600">{dashboardData.totalItems}</p>
            <p className="text-xs text-gray-500 mt-2">In inventory</p>
          </div>

          {/* Card 2: Total Value */}
          <div className="bg-green-50 border border-green-200 rounded-lg p-6">
            <h2 className="text-sm font-semibold text-gray-600 mb-2">Total Value</h2>
            <p className="text-4xl font-bold text-green-600">${dashboardData.totalValue.toFixed(2)}</p>
            <p className="text-xs text-gray-500 mt-2">Estimated</p>
          </div>
        </div>

        {/* Explanation */}
        <div className="mt-8 p-4 bg-amber-50 border border-amber-200 rounded-lg">
          <p className="font-semibold text-amber-900 mb-2">ISR Explained:</p>
          <ul className="text-sm text-amber-800 space-y-1 list-disc list-inside">
            <li>Page is pre-rendered at build time</li>
            <li>Served instantly from cache (very fast!)</li>
            <li>Every 60 seconds, Next.js re-generates the page in the background</li>
            <li>Users get fresh data without long loading times</li>
            <li>Perfect for data that updates occasionally</li>
          </ul>
        </div>
      </main>
    );
  } catch (error) {
    console.error('Dashboard error:', error);
    throw error;
  }
}
