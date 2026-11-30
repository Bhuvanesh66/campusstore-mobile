# CampusStore

CampusStore is a mobile app for browsing campus essentials: stationery, snacks, study gear, bottles, room essentials and campus merch. It is a **browsing interface only**. There is no login, cart, checkout, backend or storage. Pressing **ADD** shows a "cart coming soon" alert.

Built with **Expo (SDK 58) + React Native + TypeScript + Expo Router**, using only Class 1 and Class 2 concepts. One repository grows across five milestones, tagged `assignment-1` to `assignment-5`.

## Run it

```bash
npm install
npx expo start        # press a (Android emulator), i (iOS simulator), or scan the QR code with Expo Go
```

Checks:

```bash
npm run typecheck     # tsc --noEmit
npm run lint          # expo lint
```

## Features (final, Assignment 5)

| Screen | File | What it does |
| --- | --- | --- |
| Home (tab) | `src/app/(tabs)/index.tsx` | Header (app name, tagline, open-hours badge, location row), **controlled search** with a Clear button and a "Searching for: ..." preview, and a 3-column category grid from `categories.map`. Tapping a card navigates to that category. |
| Explore (tab) | `src/app/(tabs)/explore.tsx` | Store hours, location, how browsing works, and a "Route checks" button that opens `/category/999` |
| Category | `src/app/category/[id].tsx` | One dynamic screen for every category: a 2-column **FlatList** of that category's products, with a header showing the title and item count. It has an empty state for a real category with no products, and a separate **Category not found** view for unknown IDs. |

## Navigation flow

```text
Root Stack  (src/app/_layout.tsx, anchor = "(tabs)")
│
├── (tabs)  Native tabs  (src/app/(tabs)/_layout.tsx)
│   ├── index    Home
│   │     └─ tap a CategoryCard ─► router.push({ pathname: '/category/[id]', params: { id: category.id } })
│   └── explore  Explore
│         └─ "Open /category/999" ─► router.push({ pathname: '/category/[id]', params: { id: '999' } })
│
└── category/[id]   Category screen (pushed above the tabs)
      useLocalSearchParams<{ id: string }>()
      category = categories.find(c => c.id === id)
      ├─ category missing  ─► "Category not found" view + Back to Home
      └─ category found    ─► FlatList of products.filter(p => p.categoryId === id)
                               ├─ products exist ─► 2-column ProductCards (ADD ─► Alert)
                               └─ no products    ─► ListEmptyComponent ("Shelf restocking")
      Back (header arrow / button) ─► returns to the tabs
```

## Folder tree

```text
src/
  app/
    _layout.tsx         # root Stack; (tabs) is the anchor screen
    (tabs)/
      _layout.tsx       # native tabs: Home + Explore
      index.tsx         # Home screen
      explore.tsx       # Explore screen
    category/
      [id].tsx          # single dynamic category screen (FlatList)
  components/
    CategoryCard.tsx    # reusable card: category + onPress callback
    ProductCard.tsx     # reusable card: product + onAdd callback
  data/
    categories.ts       # Category type + 6 categories
    products.ts         # Product type + 12 products
docs/
  screenshots/          # screenshots for each milestone
  VIVA.md               # answers to the 10 viva questions
README.md
```

## TypeScript models

```ts
// src/data/categories.ts
export type Category = {
  id: string;     // stable, URL-friendly, e.g. 'study-gear'
  name: string;
  image: string;  // image URL
};
export const categories: Category[] = [/* 6 categories */];

// src/data/products.ts
export type Product = {
  id: string;
  categoryId: string; // must equal a Category.id (this is the relationship)
  name: string;
  price: number;      // rupees as a number; the UI adds the ₹ symbol
  quantity: string;   // pack size, e.g. 'Pack of 5', '1 litre'
  image: string;
};
export const products: Product[] = [/* 12 products */];

// Typed component props
type CategoryCardProps = { category: Category; onPress: (category: Category) => void };
type ProductCardProps  = { product: Product;  onAdd: (product: Product) => void };
```

### Catalog

| Category (`id`) | Products |
| --- | --- |
| Stationery (`stationery`) | Spiral Notebook ₹60, Gel Pen Set ₹50, Pastel Highlighter Set ₹120 |
| Snacks (`snacks`) | Masala Peanuts ₹30, Oat and Honey Granola Bars ₹40, Instant Noodles ₹90 |
| Study Gear (`study-gear`) | Scientific Calculator ₹650, Clip-on LED Study Lamp ₹399 |
| Bottles (`bottles`) | Steel Water Bottle ₹349, Insulated Coffee Tumbler ₹299 |
| Room Essentials (`room-essentials`) | Laundry Mesh Bags ₹149, Extension Board with USB ₹499 |
| Campus Merch (`campus-merch`) | none yet: deliberately empty, to show the empty state |

Images are `placehold.co` PNG tiles labelled with the item name. Every `Image` has a background colour, so a failed download shows a coloured tile instead of a blank gap.

## Test scenarios

| # | Steps | Expected result | Milestone |
| --- | --- | --- | --- |
| 1 | Launch the app | Home opens without a crash; header, search and "Shop by Category" are visible; the screen scrolls | A1 |
| 2 | Type `notebook` in search | A **Clear** button appears, plus a "Searching for: notebook" preview. The grid is **not** filtered | A2 |
| 3 | Type only spaces | Clear appears, but **no** preview (`trim()` is empty) | A2 |
| 4 | Tap **Clear** | Input empties; Clear and preview disappear | A2 |
| 5 | Tap each of the 6 category cards | Each opens `/category/<id>` with the matching header title | A3 |
| 6 | Press Back on a category | Returns to Home; tabs are still visible | A3 |
| 7 | Explore → **Open /category/999** | Header "Category", **Category not found** message, no crash. Back to Home works | A3 |
| 8 | Open Stationery | Only the 3 stationery products; never items from another category | A4 |
| 9 | Tap **ADD** on Gel Pen Set | Alert "Cart coming soon" naming *Gel Pen Set, Blue and Black (Pack of 5, ₹50)*. Nothing else changes | A4 |
| 10 | Open Snacks | Header shows "Snacks" and "3 items on this shelf"; two cards per row, third card on the next row | A5 |
| 11 | Open **Campus Merch** | "0 items on this shelf" plus the **Shelf restocking** empty message, which differs from "Category not found" | A5 |
| 12 | Switch Home ↔ Explore tabs after visiting categories | Tabs work; search and grid still behave as in tests 2–5 | A5 |

## Screenshots

| Home | Products (FlatList) |
| --- | --- |
| ![Home](docs/screenshots/a5-home.png) | ![Products](docs/screenshots/a5-products.png) |

| Valid but empty category | Unknown category ID |
| --- | --- |
| ![Empty](docs/screenshots/a5-empty.png) | ![Not found](docs/screenshots/a5-not-found.png) |

> These are Expo **web** previews at a phone-sized viewport, captured from the dev server. On Android/iOS the native tab bar sits at the bottom of the screen. For the submission, also capture screenshots on your phone or emulator.

Earlier milestone screenshots are in `docs/screenshots/` (`a1-*`, `a2-*`, `a3-*`, `a4-*`).

## Git tags (milestones)

| Tag | Milestone | Key files added or changed |
| --- | --- | --- |
| `assignment-1` | Static home shell | `src/app/_layout.tsx` (tabs), `src/app/index.tsx`, `src/app/explore.tsx` |
| `assignment-2` | Controlled search + category grid | `src/data/categories.ts`, `src/components/CategoryCard.tsx`, `index.tsx` |
| `assignment-3` | Stack + tabs + dynamic route | `src/app/_layout.tsx` (Stack), `src/app/(tabs)/*`, `src/app/category/[id].tsx` |
| `assignment-4` | Typed products + ProductCard | `src/data/products.ts`, `src/components/ProductCard.tsx`, `[id].tsx` (ScrollView + map) |
| `assignment-5` | FlatList catalog + empty/invalid states | `[id].tsx` (FlatList), `categories.ts` (Campus Merch), README |

```bash
git tag                                 # list milestone tags
git checkout assignment-3               # inspect any milestone (detached HEAD)
git checkout main                       # back to the latest code
git push origin main --tags             # publish branch + all tags
```

Tag links follow the pattern `https://github.com/<user>/campusstore-mobile/tree/assignment-N`.

## 30–60 second demo checklist

1. (0–8s) Launch the app: header, location row, search and category grid.
2. (8–18s) Type in search to show the Clear button and the "Searching for: ..." preview, then tap Clear.
3. (18–30s) Tap **Snacks**: header title, item count, two-column cards. Tap **ADD** to show the product alert, then press Back.
4. (30–40s) Tap **Campus Merch** to show the empty-shelf message, then press Back.
5. (40–55s) Switch to the **Explore** tab and tap **Open /category/999** to show "Category not found", then Back to Home.

## Rubric checklist

- **A1** ✅ Expo app renders Home · ✅ header with app name, tagline, location row (`flexDirection: 'row'`) · ✅ search `TextInput` with informative placeholder · ✅ `ScrollView` with "Shop by Category" and intro text · ✅ `StyleSheet.create` · ✅ `SafeAreaView` · ✅ no raw text inside `View`
- **A2** ✅ `searchQuery` with `useState`, `value` + `onChangeText` · ✅ Clear only when non-empty · ✅ "Searching for: ..." only when `trim()` is non-empty, no filtering · ✅ `Category` type + typed array (≥4) · ✅ `CategoryCard` with `category` + `onPress`, accessible `Pressable`, `Image` · ✅ `categories.map` with `key={category.id}`, `flexWrap` 3-column grid · ✅ alert on tap (replaced by navigation in A3, as the brief asks)
- **A3** ✅ root `Stack` · ✅ `(tabs)/_layout.tsx` native tabs (Home + Explore) · ✅ single `category/[id].tsx` · ✅ `router.push({ pathname: '/category/[id]', params: { id } })` · ✅ typed `useLocalSearchParams<{ id: string }>()` + `categories.find` · ✅ `category?.name ?? 'Category'` title · ✅ `/category/999` shows "Category not found" · ✅ Back returns Home
- **A4** ✅ `Product` type · ✅ 12 products, ≥2 in each of 5 categories, all `categoryId`s valid · ✅ `ProductCard` with `product` + typed `onAdd` · ✅ 2-line name, image, pack size, `₹` price, ADD · ✅ `products.filter(...)` + `ScrollView` + `map` with keys · ✅ product-specific alert, no cart state
- **A5** ✅ `FlatList` with `data`, `renderItem={({ item }) => ...}`, `keyExtractor={(item) => item.id}`, `numColumns={2}` · ✅ `columnWrapperStyle` · ✅ `ListHeaderComponent` with title + count · ✅ `ListEmptyComponent` for a valid empty category · ✅ separate "Category not found" view · ✅ ADD still alert-only · ✅ all A1–A4 behaviour retested

**Out of scope by design:** authentication, `fetch`/REST, backend, database, AsyncStorage, Redux, Context, cart or quantity state, payments, location APIs, external UI or animation libraries.

## Milestone changelog

### Assignment 1: Foundation (tag `assignment-1`)
- Replaced the Expo starter screens with the CampusStore Home and Explore screens.
- Home: `SafeAreaView` (from `react-native-safe-area-context`), header with a horizontal location row, search `TextInput` with an informative placeholder, and a `ScrollView` section titled "Shop by Category".
- All styles live in `StyleSheet.create`, and all text is inside `<Text>`.

### Assignment 2: Interactive home + categories (tag `assignment-2`)
- `searchQuery` state with `useState`; the `TextInput` is controlled (`value` + `onChangeText`).
- The Clear button renders only when the input is non-empty. The "Searching for: ..." preview renders only when `searchQuery.trim()` is non-empty. No filtering.
- Added `src/data/categories.ts` and the reusable `src/components/CategoryCard.tsx`.
- Home renders a 3-column `flexWrap` grid with `categories.map`, keyed by `category.id`. Tapping a card shows an `Alert` with its name.

### Assignment 3: Category navigation (tag `assignment-3`)
- Root `src/app/_layout.tsx` is now a `Stack`. The native tabs moved to `src/app/(tabs)/_layout.tsx`, and Home and Explore moved into `(tabs)/`.
- Added the single dynamic route `src/app/category/[id].tsx` (typed params, `find`, `Stack.Screen` title with `?.` and `??`).
- Home's category tap now calls `router.push(...)` instead of the A2 alert.
- Unknown IDs show **Category not found**. `unstable_settings.anchor = '(tabs)'` keeps Home under any category screen, so Back always works.

### Assignment 4: Product data + reusable cards (tag `assignment-4`)
- Added `src/data/products.ts` (the `Product` type and 12 products) and the reusable `src/components/ProductCard.tsx` (`product` + `onAdd`).
- The category screen renders filtered products with `ScrollView` + `map`. ADD shows a product-specific "Cart coming soon" alert.

### Assignment 5: Complete browsing experience (tag `assignment-5`)
- Replaced `ScrollView` + `map` with a 2-column `FlatList` (`renderItem`, `keyExtractor`, `numColumns={2}`, `columnWrapperStyle`).
- The category title and item count moved into `ListHeaderComponent`. `ListEmptyComponent` explains a valid category with no products.
- Added the **Campus Merch** category (no products yet) as a permanent, demo-friendly empty-state test. "Category not found" stays a separate view.
- Final README: navigation flow, folder tree, models, test scenarios, screenshots, tags, demo checklist. Viva answers are in `docs/VIVA.md`.
