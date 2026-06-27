# Fanily CRM

A full-stack operations CRM built for small manufacturing and product businesses. Manage orders, clients, vendors, products, production tracking, invoices, proforma quotes, and a built-in AI assistant — all in one place.

## Tech Stack

- **Frontend:** Next.js 14 (App Router, TypeScript), Tailwind CSS
- **Database:** PostgreSQL via [Supabase](https://supabase.com)
- **ORM:** Prisma
- **Auth:** Supabase Auth
- **Storage:** Supabase Storage
- **AI Assistant:** Claude (Anthropic) via a Railway-hosted agent server
- **Hosting:** Vercel (recommended)

## Features

- **Dashboard** — Revenue, orders, and client analytics with period filters (month / quarter / FY / all time)
- **Orders** — Full CRUD with per-order flags, cost tracking, and GST
- **Production Kanban** — Drag-and-drop board: Design → Sampling → Production → QC → Dispatch → Delivered
- **Clients & Vendors** — Full CRUD with GSTIN, stats, and segment tracking
- **Products** — Catalog with HSN codes and GST rates
- **Assets** — File links and storage
- **Quotes / Proforma** — Searchable client dropdown, multi-line products, live margin estimate, saved proforma log
- **GST Invoice** — Print-ready tax invoice with multi-rate CGST/SGST breakdown
- **Harvey AI** — In-app Claude-powered assistant for order lookups, client queries, and revenue questions
- **Admin** — User management with per-user section and Harvey AI permissions

---

## Setup

### 1. Clone and install

```bash
git clone <your-repo-url>
cd fanily-crm
npm install
```

### 2. Create a Supabase project

1. Go to [supabase.com](https://supabase.com) and create a new project
2. Go to **Settings → API** and copy:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon / public key** → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - **service_role key** → `SUPABASE_SERVICE_ROLE_KEY`
3. Go to **Settings → Database → Connection string → URI**:
   - Transaction mode (port 6543) → `DATABASE_URL`
   - Session mode (port 5432) → `DIRECT_URL`

### 3. Configure environment variables

Fill in `.env.local` with your values:

```
NEXT_PUBLIC_SUPABASE_URL=https://[your-project-ref].supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

Also update `.env` (used by Prisma CLI for schema pushes):

```
DATABASE_URL="postgresql://postgres.[ref]:[password]@..."
DIRECT_URL="postgresql://postgres.[ref]:[password]@..."
```

### 4. Push the database schema

```bash
npx prisma db push
```

This creates all tables. No migration files — the schema is the source of truth.

### 5. Configure your company details

Edit [`src/lib/company.ts`](src/lib/company.ts) with your business information:

```ts
export const COMPANY = {
  name: "YOUR COMPANY NAME",
  address: "Your registered address",
  gstin: "YOUR_GSTIN",
  email: "info@yourcompany.com",
  phone: "+91 XXXXX XXXXX",
  authorizedSignatory: "Authorized Signatory Name",
  bank: {
    name: "Your Bank Name",
    branch: "Your Branch",
    accountHolder: "YOUR COMPANY NAME",
    accountNumber: "XXXXXXXXXXXX",
    ifsc: "XXXXNNNNNN",
    type: "Current",
  },
};
```

These values populate all invoices and proforma documents automatically.

### 6. Add your logo

Replace `public/logo.png` with your company logo. Recommended size: ~300×96px, transparent background PNG.

### 7. Add a UPI QR code (optional)

Replace `public/upi-qr.png` with your own UPI QR code. It appears on proforma documents in the bank details section.

### 8. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 9. Deploy to Vercel

```bash
npx vercel
```

Add all environment variables from `.env.local` in the Vercel project settings.

---

## Harvey AI Assistant (optional)

Harvey is an in-app AI assistant powered by Claude. To enable it:

1. Get an [Anthropic API key](https://console.anthropic.com)
2. Set `ANTHROPIC_API_KEY` in your environment
3. Optionally deploy `agent-server.ts` to Railway and set `RAILWAY_AGENT_URL`

Harvey can be toggled per-user from the **Admin** page.

To customize Harvey's persona or business context, edit [`src/lib/agent/system-prompt.ts`](src/lib/agent/system-prompt.ts).

---

## Customization Reference

| What | Where |
|------|-------|
| Company details (invoice, proforma) | `src/lib/company.ts` |
| Brand colors | `src/lib/tokens.ts` |
| Logo | `public/logo.png` |
| UPI QR code | `public/upi-qr.png` |
| Harvey system prompt | `src/lib/agent/system-prompt.ts` |
| App title / meta | `src/app/layout.tsx` |
| Database schema | `prisma/schema.prisma` → `npx prisma db push` |

---

## License

MIT — use freely in personal or commercial projects.
