// ✅ CONCEPT 4: Custom Hook Usage Example
// This Client Component demonstrates using custom hooks for authentication

'use client';

import { useAuth } from '@/hooks/useAuth';
import { useLocalStorage } from '@/hooks/useCustomHooks';

export default function ProfileExamplePage() {
  const { user, loading, error } = useAuth();
  const [viewMode, setViewMode] = useLocalStorage<'grid' | 'list'>('viewMode', 'grid');

  return (
    <main className="p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Profile</h1>

      {/* Loading state */}
      {loading && (
        <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-blue-700">🔄 Loading authentication...</p>
        </div>
      )}

      {/* Error state */}
      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg mb-6">
          <p className="text-red-700"> {error}</p>
        </div>
      )}

      {/* Authenticated user content */}
      {!loading && user && (
        <div className="space-y-6">
          {/* User card */}
          <div className="bg-white rounded-lg border border-gray-200 p-6 text-black">
            <h2 className="text-xl font-semibold mb-4">Account Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600">Name</p>
                <p className="text-lg font-semibold">{user.name || 'Not set'}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Email</p>
                <p className="text-lg font-semibold">{user.email}</p>
              </div>
            </div>
          </div>

          {/* Settings */}
          <div className="bg-white rounded-lg border border-gray-200 p-6 text-black">
            <h2 className="text-xl font-semibold mb-4">Settings</h2>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-semibold text-gray-700 block mb-2">
                  View Mode (stored in localStorage):
                </label>
                <select
                  value={viewMode}
                  onChange={(e) => setViewMode(e.target.value as 'grid' | 'list')}
                  className="px-4 py-2 border border-gray-300 rounded-lg"
                >
                  <option value="grid">Grid View</option>
                  <option value="list">List View</option>
                </select>
                <p className="text-xs text-gray-500 mt-2">
                  Your preference is saved and persists across browser sessions!
                </p>
              </div>
            </div>
          </div>

          {/* Info box */}
          <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
            <p className="font-semibold text-green-900 mb-2">Custom Hooks in Action:</p>
            <ul className="text-sm text-green-800 space-y-1 list-disc list-inside">
              <li><code className="bg-white px-1 rounded">useAuth()</code> - Fetches user authentication status</li>
              <li><code className="bg-white px-1 rounded">useLocalStorage()</code> - Persists your view preference</li>
              <li>Both hooks encapsulate complex logic into simple, reusable functions</li>
              <li>Components stay clean and focused on rendering</li>
            </ul>
          </div>
        </div>
      )}

      {/* Not authenticated */}
      {!loading && !user && (
        <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <p className="text-yellow-700">
            Not authenticated. Please <a href="/login" className="font-semibold hover:underline">log in</a>.
          </p>
        </div>
      )}
    </main>
  );
}
