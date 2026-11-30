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

## Current milestone: Assignment 3 (category navigation)

| Screen | What it shows |
| --- | --- |
| Home (`src/app/(tabs)/index.tsx`) | Header, controlled search with Clear button and preview, and the category grid. Tapping a card **navigates** to that category |
| Explore (`src/app/(tabs)/explore.tsx`) | Store info, plus a "Route checks" button that opens `/category/999` |
| Category (`src/app/category/[id].tsx`) | One dynamic screen for every category: name, image, ID and a "Products coming next" placeholder. Shows **Category not found** for unknown IDs |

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
  data/
    categories.ts       # Category type + local categories array
```

## TypeScript model

```ts
export type Category = { id: string; name: string; image: string };
export const categories: Category[] = [/* 5 campus categories */];
```

## Screenshots

| Category detail (`/category/snacks`) | Unknown ID (`/category/999`) |
| --- | --- |
| ![Category](docs/screenshots/a3-category.png) | ![Not found](docs/screenshots/a3-not-found.png) |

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
