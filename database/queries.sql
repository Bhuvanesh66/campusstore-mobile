-- Assignment 7. Run SELECTs individually in SQL Editor after schema.sql + seed.sql.
select id, name, image, created_at from public.category order by name;
select id, name, quantity, price, category_id from public.products order by id;

-- Resolve generated IDs from names rather than assuming ID 1 means Stationery.
select p.* from public.products p
join public.category c on c.id = p.category_id
where c.name = 'Stationery' order by p.name;

select id, name, price from public.products where name ilike '%notebook%';
select id, name, price from public.products where price < 100 order by price, id;
select id, name, price from public.products order by price, id;

select p.id, p.name, p.quantity, p.price, c.name as category
from public.products p join public.category c on c.id = p.category_id
order by c.name, p.name;

-- LEFT JOIN includes empty categories; count(p.id) avoids counting the empty row.
select c.id, c.name, count(p.id) as product_count
from public.category c left join public.products p on p.category_id = c.id
group by c.id, c.name order by c.name;

-- Target exactly one product using its unique (category_id, name) pair.
begin;
update public.products
set image = 'https://placehold.co/400x400/DCEFE6/1F6F50/png?text=A5+Notebook'
where name = 'Spiral Notebook, A5 Ruled'
and category_id = (select id from public.category where name = 'Stationery')
returning id, name, image;
select id, name, image from public.products
where name = 'Spiral Notebook, A5 Ruled'
and category_id = (select id from public.category where name = 'Stationery');
-- Exercise only: leave the original seed intact. Change to COMMIT to retain it.
rollback;
