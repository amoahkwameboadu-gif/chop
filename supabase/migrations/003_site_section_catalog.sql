-- CHOP: register the existing public homepage sections in the admin portal.
-- Existing rows keep their current enabled / approval settings when this is rerun.
insert into public.site_sections
  (section_key, title, section_type, content, is_enabled, sort_order, state)
values
  ('hero', 'Homepage hero', 'built_in', '{}'::jsonb, true, 10, 'approved'),
  ('promo-strip', 'Announcement strip', 'built_in', '{}'::jsonb, true, 20, 'approved'),
  ('deals', 'CHOP specials', 'built_in', '{}'::jsonb, true, 30, 'approved'),
  ('menu', 'Food menu', 'built_in', '{}'::jsonb, true, 40, 'approved'),
  ('about', 'About CHOP', 'built_in', '{}'::jsonb, true, 50, 'approved'),
  ('contact', 'Contact information', 'built_in', '{}'::jsonb, true, 60, 'approved'),
  ('chop-posts', 'Stories & updates', 'built_in', '{}'::jsonb, true, 70, 'approved'),
  ('footer', 'Website footer', 'built_in', '{}'::jsonb, true, 80, 'approved')
on conflict (section_key) do update
set title = excluded.title,
    section_type = excluded.section_type,
    sort_order = excluded.sort_order,
    updated_at = now();

