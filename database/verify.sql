-- SQL Editor owner checks. All data changes are rolled back.
begin;
do $$
declare category_key integer;
begin
  insert into public.category (name, image)
  values ('__constraint_test__', 'https://placehold.co/100x100/png') returning id into category_key;

  begin
    insert into public.products (name, image, quantity, price, category_id)
    values ('Negative price', 'https://placehold.co/100x100/png', '1 unit', -1, category_key);
    raise exception 'FAIL: negative price accepted';
  exception when check_violation then raise notice 'PASS: negative price rejected';
  end;
  begin
    insert into public.products (name, image, quantity, price, category_id)
    values ('Orphan', 'https://placehold.co/100x100/png', '1 unit', 1, -1);
    raise exception 'FAIL: orphan accepted';
  exception when foreign_key_violation then raise notice 'PASS: orphan rejected';
  end;
  begin
    insert into public.category (name, image) values (null, 'https://placehold.co/100x100/png');
    raise exception 'FAIL: null name accepted';
  exception when not_null_violation then raise notice 'PASS: required name enforced';
  end;
  begin
    insert into public.category (name, image) values ('__constraint_test__', 'https://placehold.co/100x100/png');
    raise exception 'FAIL: duplicate name accepted';
  exception when unique_violation then raise notice 'PASS: category name is unique';
  end;
  insert into public.products (name, image, quantity, price, category_id)
  values ('Referenced product', 'https://placehold.co/100x100/png', '1 unit', 1, category_key);
  begin
    delete from public.category where id = category_key;
    raise exception 'FAIL: referenced category deleted';
  exception when foreign_key_violation then raise notice 'PASS: referenced category protected';
  end;
end $$;
rollback;

-- These assertions inspect actual rows; execute after seed.sql and permissions.sql.
do $$
begin
  if (select count(*) from public.category) < 5 then raise exception 'Too few categories'; end if;
  if (select count(*) from public.products) < 15 then raise exception 'Too few products'; end if;
  if exists (select category_id from public.products group by category_id having count(*) < 2)
    then raise exception 'Populated category has fewer than two products'; end if;
  if not exists (select category_id from public.products group by category_id having count(*) % 2 = 1)
    then raise exception 'No odd-count category'; end if;
  if exists (select 1 from public.products p left join public.category c on c.id=p.category_id where c.id is null)
    then raise exception 'Orphan products'; end if;
  if exists (select 1 from pg_class where oid in ('public.category'::regclass, 'public.products'::regclass) and not relrowsecurity)
    then raise exception 'RLS is disabled'; end if;
  if exists (
    select 1 from (values ('anon'), ('authenticated')) r(role_name)
    cross join (values ('category'), ('products')) t(table_name)
    where not has_table_privilege(role_name, 'public.' || table_name, 'SELECT')
      or has_table_privilege(role_name, 'public.' || table_name, 'INSERT,UPDATE,DELETE')
  ) then raise exception 'Client privileges are incorrect'; end if;
  raise notice 'PASS: catalogue counts, relationships, odd grid, RLS and grants';
end $$;
