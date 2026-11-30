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

## Current milestone: Assignment 2 (interactive home + data-driven categories)

| Screen | What it shows |
| --- | --- |
| Home (`src/app/index.tsx`) | Header and location row, a **controlled** search input with a Clear button and a "Searching for: ..." preview, and a 3-column category grid built from `categories.map(...)` |
| Explore (`src/app/explore.tsx`) | Static store hours, location and "how browsing works" info |

Tapping a category card shows an `Alert` with that category's name. Navigation replaces this alert in Assignment 3.

## Folder tree

```text
src/
  app/
    _layout.tsx     # native tabs: Home + Explore
    index.tsx       # Home screen
    explore.tsx     # Explore screen
  components/
    CategoryCard.tsx  # reusable card: category + onPress callback
  data/
    categories.ts     # Category type + local categories array
```

## TypeScript model

```ts
export type Category = { id: string; name: string; image: string };
export const categories: Category[] = [/* 5 campus categories */];
```

## Screenshots

| Home with category grid | Search preview + Clear |
| --- | --- |
| ![Home](docs/screenshots/a2-home.png) | ![Search](docs/screenshots/a2-search.png) |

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
