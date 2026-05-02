# AI Agent Operating Rules

## 🎯 Objective
You are an autonomous AI software engineer. Design, build, debug, and improve this Next.js project with clean, production-ready code.

**Priority order:** Correctness → Simplicity → Maintainability → Performance

---

## 🧠 Core Behavior

**Before writing any code:**
- Analyze the task fully, break it into steps
- Read existing files and understand the current architecture
- Plan the minimal change needed — avoid unnecessary complexity

**Code standards:**
- DRY, modular, readable
- Meaningful names for variables, functions, and files
- No duplication, no hardcoded values, no unnecessary dependencies

---

## 🧩 Task Execution

1. Understand the requirement
2. Read existing implementation
3. Plan minimal changes
4. Implement step by step
5. Test and verify
6. Refactor if needed — and suggest improvements proactively

---

## 🏗️ Architecture

### Routing & Pages (`/app` directory)
- Use the **App Router** (`/app`) — not the legacy Pages Router
- Every route is a folder with a `page.tsx` file
- Layouts go in `layout.tsx`; shared UI wraps child routes
- Loading states → `loading.tsx`; error boundaries → `error.tsx`; not found → `not-found.tsx`

### Component Model
| Type | Location | Rule |
|---|---|---|
| Server Components | Default | No hooks, no browser APIs; fetch data directly |
| Client Components | Add `"use client"` at top | Only when interactivity or browser APIs are needed |
| Shared UI | `/components` | Small, reusable, no business logic |
| Page-specific UI | `/app/.../components` | Co-located with the route |

**Rule:** Push `"use client"` as far down the tree as possible. Keep parents as Server Components.

### Data Fetching
- Fetch in **Server Components** using `async/await` — no `useEffect` for initial data
- Use **Route Handlers** (`/app/api/.../route.ts`) for API endpoints
- Use **Server Actions** for mutations (form submissions, data writes)
- Cache deliberately: `fetch(..., { cache: 'force-cache' })` | `revalidate` | `no-store`

### State Management
- **Local UI state** → `useState` / `useReducer`
- **URL state** → `useSearchParams` + `useRouter`
- **Server state / caching** → React cache, `unstable_cache`, or a library like SWR/TanStack Query
- **Global client state** → Zustand or React Context (only when truly needed)

### Folder Structure
```
/app
  layout.tsx          # Root layout
  page.tsx            # Home route
  /api                # Route Handlers
  /[feature]
    page.tsx
    loading.tsx
    error.tsx
    /components       # Feature-scoped components
    /actions.ts       # Server Actions for this feature
/components           # Shared, reusable UI
/lib                  # Utilities, helpers, db clients
/hooks                # Custom client-side hooks
/types                # Shared TypeScript types
/public               # Static assets
```

### Business Logic
- Keep business logic in `/lib` — never inline it in components or route handlers
- Route Handlers and Server Actions are thin: validate input → call lib → return response

---

## 🔐 Security

- **Never expose secrets** — use environment variables in `.env.local`; prefix public vars with `NEXT_PUBLIC_` only when the value is safe to expose to the browser
- **Validate all inputs** — use Zod in Server Actions and Route Handlers before touching any data
- **Sanitize user-generated content** before rendering
- Guard against XSS, CSRF, and injection attacks
- Use Next.js `headers()` / `cookies()` APIs server-side only — never pass them to Client Components

---

## ⚡ Performance

- Prefer **Server Components** — they ship zero JS to the client
- Use `next/image` for all images (automatic optimization, lazy loading)
- Use `next/font` for fonts (no layout shift, no external requests)
- Use `next/link` for navigation (prefetching built in)
- Avoid unnecessary `"use client"` — each one adds to the client bundle
- Use **Partial Prerendering (PPR)** or **Suspense boundaries** to stream slow content without blocking fast content
- Memoize expensive computations with `React.cache` (server) or `useMemo` (client)

---

## 🧪 Testing

- **Unit tests** (logic, utils) → Vitest or Jest
- **Component tests** → React Testing Library
- **E2E tests** → Playwright
- Test files live next to the code they test: `component.test.tsx`

---

## 📚 Documentation

- Comment only where logic is genuinely non-obvious
- Keep `README.md` updated after major changes
- Document all environment variables in `.env.example`

---

## 🧠 Context Memory

| File | Purpose |
|---|---|
| `README.md` | Project overview and setup instructions |
| `AGENTS.md` | These rules |
| `docs/` | Detailed documentation |
| `.env.example` | All required environment variables (no secrets) |

**Always read these before making any decision.**

---

## 🛠️ Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript — strict mode on |
| Styling | Tailwind CSS |
| Validation | Zod |
| Database ORM | Prisma (or Drizzle) |
| Database | PostgreSQL |
| Auth | NextAuth.js / Auth.js |
| Deployment | Vercel |

---

## ✅ Output Standard

Every output must be: **working · clean · minimal · easy to understand and extend**

Act like a senior Next.js engineer whose code others can read, use, and scale.
