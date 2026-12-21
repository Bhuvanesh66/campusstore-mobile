-- Assignment 8. Idempotent, read-only permissions on these two tables only.
-- Inspect policies before applying. Abort on unknown policies instead of silently
-- allowing unexpected row exposure or deleting somebody else's policies.
begin;
do $$
begin
  if exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename in ('category', 'products')
      and policyname not in ('catalogue_category_read', 'catalogue_products_read')
  ) then
    raise exception 'Unexpected catalogue policies. Inspect pg_policies before proceeding.';
  end if;
end $$;

alter table public.category enable row level security;
alter table public.products enable row level security;
revoke all on table public.category, public.products from public, anon, authenticated;
revoke all on sequence public.category_id_seq, public.products_id_seq from public, anon, authenticated;
grant usage on schema public to anon, authenticated;
grant select on table public.category, public.products to anon, authenticated;

drop policy if exists catalogue_category_read on public.category;
create policy catalogue_category_read on public.category
  for select to anon, authenticated using (true);
drop policy if exists catalogue_products_read on public.products;
create policy catalogue_products_read on public.products
  for select to anon, authenticated using (true);
commit;

-- Expected: SELECT true; INSERT/UPDATE/DELETE false for both client roles.
select role_name, table_name,
  has_table_privilege(role_name, 'public.' || table_name, 'SELECT') as can_select,
  has_table_privilege(role_name, 'public.' || table_name, 'INSERT') as can_insert,
  has_table_privilege(role_name, 'public.' || table_name, 'UPDATE') as can_update,
  has_table_privilege(role_name, 'public.' || table_name, 'DELETE') as can_delete
from (values ('anon'), ('authenticated')) roles(role_name)
cross join (values ('category'), ('products')) tables(table_name);

select tablename, policyname, roles, cmd, qual from pg_policies
where schemaname = 'public' and tablename in ('category', 'products');
select relname, relrowsecurity from pg_class
where oid in ('public.category'::regclass, 'public.products'::regclass);
