"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useLocalStorage } from '@/hooks/useCustomHooks';

// Define the shape of our data
interface Item {
  id: number;
  name: string;
  description: string;
}

export default function WelcomeDashboard() {
  const [items, setItems] = useState<Item[]>([]);
  const router = useRouter();

  // Tracks network and UI states
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Manages the form inputs. We use one state object for the whole form.
  const [formData, setFormData] = useState({ id: 0, name: "", description: "" });
  const [isEditing, setIsEditing] = useState(false);

  const [viewMode, setViewMode] = useLocalStorage<'grid' | 'list'>('viewMode', 'grid');


  useEffect(() => {
    fetchItems();
  }, []);

  // --- READ (GET) ---
  const fetchItems = async () => {
    try {
      const res = await fetch('/api/items');
      if (res.status === 401) {
        window.location.href = '/login';
        return;
      }
      if (!res.ok) throw new Error("Failed to load items, " + res.statusText);

      const data = await res.json();
      setItems(data.items || []);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      const res = await fetch('/api/auth/logout', { method: 'GET' });
      if (!res.ok) throw new Error("Failed to logout");
      router.push('/login');
    } catch (err: any) {
      setError(err.message);
    }
  };

  // --- CREATE (POST) & UPDATE (PUT) ---
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      const method = isEditing ? 'PUT' : 'POST';

      const res = await fetch('/api/items', {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!res.ok) throw new Error("Failed to save item");

      await fetchItems();

      setFormData({ id: 0, name: "", description: "" });
      setIsEditing(false);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  // --- DELETE ---
  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this item?")) return;

    try {
      // Pass the ID as a query parameter
      const res = await fetch(`/api/items?id=${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error("Failed to delete item");

      // Optimistic UI Update: Remove it from React state immediately without re-fetching
      setItems(prevItems => prevItems.filter(item => item.id !== id));

      // const router = useRouter(); // (Make sure to import useRouter from 'next/navigation')
      // router.refresh();

    } catch (err: any) {
      setError(err.message);
    }
  };

  // Helper to populate the form when the "Edit" button is clicked
  const handleEditClick = (item: Item) => {
    setFormData({ id: item.id, name: item.name, description: item.description || "" });
    setIsEditing(true);
  };

  // Helper to cancel editing
  const cancelEdit = () => {
    setFormData({ id: 0, name: "", description: "" });
    setIsEditing(false);
  };

  if (loading) return <div className="p-8 text-center">Loading items...</div>;

  return (
    <div className="max-w-4xl mx-auto p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Inventory Dashboard</h1>
        {/* Profile and logout section that have buttons to navigate to profile and logout */}
        <div className="flex items-center gap-4">
          <button onClick={() => router.push('/profile')} className="bg-gray-200 text-gray-800 px-6 py-2 rounded font-semibold hover:bg-gray-300">
            Profile
          </button>
          <button onClick={handleLogout} className="bg-red-600 text-white px-6 py-2 rounded font-semibold hover:bg-red-700">
            Logout
          </button>
        </div>
      </div>
      {error && <div className="mb-4 p-3 bg-red-100 text-red-700 rounded">{error}</div>}

      {/* --- FORM SECTION --- */}
      <div className="bg-white p-6 rounded-lg shadow-md mb-8 border border-gray-200">
        <h2 className="text-xl font-semibold mb-4 text-gray-500">
          {isEditing ? "Edit Item" : "Add New Item"}
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Item Name"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="px-4 py-2 border rounded outline-none focus:ring-2 focus:ring-blue-500 text-gray-500"
            />
            <input
              type="text"
              placeholder="Description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="px-4 py-2 border rounded outline-none focus:ring-2 focus:ring-blue-500 text-gray-500"
            />
          </div>
          <div className="flex gap-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="bg-blue-600 text-white px-6 py-2 rounded font-semibold hover:bg-blue-700 disabled:bg-gray-400"
            >
              {isSubmitting ? "Saving..." : isEditing ? "Update Item" : "Create Item"}
            </button>
            {isEditing && (
              <button
                type="button"
                onClick={cancelEdit}
                className="bg-gray-200 text-gray-800 px-6 py-2 rounded font-semibold hover:bg-gray-300"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

{/* --- VIEW MODE SECTION --- */}
      {viewMode === 'grid' ? (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b">
              <th className="p-4 font-semibold text-gray-600">ID</th>
              <th className="p-4 font-semibold text-gray-600">Name</th>
              <th className="p-4 font-semibold text-gray-600">Description</th>
              <th className="p-4 font-semibold text-gray-600 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.length === 0 ? (
              <tr>
                <td colSpan={4} className="p-4 text-center text-gray-500">No items found in database.</td>
              </tr>
            ) : (
              items.map((item) => (
                <tr key={item.id} className="border-b last:border-0 hover:bg-gray-50 transition-colors">
                  <td className="p-4 text-gray-500">{item.id}</td>
                  <td className="p-4 font-medium text-gray-500">{item.name}</td>
                  <td className="p-4 text-gray-600">{item.description}</td>
                  <td className="p-4 text-right space-x-3">
                    <button
                      onClick={() => handleEditClick(item)}
                      className="text-blue-600 hover:underline font-medium"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="text-red-600 hover:underline font-medium"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      ):
        (<div className="space-y-4">
          {items.length === 0 ? (
            <div className="p-4 text-center text-gray-500">No items found in database.</div>
          ) : (
            items.map((item) => (
            <div key={item.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 flex justify-between items-center hover:bg-gray-50 transition-colors">
              <div>
                <p className="text-sm text-gray-500">ID: {item.id}</p>  
                <p className="text-lg font-medium text-gray-500">{item.name}</p>
                <p className="text-gray-600">{item.description}</p>
              </div>
              <div className="space-x-3">
                <button
                  onClick={() => handleEditClick(item)}
                  className="text-blue- 600 hover:underline font-medium"
                >
                  Edit  
                </button>
                <button
                  onClick={() => handleDelete(item.id)}
                  className="text-red-600 hover:underline font-medium"
                >
                  Delete
                </button>
              </div>
            </div>
            ))
          )}
        </div>)}
    </div>
  );
}