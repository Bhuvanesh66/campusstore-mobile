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

## Current milestone: Assignment 1 (static home shell)

| Screen | What it shows |
| --- | --- |
| Home (`src/app/index.tsx`) | Header with app name, tagline, open-hours badge and a location row (`flexDirection: 'row'`), a search `TextInput`, three highlight tiles, and a `ScrollView` with the **Shop by Category** title and intro text |
| Explore (`src/app/explore.tsx`) | Static store hours, location and "how browsing works" info |

## Folder tree

```text
src/
  app/
    _layout.tsx     # native tabs: Home + Explore
    index.tsx       # Home screen
    explore.tsx     # Explore screen
```

## Screenshots

| Home | Explore |
| --- | --- |
| ![Home](docs/screenshots/a1-home.png) | ![Explore](docs/screenshots/a1-explore.png) |

> Screenshots are Expo **web** previews at a phone-sized viewport. On Android/iOS the native tab bar sits at the bottom of the screen.

## Milestone changelog

### Assignment 1: Foundation (tag `assignment-1`)
- Replaced the Expo starter screens with the CampusStore Home and Explore screens.
- Home: `SafeAreaView` (from `react-native-safe-area-context`), header with a horizontal location row, search `TextInput` with an informative placeholder, and a `ScrollView` section titled "Shop by Category".
- All styles live in `StyleSheet.create`, and all text is inside `<Text>`.
