# Week 3 milestone record

Repository: https://github.com/Bhuvanesh66/campusstore-mobile

## Assignment 6 — relational schema

Run `database/schema.sql` once in the SQL Editor of a **new, student-owned development project**. Do not run it against an instructor or production project. The script deliberately fails rather than silently accepting pre-existing tables with an unknown schema. Enable the Data API and expose `public` in the project's API settings. API permissions remain closed until Assignment 8.

`category.id` is a generated numeric primary key. One category has many products; every `products.category_id` must reference an existing category. `ON DELETE RESTRICT` prevents deleting a category that still contains products. Numeric prices support exact decimal arithmetic and reject negative values. Pack sizes remain text because units differ. Required fields, unique category names and unique product names within a category prevent incomplete or duplicated catalogue records. Both tables enable RLS immediately; there are no client write policies.

The A6 application still uses its A5 local catalogue. No database deployment or dashboard screenshots are claimed by this source checkpoint. Follow-up milestones provide seed data, permissions and live integration.
