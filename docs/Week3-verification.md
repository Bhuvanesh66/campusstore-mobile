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
