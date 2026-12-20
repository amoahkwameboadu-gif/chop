-- CHOP: make customer contact and delivery location optional at checkout.
alter table public.orders alter column customer_name drop not null;
alter table public.orders alter column customer_phone drop not null;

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
  if v_mode not in ('pickup','delivery') then raise exception 'Invalid order mode'; end if;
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
