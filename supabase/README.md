# CHOP Supabase setup

This folder contains the initial database migration for the CHOP website and control room.

## What the migration creates

- Staff profiles and roles (admin, editor, support)
- Business settings (contact, opening hours, delivery fees and areas)
- Hero slides, menu categories/items, specials, posts and configurable site sections
- Customer orders, order line items and staff conversation notes
- Content approval queue and activity logs
- Public chop-media image bucket with staff-only uploads
- Row Level Security (RLS) policies on all application tables
- A single public order-intake RPC used by the checkout
- Initial CHOP menu, specials and hero content so the current site is not replaced by an empty database

## Apply the database migration

1. Sign in to the Supabase Dashboard for the CHOP project.
2. Open **SQL Editor** and create a new query.
3. Copy the complete contents of migrations/001_chop_platform.sql into the editor.
4. Run it once and confirm that it completes without an error.

The publishable key configured in supabase-config.js is for the browser. It cannot run privileged schema changes, and it must never be replaced with a secret/service-role key in frontend code.

## Create the first dashboard administrator

1. In Supabase, open **Authentication → Users** and create an account for the CHOP owner/admin.
2. Copy that user's UUID.
3. In SQL Editor, run this statement with the real UUID:

\`\`\`sql
update public.profiles
set role = 'admin'
where id = 'PASTE_AUTH_USER_UUID_HERE';
\`\`\`

4. Open /admin.html on the CHOP website and sign in with that account.

New Auth users are created with the least-privilege customer role. Promote only trusted staff. Use editor for menu/content management and support for order handling. Only an admin can change business settings or approve/reject content.

## Orders

The public checkout calls create_public_order, which saves an order and its item snapshots in one database transaction before opening WhatsApp. Customers still need to press **Send** in WhatsApp. The dashboard can review orders, update their status, add internal notes and open a prefilled WhatsApp reply.

The stored item prices are the quote displayed at checkout. Staff should verify the order against the current menu before confirming payment. No online payment is taken by this migration.

## WhatsApp limitations

The dashboard's reply button opens a prefilled WhatsApp conversation; it does not send automatically. Receiving inbound WhatsApp messages inside the dashboard requires a WhatsApp Business Platform account, Meta app credentials and a secured webhook/Edge Function. Those credentials are intentionally not embedded in this website.

## Important deployment note

The migration must be applied in Supabase before the dashboard or database order capture can work. The storefront keeps its existing local fallback if the database is unavailable. The dashboard is at /admin.html. Keep the Supabase secret key, database password and any Meta access token on a trusted backend only.
