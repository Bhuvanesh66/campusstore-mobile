# CampusStore

CampusStore is an Expo SDK 58 and React Native app for browsing campus supplies. Home loads categories from Supabase, and Expo Router opens a live shelf for each numeric category ID. The Home search preview and Clear button work locally. ADD adds a product to the shared basket. Customers can adjust quantities in a shelf or in the cart.

## Run the app

1. Use the existing **CampusStore** development project in **Bhuvanesh Org**, project ID `ylvltrwrskrrsvujxxpr`, URL `https://ylvltrwrskrrsvujxxpr.supabase.co`. Its schema, seed and permissions are already applied. To provision a separate empty development project, enable the Data API for `public` and run `database/schema.sql`, `database/seed.sql`, then `database/permissions.sql` once in that order.
2. Copy `.env.example` to `.env`. Set `EXPO_PUBLIC_SUPABASE_URL` to the project URL and `EXPO_PUBLIC_SUPABASE_KEY` to its publishable key. Restart Expo after editing these values.
3. Run `npm ci`, then `npx expo start`. Press **w** for web or open an SDK-compatible Expo client to test on a device.
4. Run `npm run lint`, `npm run typecheck`, and `npm test` with Node.js 22.18 or newer.

Run `npm run verify:api` with the local `.env` to verify public reads, category and price filters, empty/missing categories, and a denied no-op guest PATCH. It uses only the publishable key and emits credential-free JSON evidence. The [latest verification record](docs/evidence/live-api-verification.json) confirms seven categories and 15 products in this project. `npx expo export --platform web` checks the production web build.

## Catalogue and permissions

A generated integer `category.id` identifies each category. Each product has a required `category_id` foreign key, and PostgreSQL restricts deletion of a referenced category. A numeric constraint rejects negative prices. The seed resolves category IDs by name and can be rerun safely.

Data API exposure makes the tables reachable through REST. SQL grants allow `anon` and `authenticated` to select rows, and row-level security policies allow them to read the public catalogue. The client roles have no table write grants. Expo embeds its public variables in the app bundle, so use a publishable key and keep database passwords, secret keys, and service-role keys server-side.

Home selects the category fields once per mount. Each shelf fetches category details and server-filtered products in parallel. IDs are converted to strings for navigation and prices to numbers for display. Request cleanup prevents stale responses from updating a different shelf. The two-column list uses an empty layout cell when the item count is odd.

## Milestones

| Tag | Change |
| --- | --- |
| [assignment-6](../../tree/assignment-6) | Relational schema, constraints and RLS |
| [assignment-7](../../tree/assignment-7) | Six campus categories, 15 products, and SQL exercises |
| [assignment-8](../../tree/assignment-8) | Read-only grants, RLS policies, Postman collection and live HTTP evidence |
| [assignment-9](../../tree/assignment-9) | Live Home categories and temporary A5 shelf products |
| [assignment-10](../../tree/assignment-10) | Live category details and products, with local catalogue arrays removed |

See the [Week 3 milestone record](docs/WEEK3.md), [verification results](docs/Week3-verification.md), and [Assignments 1–5 documentation and screenshots](../../tree/assignment-5#readme).

## Screenshots and demo

The [submission evidence index](docs/evidence/README.md) links to two images and a separate 30–60 second demo for each of Assignments 6–10.

- Home: [live categories](docs/screenshots/a9-live-home.png) and [search preview](docs/screenshots/a9-search-preview.png)
- Shelves: [three items in two columns](docs/screenshots/a10-odd-grid.png) and [empty Campus Merch shelf](docs/screenshots/a10-empty-shelf.png)
- [Live catalogue demo](docs/demos/week3-live-catalogue.mp4)

## Shared cart

A single `CartProvider` above the root Stack stores `CartItem[]`. A row holds a normalized product and a selected count. Package quantity is product information such as `200 pages` or `500 ml`. Selected count represents how many packs the shopper put in the cart.

Adding a product appends a row or increments the matching ID. Decreasing the last unit removes the row. Remove deletes one row, and Clear empties the basket after confirmation. Line amounts and totals are calculated from the cart rows using integer paise. The same provider drives the shelf controls, summary and Cart screen.

The basket survives navigation and resets on a cold restart because it is held in React state. Browse requests still use the read-only Supabase catalogue.

See the [Assignments 11–15 regression results, screenshots and demos](docs/cart-evidence/README.md).

## App checks

- Open Stationery and Snacks in succession. Each shelf should show three matching products in equal-width columns. Add a product, then use Back and switch tabs. The cart summary should follow the selection.
- Open Campus Merch for the valid empty shelf. Open `/category/999` from Explore for the missing category state.
- Start without the two environment variables to see the setup message. With valid configuration, interrupt network access to test a request error and Retry.
- Edit a category in the development database and remount Home. Edit a product and reopen its shelf. In both cases the app should show the database change.
- The seed uses labelled `placehold.co` PNGs. Image availability depends on the host and device network. The shelves still display names, quantities and prices if an image fails to load.
