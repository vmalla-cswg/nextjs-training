// ✅ CONCEPT 3: Error Boundaries
// This file is automatically shown if a Server Component throws an error
// Catches errors like database connection failures, query errors, etc.
// Place this in the same folder as page.tsx

'use client'; // Error components must be Client Components

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
  return (
    <main className="p-8 max-w-4xl mx-auto">
      <div className="bg-red-50 border border-red-200 rounded-lg p-8">
        {/* Error icon and title */}
        <div className="flex items-center gap-3 mb-4">
          <span className="text-3xl">⚠️</span>
          <h1 className="text-2xl font-bold text-red-700">Something went wrong!</h1>
        </div>

        {/* Error message */}
        <p className="text-gray-700 mb-4">
          We encountered an error while loading the inventory. This might be a database connection issue.
        </p>

        {/* Debug info (in development only) */}
        {process.env.NODE_ENV === 'development' && (
          <details className="bg-white rounded p-4 mb-6 text-sm text-gray-600 cursor-pointer">
            <summary className="font-semibold mb-2">Error Details (Dev Only)</summary>
            <pre className="overflow-auto text-xs">{error.message}</pre>
            {error.digest && (
              <p className="mt-2 text-xs text-gray-500">Digest: {error.digest}</p>
            )}
          </details>
        )}

        {/* Action buttons */}
        <div className="flex gap-4">
          <button
            onClick={() => reset()}
            className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 font-semibold"
          >
            Try Again
          </button>

          <button
            onClick={() => window.location.href = '/welcome'}
            className="px-6 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 font-semibold"
          >
            Go Home
          </button>
        </div>
      </div>
    </main>
  );
}
