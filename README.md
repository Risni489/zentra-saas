# Zentra — new SaaS starter

A fresh React + Vite + Supabase foundation for the Zentra multi-store e-commerce SaaS.

## Included
- Responsive Zentra dashboard UI
- Supabase email/password sign-in and sign-up
- English / Tamil language switch
- Store creation screen
- Dashboard overview and recent order query
- Starter routes for products, orders, customers, billing, settings and help
- Cloudflare Pages-compatible Vite build

## 1. Configure Supabase
1. Copy `.env.example` to `.env`.
2. Set `VITE_SUPABASE_URL` to your Supabase project URL.
3. Set `VITE_SUPABASE_ANON_KEY` to your Supabase **publishable** key.
4. Do not put a service-role key, database password, or PayHere secret in this file.

The store page expects `stores.owner_id`, `stores.name`, and `stores.slug`. The dashboard reads `products.id` and `orders.id`, `orders.total_amount`, `orders.status`, `orders.created_at`. Confirm your existing database columns and RLS policies match before using these screens with real customer data.

## 2. Run locally
```bash
npm install
npm run dev
```

## 3. Build for Cloudflare Pages
```bash
npm run build
```
Cloudflare Pages settings:
- Build command: `npm run build`
- Build output directory: `dist`
- Framework preset: `Vite`

Add the same environment variables in Cloudflare Pages → Settings → Environment variables, for both Preview and Production as appropriate. Redeploy after changing variables.

## Important launch checklist
This is a new application foundation, not a claim that the SaaS is production-ready. Before accepting real customers or payments, implement and test:
- Tenant-scoped RLS for every table and server-side validation
- Merchant/customer/admin roles and authorization
- Secure public storefront and checkout flows
- Server-side PayHere payment creation and verified webhook handling
- Subscription lifecycle, renewals, plan limits and access enforcement
- Product image storage, transactional email, audit logs and backups
- Custom-domain verification, tenant routing, privacy policy and terms

Never expose Supabase service-role credentials or PayHere secrets in browser code.
