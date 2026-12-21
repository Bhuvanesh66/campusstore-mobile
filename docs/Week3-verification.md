# Week 3 verification

The CampusStore development project accepted the schema, seed, permissions, and SQL exercises. The assertions in `database/verify.sql` completed successfully. The targeted image exercise returned only Spiral Notebook, A5 Ruled (ID 1).

The live HTTP verification used the publishable key in the `apikey` header. Credentials are omitted from this record.

| Request | Observed result |
| --- | --- |
| GET category | 200, six categories |
| GET products | 200, 15 products |
| GET products filtered to category 1 | 200, three matching products |
| GET products below ₹100 sorted ascending | 200, prices ₹30, ₹40, ₹50, ₹60, ₹75, ₹89, ₹90 |
| PATCH product 1 to its current price | 401, PostgreSQL code 42501 |
| GET product 1 after PATCH | 200, price remained ₹60 |

Import `database/CampusStore.postman_collection.json` and define the five collection variables locally. For this project, the sample category ID and product ID were both 1 and the product price was 60. Look up these values on a newly seeded project before running the no-op PATCH. The table above records direct HTTP verification. The collection makes the same checks reproducible in Postman.

Newman ran the Postman collection against the development project. All six requests and all six assertions passed.

The Expo web run at a mobile viewport showed six live categories and verified the search preview, Clear, Stationery and Snacks shelf switching, Back, the empty Campus Merch shelf and the unknown category route. While testing live edits, the reopened Stationery shelf showed the notebook price change from ₹60 to ₹61. The development database price was restored to ₹60.

The manual Supabase Table Editor insertion created **Exam Supplies** with generated ID `10`. A category-to-products count query confirmed seven categories and 15 products, including zero products for Exam Supplies. The updated public API read returned seven categories. The guest write still returned HTTP 401 and left the notebook price at ₹60.

The [evidence index](evidence/README.md) links to two images and a separate demo for every milestone.
