# CryptoApp

A React Native mobile app for commission tracking and investor management, built for financial advisors and investment managers. Features a dark theme with gold accents.

## Tech Stack

- **React Native** 0.81.5 with **React** 19.1.0
- **Expo** 54 (managed workflow)
- **TypeScript** 5.9
- **React Navigation** 7.x (Native Stack + Bottom Tabs)
- **Expo Linear Gradient** for gradient UI components
- **React Native Reanimated** for animations

## Features

- **Dashboard** — Commission balance (INR & USDT), lifetime earnings, stats, target milestones, and quick actions
- **Investor Management** — Search, filter (All/Active/Dormant), and view detailed investor profiles
- **Investor Details** — Investment overview, commission breakdown, and individual investment list
- **Commission Tracking** — Timeline view, breakdown (one-time vs recurring), monthly averages, and milestone tracking
- **Earnings** — Placeholder (coming soon)
- **Profile** — Placeholder (coming soon)

## Project Structure

```
src/
├── App.tsx                  # Main app wrapper (fonts, theme, navigation)
├── screens/                 # App screens
│   ├── HomeScreen.tsx       # Dashboard
│   ├── InvestorsScreen.tsx  # Investor list with search/filter
│   ├── InvestorDetailScreen.tsx
│   ├── CommissionsScreen.tsx
│   ├── EarningsScreen.tsx   # Placeholder
│   └── ProfileScreen.tsx    # Placeholder
├── navigation/
│   ├── RootNavigator.tsx    # Stack navigator (tabs + modal screens)
│   └── BottomTabNavigator.tsx # 4-tab bottom navigation
├── components/
│   ├── home/                # Dashboard components
│   ├── investors/           # Investor list components
│   ├── investor-detail/     # Investor detail components
│   ├── commissions/         # Commission screen components
│   └── ui/                  # Reusable UI components (Card, PlaceholderScreen)
├── constants/
│   └── theme.ts             # Design tokens (colors, spacing, typography)
├── data/                    # Mock/dummy data (no API yet)
└── utils/
    └── formatters.ts        # Currency formatting (INR, USD)
```

## Prerequisites

Make sure you have the following installed before getting started:

- **Node.js** (LTS version recommended, v18+)
- **Yarn** — install via `npm install -g yarn`
- **Expo CLI** — install via `npm install -g expo-cli`
- **Android Studio** — required for Android builds (ensure an emulator is set up or connect a physical device via USB)
- **JDK 17** — required for Android Gradle builds
- **Xcode** (macOS only) — required for iOS builds

## Installation

1. **Clone the repository**

   ```bash
   git clone <your-repo-url>
   cd CryptoApp
   ```

2. **Install dependencies**

   ```bash
   yarn install
   ```

3. **Generate native projects** (required for running on device/emulator)

   ```bash
   npx expo prebuild --clean
   ```

   This generates the `android/` and `ios/` directories with native build files.

## Running the App

### Start the Expo dev server

```bash
yarn start
```

This launches the Metro bundler. From here you can press `a` for Android or `i` for iOS.

### Run on Android

```bash
yarn android
```

Make sure you have an Android emulator running or a device connected via USB with developer mode enabled.

### Run on iOS (macOS only)

```bash
yarn ios
```

Requires Xcode and an iOS simulator.

### Debug build on Android

```bash
yarn android:testbuild
```

Builds and installs a debug variant directly on a connected Android device.

## Build Scripts

| Script | Command | Description |
|--------|---------|-------------|
| Start dev server | `yarn start` | Launch Expo/Metro bundler |
| Run Android | `yarn android` | Build and run on Android |
| Run iOS | `yarn ios` | Build and run on iOS |
| Prebuild | `yarn prebuild` | Regenerate native projects (clean) |
| Build APK | `yarn android:buildapk` | Build release APK (`android/app/build/outputs/apk/`) |
| Build AAB | `yarn android:createbundle` | Build release AAB for Play Store |
| Install release locally | `yarn android:build:install_locally` | Build and install release variant on device |
| Debug build | `yarn android:testbuild` | Build and install debug variant on device |
| Clean Android | `yarn android:clean` | Clean Gradle caches and build artifacts |
| ADB reverse | `yarn android:connect` | Forward port 3000 for local dev server |

## Current Status

- All data is **mocked/static** — no backend API integration yet
- Earnings and Profile screens are **placeholders**
- UI is fully built with a dark theme and gold accent design system
- Supports both INR and USDT currency display
