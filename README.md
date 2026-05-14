# Generic Table App

A production-ready Next.js application featuring a **reusable generic table component** with full localization (English + Arabic / LTR + RTL), built with TypeScript, Tailwind CSS, and shadcn/ui.

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Run the development server
npm run dev

# 3. Open in browser
open http://localhost:3000
```

The app redirects to `/employees` by default.

---

## Running Tests

```bash
# Run all tests
npm test

# Watch mode
npm run test:watch

# Coverage report
npm run test:coverage
```

---

## Running Server

npm run server

## Pages

| Route | Feature |
|---|---|
| `/employees` | Table with **row selection** (checkboxes, bulk actions) |
| `/products` | Table with **expandable rows** (variants, description) |

---

## Project Structure

```
src/
├── app/
│   ├── [local]/
│   │   ├── layout.tsx  
│   │   └── page.tsx             # Main page
│   ├── error.tsx                # React error boundary
│   └── globals.css              # Tailwind + CSS variables
├── components/
│   ├── table/
│   │   ├── reusable-table.tsx   # ★ Core generic table component
│   │   ├── toolbar.tsx          # Search + filters
│   │   └── pagination.tsx       # Pagination controls
│   ├── ui/                      # shadcn/ui components
│   ├── LanguageSwitcher.tsx     # EN/AR switcher
│   └── Navigation.tsx           # App nav bar
├── i18n/
│   ├── navigation.ts            # Localized navigation helpers (useRouter, usePathname, redirect)
│   ├── request.ts               # Server-side localization configuration (loads translations per locale)
│   ├── routing.ts               # Core routing definitions (supported locales, default locale, path prefixes)
├── locales/
│   ├── en.ts                    # English strings
│   └── ar.ts                    # Arabic strings
├── lib/
│   ├── mockData.ts              # 25 employees + 15 products
│   ├── api.ts                   # Data API
│   └── utils.ts                 # cn
├── types/
│   └── index.ts                 # All TypeScript types
└── __tests__/
    ├── GenericTable.test.tsx
    ├── TableToolbar.test.tsx
    ├── TablePagination.test.tsx
    ├── ErrorBoundary.test.tsx
    ├── apiLogic.test.ts
    ├── mockData.test.ts
    ├── i18n.test.ts
    └── utils.test.ts
```

## Mock Data

All mock data lives in `src/lib/mockData.ts` and is the authoritative source for the API routes. The same file is exported for tests.

### Employees (25 records)

| Field | Type | Notes |
|---|---|---|
| `id` | number | Unique |
| `name` | string | Full name |
| `email` | string | |
| `department` | string | Engineering, Design, Marketing, Sales, HR, Finance, Operations |
| `role` | string | Job title |
| `status` | `"active" \| "inactive" \| "on_leave"` | |
| `salary` | number | USD |
| `joinDate` | string | ISO date |
| `location` | string | City |

### Products (15 records)

| Field | Type | Notes |
|---|---|---|
| `id` | number | Unique |
| `name` | string | |
| `category` | string | Electronics, Furniture, Storage, Lighting, Smart Home |
| `brand` | string | |
| `status` | `"in_stock" \| "out_of_stock" \| "discontinued"` | |
| `price` | number | USD |
| `rating` | number | 0–5 |
| `reviewCount` | number | |
| `description` | string | |
| `variants` | `ProductVariant[]` | SKU, color, size, stock, price |

---

## Localization Details

- **English** (`/en`): LTR, `en-US` number/date formatting
- **Arabic** (`/ar`): RTL, `ar-SA` number/date formatting, Arabic script UI strings
- Language preference persisted to `localStorage`
- `document.dir` and `document.lang` updated on switch
- All spacing/alignment uses CSS logical properties

---

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript** (strict mode)
- **Tailwind CSS** + CSS logical properties for RTL
- **shadcn/ui** (Radix UI primitives)
- **Jest** + **React Testing Library**
