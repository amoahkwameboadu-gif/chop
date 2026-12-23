-- Seed the built-in homepage areas into the same section manager as custom sections.
-- Their existing HTML remains in place; is_enabled controls visibility.
insert into public.site_sections (section_key,title,section_type,content,is_enabled,sort_order,state)
values
  ('promo-strip','Announcement strip','built_in','{}'::jsonb,true,1,'approved'),
  ('hero','Hero banners','built_in','{}'::jsonb,true,2,'approved'),
  ('deals','CHOP specials','built_in','{}'::jsonb,true,3,'approved'),
  ('menu','Food menu','built_in','{}'::jsonb,true,4,'approved'),
  ('about','About CHOP','built_in','{}'::jsonb,true,5,'approved'),
  ('contact','Contact CHOP','built_in','{}'::jsonb,true,6,'approved'),
  ('chop-posts','Stories & updates','built_in','{}'::jsonb,true,7,'approved'),
  ('managedSections','Custom sections area','built_in','{}'::jsonb,true,8,'approved'),
  ('footer','Footer','built_in','{}'::jsonb,true,9,'approved')
on conflict (section_key) do update
set title=excluded.title,
    section_type=excluded.section_type,
    sort_order=excluded.sort_order,
    updated_at=now();
