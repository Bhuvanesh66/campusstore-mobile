# CampusStore

CampusStore is a mobile app for browsing campus essentials: stationery, snacks, study gear, bottles and room essentials. It is a **browsing interface only**. There is no login, cart, checkout or backend.

Built with **Expo (SDK 58) + React Native + TypeScript + Expo Router**, using only the concepts from Class 1 and Class 2.

## Run it

```bash
npm install
npx expo start        # then press a (Android), i (iOS) or scan the QR code with Expo Go
```

Useful checks:

```bash
npm run typecheck     # tsc --noEmit
npm run lint          # expo lint
```

## Current milestone: Assignment 4 (product data + reusable cards)

| Screen | What it shows |
| --- | --- |
| Home (`src/app/(tabs)/index.tsx`) | Header, controlled search with Clear button and preview, and the category grid. Tapping a card **navigates** to that category |
| Explore (`src/app/(tabs)/explore.tsx`) | Store info, plus a "Route checks" button that opens `/category/999` |
| Category (`src/app/category/[id].tsx`) | One dynamic screen for every category. It shows the category header and a 2-column grid of **only that category's products** (`products.filter(...)` + `ScrollView` + `map`). Shows **Category not found** for unknown IDs |

Each `ProductCard` shows an image, a name of at most 2 lines, the pack size, a `₹` price and an **ADD** button. ADD only shows a product-specific "Cart coming soon" alert. There is no cart state.

## Navigation flow

```text
Root Stack (src/app/_layout.tsx)
├── (tabs)  ── native tabs (src/app/(tabs)/_layout.tsx)
│   ├── index    Home     ── tap category ──► router.push({ pathname: '/category/[id]', params: { id } })
│   └── explore  Explore  ── "Open /category/999" ──► router.push(... id: '999')
└── category/[id]  Category detail (header title = category?.name ?? 'Category')
        ◄── Back (header arrow or "Back to Home" button)
```

## Folder tree

```text
src/
  app/
    _layout.tsx         # root Stack (tabs are the anchor screen)
    (tabs)/
      _layout.tsx       # native tabs: Home + Explore
      index.tsx         # Home screen
      explore.tsx       # Explore screen
    category/
      [id].tsx          # single dynamic category screen
  components/
    CategoryCard.tsx    # reusable card: category + onPress callback
    ProductCard.tsx     # reusable card: product + onAdd callback
  data/
    categories.ts       # Category type + local categories array
    products.ts         # Product type + local products array
```

## TypeScript model

```ts
export type Category = { id: string; name: string; image: string };
export const categories: Category[] = [/* 5 campus categories */];

export type Product = {
  id: string;
  categoryId: string; // must equal a Category.id
  name: string;
  price: number;      // rupees; the UI adds the ₹ symbol
  quantity: string;   // pack size, e.g. "Pack of 5"
  image: string;
};
export const products: Product[] = [/* 12 campus products */];
```

| Category | Products |
| --- | --- |
| Stationery | Spiral Notebook, Gel Pen Set, Pastel Highlighter Set |
| Snacks | Masala Peanuts, Granola Bars, Instant Noodles |
| Study Gear | Scientific Calculator, Clip-on LED Study Lamp |
| Bottles | Steel Water Bottle, Insulated Coffee Tumbler |
| Room Essentials | Laundry Mesh Bags, Extension Board with USB |

## Screenshots

| Products in Stationery | Unknown ID (`/category/999`) |
| --- | --- |
| ![Products](docs/screenshots/a4-products.png) | ![Not found](docs/screenshots/a3-not-found.png) |

> Screenshots are Expo **web** previews at a phone-sized viewport. On Android/iOS the native tab bar sits at the bottom of the screen.

## Milestone changelog

### Assignment 1: Foundation (tag `assignment-1`)
- Replaced the Expo starter screens with the CampusStore Home and Explore screens.
- Home: `SafeAreaView` (from `react-native-safe-area-context`), header with a horizontal location row, search `TextInput` with an informative placeholder, and a `ScrollView` section titled "Shop by Category".
- All styles live in `StyleSheet.create`, and all text is inside `<Text>`.

### Assignment 2: Interactive home + categories (tag `assignment-2`)
- `searchQuery` state with `useState`; the `TextInput` is controlled (`value` + `onChangeText`).
- The Clear button renders only when the input is non-empty. The "Searching for: ..." preview renders only when `searchQuery.trim()` is non-empty. No filtering yet.
- Added `src/data/categories.ts` (the `Category` type and 5 campus categories) and the reusable `src/components/CategoryCard.tsx` (`category` prop + typed `onPress` callback, accessible `Pressable`, `Image`, name).
- Home renders a 3-column `flexWrap` grid with `categories.map`, keyed by `category.id`. Tapping a card shows an `Alert` with its name.

### Assignment 3: Category navigation (tag `assignment-3`)
- Root `src/app/_layout.tsx` is now a `Stack`. The existing native tabs moved to `src/app/(tabs)/_layout.tsx`, and Home and Explore moved into `(tabs)/`.
- Added a single dynamic route `src/app/category/[id].tsx`. It reads `useLocalSearchParams<{ id: string }>()`, looks the category up with `categories.find(...)`, and sets `<Stack.Screen options={{ title: category?.name ?? 'Category' }} />`.
- Home's category tap now calls `router.push({ pathname: '/category/[id]', params: { id: category.id } })` instead of the A2 alert.
- Unknown IDs (e.g. `/category/999`) show **Category not found** with a Back to Home button, without crashing.
- `unstable_settings.anchor = '(tabs)'` keeps Home under any category screen, so Back works even when the screen is opened from a direct link.

### Assignment 4: Product data + reusable cards (tag `assignment-4`)
- Added `src/data/products.ts`: the `Product` type and 12 campus products, with 2–3 in each of the 5 categories. Every `categoryId` matches a real `Category.id`.
- Added the reusable `src/components/ProductCard.tsx` with props `product: Product` and `onAdd: (product: Product) => void`. It shows the image, a name with `numberOfLines={2}`, the pack size, a `₹` price and an ADD `Pressable`.
- The category screen renders `products.filter((product) => product.categoryId === id)` as a 2-column grid with `ScrollView` + `map`, keyed by `product.id`.
- ADD shows a product-specific "Cart coming soon" `Alert`. There is no cart state, counter or storage.
- Unknown-category handling is unchanged.
