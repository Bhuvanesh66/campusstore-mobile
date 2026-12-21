# Assignment 7: one manual Table Editor insert

1. Execute `schema.sql`, then `seed.sql` in your own development project.
2. Open Table Editor → `category` → Insert row. Leave `id` and `created_at` at their defaults. Enter name `Exam Supplies` and image `https://placehold.co/300x300/1F6F50/FFFFFF/png?text=Exam+Supplies`.
3. Save and capture the generated ID and row, without account details or keys. This is a new category, so it duplicates none of the batch seeds.
4. Run the count query in `queries.sql`; Exam Supplies must have zero products. It also provides the live valid-empty-category test for A10.
5. You may leave this public empty category in the development catalogue. Remove only this exact row with Table Editor after testing if desired.

The CampusStore development project contains the manually inserted **Exam Supplies** row with generated ID `10`. The count query confirmed it has zero products. The row is retained for the empty-shelf demo. See the [Table Editor save confirmation](../docs/evidence/assignment-7/insert-success.png).
