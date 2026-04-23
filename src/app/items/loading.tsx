// ✅ CONCEPT 3: Loading Boundaries
// This file is automatically shown while Server Components are fetching data
// You don't need useState or useEffect - Next.js handles the transition!
// Place this in the same folder as page.tsx

export default function Loading() {
  return (
    <main className="p-8 max-w-4xl mx-auto">
      {/* Skeleton header */}
      <div className="mb-6 h-10 bg-gray-200 rounded w-1/3 animate-pulse" />

      {/* Skeleton filters */}
      <div className="flex flex-col gap-4 md:flex-row mb-8">
        <div className="flex-1 h-10 bg-gray-200 rounded animate-pulse" />
        <div className="w-32 h-10 bg-gray-200 rounded animate-pulse" />
      </div>

      {/* Skeleton items grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[...Array(4)].map((_, i) => (
          <div
            key={i}
            className="p-4 border border-gray-200 rounded-lg"
          >
            <div className="h-6 bg-gray-200 rounded w-2/3 animate-pulse" />
            <div className="h-4 bg-gray-100 rounded w-full mt-2 animate-pulse" />
            <div className="h-4 bg-gray-100 rounded w-1/2 mt-2 animate-pulse" />
            <div className="h-8 bg-gray-200 rounded w-1/3 mt-4 animate-pulse" />
          </div>
        ))}
      </div>
    </main>
  );
}
