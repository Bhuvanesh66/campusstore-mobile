-- Assignment 7: 6 campus categories, 15 products (3 per populated category).
-- Original 12 A5 products retained; Campus Merch deliberately remains empty.
-- placehold.co PNG images are temporary labelled raster placeholders.
-- Re-runnable: existing category/product names are left unchanged.
begin;
insert into public.category (name, image) values
  ('Stationery', 'https://placehold.co/300x300/1F6F50/FFFFFF/png?text=Stationery'),
  ('Snacks', 'https://placehold.co/300x300/D9822B/FFFFFF/png?text=Snacks'),
  ('Study Gear', 'https://placehold.co/300x300/2F5D8A/FFFFFF/png?text=Study+Gear'),
  ('Bottles', 'https://placehold.co/300x300/2A9D8F/FFFFFF/png?text=Bottles'),
  ('Room Essentials', 'https://placehold.co/300x300/7A4E9C/FFFFFF/png?text=Room%5CnEssentials'),
  ('Campus Merch', 'https://placehold.co/300x300/B23A48/FFFFFF/png?text=Campus%5CnMerch')
on conflict (name) do nothing;

insert into public.products (category_id, name, image, quantity, price)
select c.id, seed.name, seed.image, seed.quantity, seed.price
from (values
  ('Stationery', 'Spiral Notebook, A5 Ruled', 'https://placehold.co/400x400/DCEFE6/1F6F50/png?text=Spiral%5CnNotebook', '200 pages', 60),
  ('Stationery', 'Gel Pen Set, Blue and Black', 'https://placehold.co/400x400/DCEFE6/1F6F50/png?text=Gel+Pens', 'Pack of 5', 50),
  ('Stationery', 'Pastel Highlighter Set for Lecture Notes', 'https://placehold.co/400x400/DCEFE6/1F6F50/png?text=Highlighters', 'Pack of 4', 120),
  ('Snacks', 'Masala Peanuts', 'https://placehold.co/400x400/FBE8D3/8A4B12/png?text=Masala%5CnPeanuts', '150 g', 30),
  ('Snacks', 'Oat and Honey Granola Bars', 'https://placehold.co/400x400/FBE8D3/8A4B12/png?text=Granola%5CnBars', '2 x 35 g', 40),
  ('Snacks', 'Instant Noodles, Hostel Night Pack', 'https://placehold.co/400x400/FBE8D3/8A4B12/png?text=Instant%5CnNoodles', 'Pack of 4', 90),
  ('Study Gear', 'Scientific Calculator, 240 Functions', 'https://placehold.co/400x400/DDE7F2/2F5D8A/png?text=Calculator', '1 unit', 650),
  ('Study Gear', 'Clip-on LED Study Lamp', 'https://placehold.co/400x400/DDE7F2/2F5D8A/png?text=Study%5CnLamp', '1 unit, USB powered', 399),
  ('Bottles', 'Steel Water Bottle', 'https://placehold.co/400x400/D8F0ED/1E6E64/png?text=Steel%5CnBottle', '1 litre', 349),
  ('Bottles', 'Insulated Coffee Tumbler', 'https://placehold.co/400x400/D8F0ED/1E6E64/png?text=Coffee%5CnTumbler', '350 ml', 299),
  ('Room Essentials', 'Laundry Mesh Bags', 'https://placehold.co/400x400/EAE0F2/5B3577/png?text=Laundry%5CnBags', 'Set of 2', 149),
  ('Room Essentials', 'Extension Board with USB Ports', 'https://placehold.co/400x400/EAE0F2/5B3577/png?text=Extension%5CnBoard', '4 sockets, 1.5 m cord', 499),
  ('Study Gear', 'Index Cards for Revision', 'https://placehold.co/400x400/DDE7F2/2F5D8A/png?text=Index+Cards', 'Pack of 100', 75),
  ('Bottles', 'Sports Sipper Bottle', 'https://placehold.co/400x400/D8F0ED/1E6E64/png?text=Sports+Sipper', '750 ml', 199),
  ('Room Essentials', 'Adhesive Wall Hooks', 'https://placehold.co/400x400/EAE0F2/5B3577/png?text=Wall+Hooks', 'Pack of 6', 89)
) as seed(category_name, name, image, quantity, price)
join public.category c on c.name = seed.category_name
on conflict (category_id, name) do nothing;
commit;
