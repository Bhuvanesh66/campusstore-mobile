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

## Existing project recheck — 22 December 2026

Verified the existing **CampusStore** project (`ylvltrwrskrrsvujxxpr`) in **Bhuvanesh Org**, Mumbai region. The project is `ACTIVE_HEALTHY`; no replacement project was created and the existing catalogue was preserved.

- Seven categories and 15 products: Stationery, Snacks, Study Gear, Bottles and Room Essentials each contain three products; Campus Merch and Exam Supplies are empty.
- Both catalogue tables have RLS enabled. Both `anon` and `authenticated` have SELECT access and no INSERT, UPDATE or DELETE grants. The only row policies are the two public catalogue SELECT policies.
- `database/verify.sql` completed without errors, including negative-price, orphan-product, null-name, duplicate-name and referenced-category-deletion checks. Its temporary rows are rolled back; PostgreSQL identity sequences may advance during these tests.
- Security, performance and health checks all completed with no reported issues.
- All eight live HTTP assertions passed. The guest PATCH returned 401 / `42501`; product 1 remained ₹60. The [JSON evidence](evidence/live-api-verification.json) contains no keys or request headers. Reproduce with `npm run verify:api`.
- Lint, TypeScript and all eight catalogue/cart tests passed. Expo SDK 58 production web export completed successfully. The Supabase SDK is pinned to the installed `2.120.1` version in both manifests.

This recheck builds on the existing Assignment 15 commit and retains all Assignment 6–15 tags and their evidence. The cloud browser could not reach the local preview (its localhost endpoint returned 404), so the earlier recorded UI demos remain the UI evidence; no new native Android/iOS run is claimed.
