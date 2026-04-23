// ✅ CONCEPTS GUIDE - Implementation Summary
// This file provides navigation to all example implementations

// ════════════════════════════════════════════════════════════════
// 📚 NEXT.JS 15+ CONCEPTS - Implementation Guide
// ════════════════════════════════════════════════════════════════

// 🎯 CONCEPT 1: Server Components vs. Client Components
// ─────────────────────────────────────────────────────────────────
// File: src/app/items/page.tsx (Server Component)
//       src/app/items/ItemClientList.tsx (Client Component)
//
// Key Points:
// • Server Components: No 'use client' - runs on server
//   - Fetch data directly from DB (fast, secure)
//   - Great for SEO
// • Client Components: Use 'use client' directive
//   - Handles interactivity (state, hooks, events)
//   - Receives pre-fetched data from Server Component
//
// Pattern:
//   1. Fetch data in Server Component
//   2. Pass data to Client Component as props
//   3. Client Component handles filtering, sorting, etc.


// 🌍 CONCEPT 2: Dynamic Routing & Folder Names
// ─────────────────────────────────────────────────────────────────
// File: src/app/items/[id]/page.tsx
//
// Key Points:
// • Folder names with [brackets] = dynamic routes
// • [id] acts as a variable (e.g., /items/42)
// • In Next.js 16+, params is a Promise - await it!
// • URL → /items/123 → params.id = "123"
//
// Usage:
//   export default async function ItemDetailPage({ params }) {
//     const { id } = await params; // ⚠️ Must await!
//     const item = await query('SELECT * FROM items WHERE id = $1', [id]);
//   }


// ⏳ CONCEPT 3: Loading & Error Boundaries
// ─────────────────────────────────────────────────────────────────
// Files: src/app/items/loading.tsx (Shown while Server Component fetches)
//        src/app/items/error.tsx (Shown if Server Component errors)
//
// Key Points:
// • Special files = automatic UI transitions
// • loading.tsx → UI during data fetch
// • error.tsx → UI if database/API fails
// • No more useState(loading) checks!
// • Place in same folder as page.tsx
//
// Benefits:
//   - Clean file structure
//   - Consistent UX patterns
//   - Fallback UI automatically managed


// 🔧 CONCEPT 4: Custom Hooks
// ─────────────────────────────────────────────────────────────────
// Files: src/hooks/useAuth.ts
//        src/hooks/useCustomHooks.ts (useLocalStorage, useFetch, etc.)
//        src/app/profile/page.tsx (Usage example)
//
// Key Points:
// • Hooks = JavaScript functions that use other hooks
// • Encapsulate repetitive logic
// • Keep components clean and testable
// • 'use client' required when using hooks
//
// Example Hooks:
//   - useAuth() → Check authentication status
//   - useLocalStorage() → Persist data to localStorage
//   - useFetch() → Encapsulate fetch logic
//   - useDebounce() → Delay value updates
//   - useAsync() → Handle async operations
//
// Usage Pattern:
//   export function useMyHook() {
//     const [state, setState] = useState(...);
//     useEffect(() => { /* logic */ }, []);
//     return { state, setState };
//   }
//
//   // In component:
//   const { state, setState } = useMyHook();


// ⚡ CONCEPT 5: Performance - SSG vs ISR vs Dynamic
// ─────────────────────────────────────────────────────────────────
// Files: src/app/dashboard/ssg/page.tsx (Static)
//        src/app/dashboard/isr/page.tsx (ISR)
//        src/app/dashboard/dynamic/page.tsx (Dynamic)
//
// STRATEGY 1: SSG (Static Site Generation)
// ─ export const revalidate = false;
// ─ Built once at deploy time
// ─ Never changes (until redeploy)
// ─ ⚡⚡⚡ Fastest (instant)
// ─ ❌ Old data
// ─ Best for: Docs, About pages
//
// STRATEGY 2: ISR (Incremental Static Regeneration)
// ─ export const revalidate = 60; // seconds
// ─ Built at deploy time
// ─ Re-validates every X seconds
// ─ ⚡⚡ Fast (cached), periodically fresh
// ─ ✅ Updates regularly
// ─ Best for: Blog posts, Product pages
//
// STRATEGY 3: Dynamic (Always Fresh)
// ─ export const dynamic = 'force-dynamic';
// ─ Fetched fresh on every request
// ─ ⚡ Slower but always current
// ─ ✅✅ Always fresh data
// ─ Best for: Real-time stats, Stock prices
//
// Comparison Table:
// ┌─────────┬──────────┬──────────────┬──────────────────────┐
// │Strategy │  Speed   │ Data Fresh   │ Best For             │
// ├─────────┼──────────┼──────────────┼──────────────────────┤
// │SSG      │ ⚡⚡⚡  │ ❌ (Old)    │ Static content       │
// │ISR      │ ⚡⚡    │ ✅ (Periodic)│ Blog, Products       │
// │Dynamic  │ ⚡      │ ✅✅ (Fresh) │ Real-time data       │
// └─────────┴──────────┴──────────────┴──────────────────────┘


// ════════════════════════════════════════════════════════════════
// 🗺️ NAVIGATION - Try These Pages
// ════════════════════════════════════════════════════════════════

// Server Components + Client Components:
//   http://localhost:3000/items
//   ↓ Shows: Inventory with search/filter (Client Component interactivity)

// Dynamic Routing:
//   http://localhost:3000/items/1
//   ↓ Shows: Single item details based on [id] parameter
//   ↓ Try: /items/2, /items/3, etc. (or any ID in your DB)

// Loading & Error Boundaries:
//   http://localhost:3000/items
//   ↓ Shows: loading.tsx while data fetches
//   ↓ If DB fails: error.tsx with recovery button

// Custom Hooks:
//   http://localhost:3000/profile
//   ↓ Shows: useAuth() + useLocalStorage() in action
//   ↓ Change view mode and refresh - preference persists!

// Performance Strategies:
//   http://localhost:3000/dashboard/ssg
//   ↓ Shows: Static page (built once, never changes)
//
//   http://localhost:3000/dashboard/isr
//   ↓ Shows: ISR page (cached but re-validates every 60s)
//
//   http://localhost:3000/dashboard/dynamic
//   ↓ Shows: Dynamic page (always fresh from DB)
//   ↓ Compares all three strategies


// ════════════════════════════════════════════════════════════════
// 🚀 QUICK START
// ════════════════════════════════════════════════════════════════

// 1. Set up environment variables (.env.local):
//    PGUSER=postgres
//    PGHOST=localhost
//    PGDATABASE=inventory
//    PGPASSWORD=yourpassword
//    PGPORT=5432

// 2. Create a test table (if not exists):
//    CREATE TABLE items (
//      id SERIAL PRIMARY KEY,
//      name VARCHAR(255) NOT NULL,
//      description TEXT,
//      price DECIMAL(10, 2),
//      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
//    );
//
//    INSERT INTO items (name, description, price) VALUES
//    ('Laptop', 'High-performance laptop', 1299.99),
//    ('Mouse', 'Wireless mouse', 29.99),
//    ('Keyboard', 'Mechanical keyboard', 149.99);

// 3. Run development server:
//    pnpm dev

// 4. Open browser:
//    http://localhost:3000/items


// ════════════════════════════════════════════════════════════════
// 💡 KEY TAKEAWAYS
// ════════════════════════════════════════════════════════════════

// ✅ Server Components (by default):
//   • Fetch data directly from DB
//   • No 'use client' needed
//   • Params are async promises
//   • Built-in error handling with error.tsx
//   • Loading state with loading.tsx

// ✅ Client Components (use 'use client'):
//   • Handle interactivity
//   • Receive data from Server Components
//   • Use hooks (useState, useEffect, etc.)
//   • More flexible UI patterns

// ✅ Performance Optimization:
//   • Choose ISR/SSG for better performance
//   • Use dynamic only for real-time data
//   • ISR is usually the sweet spot (fast + fresh)

// ✅ Custom Hooks:
//   • Encapsulate logic into reusable functions
//   • Keep components focused on rendering
//   • Easier to test and maintain
//   • Standard React patterns

// ✅ Folder-Based Routing:
//   • app/items/page.tsx → /items
//   • app/items/[id]/page.tsx → /items/42
//   • app/items/loading.tsx → Loading UI
//   • app/items/error.tsx → Error UI
//   • Intuitive file structure mirrors URL structure

export {};
