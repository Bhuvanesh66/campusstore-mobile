# Week 3 submission evidence

The milestone tags identify the implementation checkpoints. The evidence below was captured after Assignment 10 against the CampusStore development project.

| Milestone | Screenshots | Separate demo |
| --- | --- | --- |
| [Assignment 6](https://github.com/Bhuvanesh66/campusstore-mobile/tree/assignment-6) | [Category definition](assignment-6/category-definition.png), [product definition](assignment-6/products-definition.png) | [Table definitions in Supabase](assignment-6/demo.mp4) |
| [Assignment 7](https://github.com/Bhuvanesh66/campusstore-mobile/tree/assignment-7) | [Table Editor save confirmation and generated ID](assignment-7/insert-success.png), [15 seeded products](assignment-7/seeded-products.png) | [Walkthrough of the captured insert and seed results](assignment-7/demo.mp4) |
| [Assignment 8](https://github.com/Bhuvanesh66/campusstore-mobile/tree/assignment-8) | [Public reads](assignment-8/public-reads.png), [denied guest write and price check](assignment-8/guest-write-denial.png) | [Walkthrough of the redacted live HTTP results](assignment-8/demo.mp4) |
| [Assignment 9](https://github.com/Bhuvanesh66/campusstore-mobile/tree/assignment-9) | [Live Home](assignment-9/live-home.png), [search preview](assignment-9/search-preview.png) | [Home refresh and search controls](assignment-9/demo.mp4) |
| [Assignment 10](https://github.com/Bhuvanesh66/campusstore-mobile/tree/assignment-10) | [Odd-size product grid](assignment-10/a10-odd-grid.png), [empty Exam Supplies shelf](assignment-10/a10-empty-shelf.png) | [Live product shelves, ADD, and missing-category state](assignment-10/demo.mp4) |

Assignment 7 uses stills from the actual Supabase dashboard session. Assignment 8 uses images rendered from the observed HTTP results with the key omitted. The initial Postman collection run used Newman and passed all six assertions. The repeat run after the manual insertion returned seven categories, 15 products, and the same HTTP 401 denial with PostgreSQL code `42501`. The notebook price stayed at ₹60.

The app recordings use Expo Web at a mobile viewport. The Assignment 9 recording focuses on the behavior introduced at that checkpoint. The [verification log](../Week3-verification.md) records the database and app checks.
