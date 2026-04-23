// CONCEPT : Performance - Dynamic Pages
// Dynamic = Page is ALWAYS fetched fresh (no caching)
// Slowest but always shows current data
// Best for: Real-time data like stock prices, live comments, etc.

// Disable caching - page is always fresh
export const dynamic = 'force-dynamic';

import { query } from '@/lib/db';

export default async function DynamicStatsPage() {
  try {
    // Fetch fresh data on every request
    const startTime = Date.now();

    const result = await query(`
      SELECT 
        COUNT(*) as total_items,
        COALESCE(SUM(price), 0) as total_value,
        COALESCE(AVG(price), 0) as avg_price
      FROM items
    `);

    const data = result.rows[0];
    const fetchTime = Date.now() - startTime;

    const stats = {
      totalItems: parseInt(data.total_items || 0),
      totalValue: parseFloat(data.total_value || 0),
      avgPrice: parseFloat(data.avg_price || 0),
      fetchedAt: new Date().toLocaleTimeString(),
      fetchTimeMs: fetchTime,
    };

    return (
      <main className="p-8 max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-2">Live Stats (Dynamic)</h1>
        <p className="text-gray-600 mb-8 text-sm">
          Always fresh | Fetched at {stats.fetchedAt} ({stats.fetchTimeMs}ms)
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Total Items */}
          <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-6">
            <h2 className="text-sm font-semibold text-gray-600 mb-2">Total Items</h2>
            <p className="text-4xl font-bold text-indigo-600">{stats.totalItems}</p>
            <p className="text-xs text-gray-500 mt-2">Real-time count</p>
          </div>

          {/* Total Value */}
          <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-6">
            <h2 className="text-sm font-semibold text-gray-600 mb-2">Total Value</h2>
            <p className="text-4xl font-bold text-emerald-600">${stats.totalValue.toFixed(2)}</p>
            <p className="text-xs text-gray-500 mt-2">Current inventory value</p>
          </div>

          {/* Average Price */}
          <div className="bg-rose-50 border border-rose-200 rounded-lg p-6">
            <h2 className="text-sm font-semibold text-gray-600 mb-2">Avg Price</h2>
            <p className="text-4xl font-bold text-rose-600">${stats.avgPrice.toFixed(2)}</p>
            <p className="text-xs text-gray-500 mt-2">Per item</p>
          </div>
        </div>

        {/* Explanation */}
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
          <p className="font-semibold text-red-900 mb-2">Dynamic Pages:</p>
          <ul className="text-sm text-red-800 space-y-1 list-disc list-inside">
            <li>Page is NOT cached - fetched fresh on every request</li>
            <li>Always shows current data from database</li>
            <li>Slower than SSG/ISR (but guaranteed fresh)</li>
            <li>Best for: real-time data like stock prices, live stats</li>
            <li>Use `force-dynamic` to disable caching</li>
          </ul>
        </div>

        {/* Performance Comparison */}
        <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="font-semibold text-blue-900 mb-4">Performance Comparison:</p>
          <table className="w-full text-sm text-black">
            <thead>
              <tr className="border-b border-blue-300">
                <th className="text-left py-2">Strategy</th>
                <th className="text-left py-2">Speed</th>
                <th className="text-left py-2">Data Freshness</th>
                <th className="text-left py-2">Best For</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-blue-200">
                <td className="py-2">SSG (Static)</td>
                <td>(Instant)</td>
                <td> (Old)</td>
                <td>Documentation, About pages</td>
              </tr>
              <tr className="border-b border-blue-200">
                <td className="py-2">ISR</td>
                <td> (Fast cache)</td>
                <td> (Updates periodically)</td>
                <td>Blog posts, Product pages</td>
              </tr>
              <tr>
                <td className="py-2">Dynamic</td>
                <td> (Slower)</td>
                <td> (Always fresh)</td>
                <td>Real-time stats, Live data</td>
              </tr>
            </tbody>
          </table>
        </div>
      </main>
    );
  } catch (error) {
    console.error('Stats error:', error);
    throw error;
  }
}
