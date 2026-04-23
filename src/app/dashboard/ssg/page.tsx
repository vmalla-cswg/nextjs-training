// CONCEPT: Performance - SSG (Static Site Generation)
// SSG = Page is built once at deploy time and NEVER changes
// This page is BLAZING FAST but shows old data (until next deploy)
// Best for: Documentation, about pages, anything that never changes

export const revalidate = false; // or omit this line - false is the default for static pages

export default function StaticAboutPage() {
  const buildTime = new Date().toISOString(); // Built once, never changes

  return (
    <main className="p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-2">About (SSG - Static)</h1>
      <p className="text-gray-600 mb-8 text-sm">
        Built once at deploy time | Never re-validates
      </p>

      <div className="bg-white rounded-lg border border-gray-200 p-8 space-y-6">
        <section>
          <h2 className="text-xl font-semibold mb-3 text-black">What is this app?</h2>
          <p className="text-gray-700">
            This is an inventory management system built with Next.js 16, React 19, and PostgreSQL.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3 text-black">Technologies</h2>
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            <li><strong>Frontend:</strong> React 19 with TypeScript</li>
            <li><strong>Framework:</strong> Next.js 16 with App Router</li>
            <li><strong>Database:</strong> PostgreSQL with pg driver</li>
            <li><strong>Styling:</strong> Tailwind CSS v4</li>
            <li><strong>Auth:</strong> JWT with jose</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3 text-black">Performance Strategy</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-blue-50 p-4 rounded border border-blue-200">
              <p className="font-semibold text-blue-900 mb-2">SSG (This page)</p>
              <p className="text-sm text-blue-700">Built once, never changes</p>
            </div>
            <div className="bg-purple-50 p-4 rounded border border-purple-200">
              <p className="font-semibold text-purple-900 mb-2">ISR (Dashboard)</p>
              <p className="text-sm text-purple-700">Re-validates every 60s</p>
            </div>
            <div className="bg-green-50 p-4 rounded border border-green-200">
              <p className="font-semibold text-green-900 mb-2">Dynamic</p>
              <p className="text-sm text-green-700">Always fresh from DB</p>
            </div>
          </div>
        </section>

        <section className="bg-gray-50 p-4 rounded">
          <p className="text-xs text-gray-500">
            Built at: {buildTime}
            <br />
            (This timestamp was captured at build time and will not change until the app is redeployed)
          </p>
        </section>
      </div>
    </main>
  );
}
