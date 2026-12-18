-- CHOP Supabase foundation
-- Run once in Supabase Dashboard > SQL Editor.
-- Public browser access is limited by RLS. Never add a secret/service key to the website.

create extension if not exists pgcrypto;

do $$ begin
  create type public.staff_role as enum ('admin','editor','support','customer');
exception when duplicate_object then null; end $$;
do $$ begin
  create type public.content_state as enum ('draft','pending','approved','rejected','published','archived');
exception when duplicate_object then null; end $$;
do $$ begin
  create type public.order_state as enum ('new','accepted','preparing','ready','out_for_delivery','completed','cancelled');
exception when duplicate_object then null; end $$;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  role public.staff_role not null default 'customer',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.is_chop_staff()
returns boolean language sql stable security definer set search_path = public
as $$ select exists (select 1 from public.profiles p where p.id = auth.uid() and p.role in ('admin','editor','support')) $$;

create or replace function public.is_chop_editor()
returns boolean language sql stable security definer set search_path = public
as $$ select exists (select 1 from public.profiles p where p.id = auth.uid() and p.role in ('admin','editor')) $$;

create or replace function public.is_chop_admin()
returns boolean language sql stable security definer set search_path = public
as $$ select exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin') $$;

create or replace function public.handle_new_chop_user()
returns trigger language plpgsql security definer set search_path = public
as $$
begin
  insert into public.profiles(id, display_name, role)
  values (new.id, coalesce(new.raw_user_meta_data->>'name', split_part(new.email,'@',1)), 'customer')
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created_chop on auth.users;
create trigger on_auth_user_created_chop after insert on auth.users
for each row execute procedure public.handle_new_chop_user();

create table if not exists public.site_settings (
  id integer primary key default 1 check (id = 1),
  business_name text not null default 'CHOP',
  tagline text not null default 'Taste the Vibe',
  whatsapp_number text not null default '233554611569',
  phone_number text not null default '0538325214',
  location text not null default 'Elmina, Ghana',
  delivery_areas text[] not null default array['Elmina','Cape Coast'],
  delivery_fee numeric(10,2) not null default 5 check (delivery_fee >= 0),
  free_delivery_threshold numeric(10,2) not null default 100 check (free_delivery_threshold >= 0),
  opening_hours jsonb not null default '{"monday_saturday":"08:00-23:00","sunday":"10:00-21:00"}'::jsonb,
  announcement text,
  updated_by uuid references auth.users(id) on delete set null,
  updated_at timestamptz not null default now()
);
insert into public.site_settings(id) values (1) on conflict (id) do nothing;

create table if not exists public.hero_slides (
  id uuid primary key default gen_random_uuid(),
  eyebrow text,
  title text not null,
  description text,
  image_url text,
  cta_label text default 'Explore the Menu',
  cta_url text default '#menu',
  sort_order integer not null default 0,
  is_active boolean not null default true,
  state public.content_state not null default 'draft',
  created_by uuid references auth.users(id) on delete set null,
  updated_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

create table if not exists public.menu_categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.menu_items (
  id uuid primary key default gen_random_uuid(),
  category_id uuid references public.menu_categories(id) on delete set null,
  item_key text unique,
  category_name text not null default 'Menu',
  name text not null,
  description text,
  price numeric(10,2) not null check (price >= 0),
  image_url text,
  is_available boolean not null default true,
  is_featured boolean not null default false,
  sort_order integer not null default 0,
  state public.content_state not null default 'approved',
  created_by uuid references auth.users(id) on delete set null,
  updated_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

create table if not exists public.deals (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  tagline text,
  description text,
  price numeric(10,2) not null check (price >= 0),
  original_price numeric(10,2) check (original_price is null or original_price >= price),
  image_url text,
  starts_at timestamptz,
  ends_at timestamptz,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  state public.content_state not null default 'approved',
  created_by uuid references auth.users(id) on delete set null,
  updated_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  excerpt text,
  body text,
  image_url text,
  state public.content_state not null default 'draft',
  published_at timestamptz,
  author_id uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.site_sections (
  id uuid primary key default gen_random_uuid(),
  section_key text not null unique,
  title text not null,
  section_type text not null default 'custom',
  content jsonb not null default '{}'::jsonb,
  is_enabled boolean not null default true,
  sort_order integer not null default 0,
  state public.content_state not null default 'approved',
  updated_by uuid references auth.users(id) on delete set null,
  updated_at timestamptz not null default now()
);

create table if not exists public.content_approvals (
  id uuid primary key default gen_random_uuid(),
  entity_type text not null check (entity_type in ('hero_slide','menu_item','deal','post','site_section')),
  entity_id uuid not null,
  requested_by uuid references auth.users(id) on delete set null,
  reviewed_by uuid references auth.users(id) on delete set null,
  state text not null default 'pending' check (state in ('pending','approved','rejected')),
  review_note text,
  requested_at timestamptz not null default now(),
  reviewed_at timestamptz
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number text not null unique,
  customer_name text not null,
  customer_phone text not null,
  customer_email text,
  order_mode text not null check (order_mode in ('pickup','delivery')),
  delivery_address text,
  delivery_area text,
  customer_notes text,
  subtotal numeric(10,2) not null check (subtotal >= 0),
  delivery_fee numeric(10,2) not null default 0 check (delivery_fee >= 0),
  total numeric(10,2) not null check (total >= 0),
  status public.order_state not null default 'new',
  payment_status text not null default 'pending' check (payment_status in ('pending','paid','refunded','not_required')),
  whatsapp_handoff_at timestamptz,
  staff_note text,
  assigned_to uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  item_name text not null,
  unit_price numeric(10,2) not null check (unit_price >= 0),
  quantity integer not null check (quantity between 1 and 99),
  line_total numeric(10,2) not null check (line_total >= 0)
);

create table if not exists public.order_messages (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  sender_type text not null check (sender_type in ('customer','staff')),
  sender_id uuid references auth.users(id) on delete set null,
  channel text not null default 'internal' check (channel in ('internal','whatsapp','email')),
  message text not null,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.activity_logs (
  id bigint generated always as identity primary key,
  actor_id uuid references auth.users(id) on delete set null,
  action text not null,
  entity_type text not null,
  entity_id text,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists orders_created_at_idx on public.orders(created_at desc);
create index if not exists orders_status_idx on public.orders(status);
create index if not exists order_messages_order_idx on public.order_messages(order_id, created_at);
create index if not exists activity_logs_created_at_idx on public.activity_logs(created_at desc);
create index if not exists menu_items_sort_idx on public.menu_items(sort_order, name);
create index if not exists deals_sort_idx on public.deals(sort_order, name);
create index if not exists hero_slides_sort_idx on public.hero_slides(sort_order);

-- Automatically maintain updated_at and write a lightweight audit trail.
create or replace function public.touch_updated_at()
returns trigger language plpgsql set search_path = public
as $$ begin new.updated_at = now(); return new; end $$;

do $$
declare t text;
begin
  foreach t in array array['profiles','site_settings','hero_slides','menu_categories','menu_items','deals','posts','site_sections','orders'] loop
    execute format('drop trigger if exists touch_updated_at on public.%I', t);
    execute format('create trigger touch_updated_at before update on public.%I for each row execute function public.touch_updated_at()', t);
  end loop;
end $$;

create or replace function public.log_chop_change()
returns trigger language plpgsql security definer set search_path = public
as $$
declare v_id text; v_action text;
begin
  v_id := coalesce(to_jsonb(new)->>'id', to_jsonb(old)->>'id');
  v_action := lower(tg_op);
  insert into public.activity_logs(actor_id, action, entity_type, entity_id, details)
  values (auth.uid(), v_action, tg_table_name, v_id,
    jsonb_build_object('changed_at', now(), 'operation', tg_op));
  if tg_op = 'DELETE' then return old; else return new; end if;
end $$;

do $$
declare t text;
begin
  foreach t in array array['site_settings','menu_categories','hero_slides','menu_items','deals','posts','site_sections','orders'] loop
    execute format('drop trigger if exists audit_chop_change on public.%I', t);
    execute format('create trigger audit_chop_change after insert or update or delete on public.%I for each row execute function public.log_chop_change()', t);
  end loop;
end $$;

-- One atomic public order intake. Prices are captured as a customer quote;
-- staff should verify the quote against the current menu before accepting payment.
create or replace function public.create_public_order(p_order jsonb)
returns jsonb language plpgsql security definer set search_path = public
as $$
declare
  v_order_id uuid;
  v_order_number text;
  v_name text := nullif(trim(p_order->>'customer_name'),'');
  v_phone text := nullif(trim(p_order->>'customer_phone'),'');
  v_email text := nullif(trim(p_order->>'customer_email'),'');
  v_mode text := coalesce(p_order->>'order_mode','delivery');
  v_address text := nullif(trim(p_order->>'delivery_address'),'');
  v_area text := nullif(trim(p_order->>'delivery_area'),'');
  v_notes text := nullif(trim(p_order->>'customer_notes'),'');
  v_item jsonb;
  v_item_name text;
  v_qty integer;
  v_price numeric(10,2);
  v_subtotal numeric(10,2) := 0;
  v_delivery numeric(10,2) := 0;
  v_threshold numeric(10,2) := 100;
  v_fee numeric(10,2) := 5;
  v_count integer := 0;
begin
  if p_order is null or jsonb_typeof(p_order) <> 'object' then raise exception 'Invalid order payload'; end if;
  if v_name is null or v_phone is null then raise exception 'Customer name and phone are required'; end if;
  if v_mode not in ('pickup','delivery') then raise exception 'Invalid order mode'; end if;
  if v_mode = 'delivery' and v_address is null then raise exception 'Delivery address is required'; end if;
  if p_order->'items' is null or jsonb_typeof(p_order->'items') <> 'array' or jsonb_array_length(p_order->'items') < 1 then
    raise exception 'At least one order item is required';
  end if;
  select delivery_fee, free_delivery_threshold into v_fee, v_threshold from public.site_settings where id = 1;
  v_fee := coalesce(v_fee,5); v_threshold := coalesce(v_threshold,100);

  for v_item in select value from jsonb_array_elements(p_order->'items') loop
    v_item_name := nullif(trim(v_item->>'name'),'');
    v_qty := (v_item->>'quantity')::integer;
    v_price := (v_item->>'unit_price')::numeric;
    if v_item_name is null or v_qty is null or v_price is null or v_qty < 1 or v_qty > 99 or v_price < 0 or v_price > 100000 then
      raise exception 'Invalid order item';
    end if;
    v_count := v_count + 1;
    if v_count > 40 then raise exception 'Too many different order items'; end if;
    v_subtotal := v_subtotal + (v_price * v_qty);
  end loop;

  if v_mode = 'delivery' and v_subtotal < v_threshold then v_delivery := v_fee; end if;
  v_order_number := 'CHOP-' || to_char(now(),'YYMMDD') || '-' || upper(substr(replace(gen_random_uuid()::text,'-',''),1,6));

  insert into public.orders(order_number,customer_name,customer_phone,customer_email,order_mode,
    delivery_address,delivery_area,customer_notes,subtotal,delivery_fee,total)
  values(v_order_number,v_name,v_phone,v_email,v_mode,v_address,v_area,v_notes,
    v_subtotal,v_delivery,v_subtotal+v_delivery)
  returning id into v_order_id;

  for v_item in select value from jsonb_array_elements(p_order->'items') loop
    v_item_name := trim(v_item->>'name');
    v_qty := (v_item->>'quantity')::integer;
    v_price := (v_item->>'unit_price')::numeric;
    insert into public.order_items(order_id,item_name,unit_price,quantity,line_total)
    values(v_order_id,v_item_name,v_price,v_qty,v_price*v_qty);
  end loop;

  insert into public.activity_logs(action,entity_type,entity_id,details)
  values('new_order','orders',v_order_id::text,jsonb_build_object('order_number',v_order_number,'source','website'));

  return jsonb_build_object('id',v_order_id,'order_number',v_order_number,'subtotal',v_subtotal,
    'delivery_fee',v_delivery,'total',v_subtotal+v_delivery,'status','new');
end;
$$;

revoke all on function public.create_public_order(jsonb) from public;
grant execute on function public.create_public_order(jsonb) to anon, authenticated;


-- Editors can submit drafts for approval, but only administrators can publish them.
create or replace function public.enforce_chop_approval()
returns trigger language plpgsql security definer set search_path = public
as $$
begin
  if auth.uid() is not null and not public.is_chop_admin() and new.state in ('approved','published') then
    raise exception 'Only a CHOP administrator can approve or publish content';
  end if;
  return new;
end $$;

do $$
declare t text;
begin
  foreach t in array array['hero_slides','menu_items','deals','posts','site_sections'] loop
    execute format('drop trigger if exists enforce_chop_approval on public.%I', t);
    execute format('create trigger enforce_chop_approval before insert or update on public.%I for each row execute function public.enforce_chop_approval()', t);
  end loop;
end $$;

-- Row Level Security on every application table.
alter table public.profiles enable row level security;
alter table public.site_settings enable row level security;
alter table public.hero_slides enable row level security;
alter table public.menu_categories enable row level security;
alter table public.menu_items enable row level security;
alter table public.deals enable row level security;
alter table public.posts enable row level security;
alter table public.site_sections enable row level security;
alter table public.content_approvals enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.order_messages enable row level security;
alter table public.activity_logs enable row level security;

drop policy if exists "profile self or admin read" on public.profiles;
create policy "profile self or admin read" on public.profiles for select to authenticated using (id = auth.uid() or public.is_chop_admin());
drop policy if exists "admin manages profiles" on public.profiles;
create policy "admin manages profiles" on public.profiles for all to authenticated using (public.is_chop_admin()) with check (public.is_chop_admin());

drop policy if exists "public reads settings" on public.site_settings;
create policy "public reads settings" on public.site_settings for select to anon, authenticated using (true);
drop policy if exists "admin edits settings" on public.site_settings;
create policy "admin edits settings" on public.site_settings for update to authenticated using (public.is_chop_admin()) with check (public.is_chop_admin());

drop policy if exists "public reads approved hero" on public.hero_slides;
create policy "public reads approved hero" on public.hero_slides for select to anon, authenticated using (state in ('approved','published'));
drop policy if exists "staff manages hero" on public.hero_slides;
create policy "staff manages hero" on public.hero_slides for all to authenticated using (public.is_chop_editor()) with check (public.is_chop_editor());

drop policy if exists "public reads active categories" on public.menu_categories;
create policy "public reads active categories" on public.menu_categories for select to anon, authenticated using (is_active);
drop policy if exists "editors manage categories" on public.menu_categories;
create policy "editors manage categories" on public.menu_categories for all to authenticated using (public.is_chop_editor()) with check (public.is_chop_editor());

drop policy if exists "public reads available menu" on public.menu_items;
create policy "public reads available menu" on public.menu_items for select to anon, authenticated using (state in ('approved','published'));
drop policy if exists "editors manage menu" on public.menu_items;
create policy "editors manage menu" on public.menu_items for all to authenticated using (public.is_chop_editor()) with check (public.is_chop_editor());

drop policy if exists "public reads current deals" on public.deals;
create policy "public reads current deals" on public.deals for select to anon, authenticated using (
  state in ('approved','published') and (starts_at is null or starts_at <= now()) and (ends_at is null or ends_at >= now())
);
drop policy if exists "editors manage deals" on public.deals;
create policy "editors manage deals" on public.deals for all to authenticated using (public.is_chop_editor()) with check (public.is_chop_editor());

drop policy if exists "public reads published posts" on public.posts;
create policy "public reads published posts" on public.posts for select to anon, authenticated using (state = 'published');
drop policy if exists "editors manage posts" on public.posts;
create policy "editors manage posts" on public.posts for all to authenticated using (public.is_chop_editor()) with check (public.is_chop_editor());

drop policy if exists "public reads enabled sections" on public.site_sections;
create policy "public reads enabled sections" on public.site_sections for select to anon, authenticated using (state in ('approved','published'));
drop policy if exists "editors manage sections" on public.site_sections;
create policy "editors manage sections" on public.site_sections for all to authenticated using (public.is_chop_editor()) with check (public.is_chop_editor());

drop policy if exists "staff reads approvals" on public.content_approvals;
create policy "staff reads approvals" on public.content_approvals for select to authenticated using (public.is_chop_staff());
drop policy if exists "editors request approvals" on public.content_approvals;
create policy "editors request approvals" on public.content_approvals for insert to authenticated with check (public.is_chop_editor());
drop policy if exists "admins review approvals" on public.content_approvals;
create policy "admins review approvals" on public.content_approvals for update to authenticated using (public.is_chop_admin()) with check (public.is_chop_admin());

drop policy if exists "staff reads orders" on public.orders;
create policy "staff reads orders" on public.orders for select to authenticated using (public.is_chop_staff());
drop policy if exists "staff updates orders" on public.orders;
create policy "staff updates orders" on public.orders for update to authenticated using (public.is_chop_staff()) with check (public.is_chop_staff());

drop policy if exists "staff reads order items" on public.order_items;
create policy "staff reads order items" on public.order_items for select to authenticated using (public.is_chop_staff());

drop policy if exists "staff manages order messages" on public.order_messages;
create policy "staff manages order messages" on public.order_messages for all to authenticated using (public.is_chop_staff()) with check (public.is_chop_staff());

drop policy if exists "admins read activity logs" on public.activity_logs;
create policy "admins read activity logs" on public.activity_logs for select to authenticated using (public.is_chop_admin());

grant select on public.site_settings, public.hero_slides, public.menu_categories, public.menu_items, public.deals, public.posts, public.site_sections to anon, authenticated;
grant select, update on public.profiles to authenticated;
grant select, insert, update, delete on public.hero_slides, public.menu_categories, public.menu_items, public.deals, public.posts, public.site_sections to authenticated;
grant select, insert, update on public.orders to authenticated;
grant select on public.order_items to authenticated;
grant select, insert, update, delete on public.order_messages to authenticated;
grant select on public.content_approvals, public.activity_logs to authenticated;
grant insert, update on public.content_approvals to authenticated;
grant usage, select on sequence public.activity_logs_id_seq to authenticated;

-- Media bucket for banners, menu photos and post artwork.
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values('chop-media','chop-media',true,10485760,array['image/jpeg','image/png','image/webp'])
on conflict (id) do update set public = true, file_size_limit = 10485760,
  allowed_mime_types = array['image/jpeg','image/png','image/webp'];

drop policy if exists "public reads CHOP media" on storage.objects;
create policy "public reads CHOP media" on storage.objects for select to anon, authenticated using (bucket_id = 'chop-media');
drop policy if exists "staff uploads CHOP media" on storage.objects;
create policy "staff uploads CHOP media" on storage.objects for insert to authenticated with check (bucket_id = 'chop-media' and public.is_chop_editor());
drop policy if exists "staff updates CHOP media" on storage.objects;
create policy "staff updates CHOP media" on storage.objects for update to authenticated using (bucket_id = 'chop-media' and public.is_chop_editor()) with check (bucket_id = 'chop-media' and public.is_chop_editor());
drop policy if exists "staff deletes CHOP media" on storage.objects;
create policy "staff deletes CHOP media" on storage.objects for delete to authenticated using (bucket_id = 'chop-media' and public.is_chop_editor());

-- Enable live order refresh for the admin panel when the publication exists.
do $$ begin
  if exists (select 1 from pg_publication where pubname = 'supabase_realtime') then
    if not exists (select 1 from pg_publication_tables where pubname='supabase_realtime' and schemaname='public' and tablename='orders') then
      alter publication supabase_realtime add table public.orders;
    end if;
    if not exists (select 1 from pg_publication_tables where pubname='supabase_realtime' and schemaname='public' and tablename='order_messages') then
      alter publication supabase_realtime add table public.order_messages;
    end if;
  end if;
end $$;

-- After creating your first admin in Authentication > Users, run:
-- update public.profiles set role = 'admin' where id = 'PASTE_AUTH_USER_UUID_HERE';


-- Seed the current CHOP storefront once so switching to database-backed content
-- does not replace the existing menu with an empty dashboard.
insert into public.menu_categories(name,slug,sort_order,is_active) values
 ('Rice Dishes','rice-dishes',1,true),('Traditional','traditional',2,true),
 ('Gari Specials','gari-specials',3,true),('Akyeke','akyeke',4,true),
 ('Snacks','snacks',5,true),('Drinks','drinks',6,true)
on conflict (slug) do nothing;

do $$
begin
  if not exists (select 1 from public.menu_items) then
    insert into public.menu_items(item_key,category_id,category_name,name,description,price,image_url,is_available,is_featured,sort_order,state)
    values
    ('1',(select id from public.menu_categories where slug='rice-dishes'),'Rice Dishes','Rice & Beans Stew','Classic Ghanaian rice and beans served with rich tomato stew. A hearty, satisfying everyday favourite.',30,'food images/riceandbeansstew.jpeg',false,false,1,'approved'),
    ('2',(select id from public.menu_categories where slug='rice-dishes'),'Rice Dishes','Rice & Beans Stew with Fish','Rice and beans stew elevated with seasoned fried fish on the side — full Ghanaian vibes.',38,'food images/riceandbeansstew.jpeg',false,false,2,'approved'),
    ('3',(select id from public.menu_categories where slug='rice-dishes'),'Rice Dishes','Rice & Palava Stew with Egg','Steamed white rice served with rich palava (kontomire) sauce and a boiled egg — pure comfort food.',40,'food images/riceandpalava sauce.jpeg',false,false,3,'approved'),
    ('4',(select id from public.menu_categories where slug='rice-dishes'),'Rice Dishes','Rice & Vegetable Stew','Light, nutritious rice paired with a fresh garden vegetable stew — clean, balanced, and delicious.',35,'food images/riceandstewandchicken.jpeg',false,false,4,'approved'),
    ('5',(select id from public.menu_categories where slug='traditional'),'Traditional','Ga Kenkey & Fried Fish','Authentic Ga kenkey served with crispy seasoned fried fish and fiery pepper sauce. A true Ghanaian classic.',30,'food images/Ga Kenkey.jpeg',false,false,5,'approved'),
    ('6',(select id from public.menu_categories where slug='traditional'),'Traditional','Waakye','Iconic Ghanaian waakye (rice & beans) loaded with stew, spaghetti, egg, gari, and plantain. The full experience.',35,'food images/waakye.jpeg',false,false,6,'approved'),
    ('7',(select id from public.menu_categories where slug='traditional'),'Traditional','Spaghetti','Ghanaian-style spaghetti cooked with rich tomato and pepper sauce. Served as a standalone or side.',25,'food images/spaghetti.jpeg',false,false,7,'approved'),
    ('8',(select id from public.menu_categories where slug='gari-specials'),'Gari Specials','Gari & Beans with Fried Plantain & Pear','Creamy gari and beans served with sweet fried plantain and ripe avocado pear. A power combo.',40,'food images/gariandbeans.jpeg',false,false,8,'approved'),
    ('9',(select id from public.menu_categories where slug='gari-specials'),'Gari Specials','Gari & Beans with Fried Plantain','Classic gari soakings paired with seasoned beans and golden fried plantain. Simple and satisfying.',45,'food images/gariandbeanswithplantain.jpeg',false,false,9,'approved'),
    ('13',(select id from public.menu_categories where slug='akyeke'),'Akyeke','Akyeke (Attiéké)','Traditional Ivorian cassava couscous served with grilled fish, spicy pepper sauce, and fresh vegetables.',45,'https://i.ibb.co/L2T8BNB/akyeke.jpg',false,false,10,'approved'),
    ('10',(select id from public.menu_categories where slug='snacks'),'Snacks','Spring Rolls','Crispy golden spring rolls stuffed with spiced vegetables. Perfect as a starter or street-style snack.',10,'food images/springrolls.jpeg',true,false,11,'approved'),
    ('16',(select id from public.menu_categories where slug='snacks'),'Snacks','Chips','Crispy golden potato chips, perfectly salted and served hot.',5,'food images/chips.jpg',true,false,12,'approved'),
    ('17',(select id from public.menu_categories where slug='snacks'),'Snacks','Pastries','Freshly baked assorted pastries — meat pie, sausage rolls, and more.',20,'food images/patries.jpg',true,true,13,'approved'),
    ('18',(select id from public.menu_categories where slug='snacks'),'Snacks','Plantain Chips','Crunchy fried plantain chips, sweet and savory — a Ghanaian favorite.',5,'food images/plantian chips.jpg',true,false,14,'approved'),
    ('11',(select id from public.menu_categories where slug='drinks'),'Drinks','Hibiscus Juice (Sobolo)','Refreshing chilled hibiscus flower drink blended with ginger and citrus — bold, tangy, and authentic.',7,'food images/hibiscus.jpeg',false,false,15,'approved'),
    ('12',(select id from public.menu_categories where slug='drinks'),'Drinks','Vico Strawberry','Sweet and creamy Vico strawberry flavoured drink — a beloved Ghanaian treat for all ages.',4,'food images/VicoStrawberry.jpeg',false,false,16,'approved'),
    ('15',(select id from public.menu_categories where slug='drinks'),'Drinks','Chilled Soft Drinks','Coke, Fanta, Sprite, or Malta — always ice-cold and served right.',10,'https://images.unsplash.com/photo-1527960471264-932f39eb5846?w=400&q=80&fit=crop',false,false,17,'approved');
  end if;

  if not exists (select 1 from public.deals) then
    insert into public.deals(name,tagline,description,price,original_price,image_url,sort_order,is_active,state)
    values
    ('Waakye Family Box','made for sharing','Waakye with all toppings for 4 — stew, spaghetti, egg, plantain, and drinks.',100,120,'food images/waakye.jpeg',1,true,'approved'),
    ('Kenkey Combo Deal','a Ghanaian classic','Ga Kenkey + fried fish + Sobolo drink — the ultimate classic Ghanaian meal deal.',70,100,'food images/Ga Kenkey.jpeg',2,true,'approved'),
    ('Gari Power Plate','comfort in every bite','Gari & beans with plantain, pear, and a chilled Vico Strawberry drink.',50,80,'food images/gariandbeans.jpeg',3,true,'approved'),
    ('Spring Rolls Party Pack','made to pass around','10 crispy spring rolls with dipping sauce — perfect for sharing or snacking.',10,12,'food images/springrolls.jpeg',4,true,'approved');
  end if;

  if not exists (select 1 from public.hero_slides) then
    insert into public.hero_slides(eyebrow,title,description,image_url,cta_label,cta_url,sort_order,is_active,state)
    values
    ('ELMINA, GHANA','CHOP. Taste the Vibe','Your Ghanaian favourites, ready when the cravings call. Choose pickup or delivery in Elmina and Cape Coast.','food images/waakye.jpeg','Explore the menu','#menu',1,true,'approved'),
    ('GHANAIAN CLASSICS','Real flavour. Real Ghana.','From kenkey and fish to the meals you grew up loving, find your next favourite on the CHOP menu.','food images/Ga Kenkey.jpeg','Find your favourite','#menu',2,true,'approved'),
    ('GOOD FOOD. GOOD MOOD.','Big cravings. Sorted.','Browse the menu, add your picks to the cart and send your order to us on WhatsApp.','food images/riceandbeansstew.jpeg','Order from CHOP','#menu',3,true,'approved');
  end if;
end $$;
