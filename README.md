# PelviX

Men's pelvic floor & sexual health app. Kegel exercise tracker with streak system, session history, and daily reminders. Built with React Native (Expo) for iOS and Android.

---

## Screenshots

> Add screenshots here after first build

---

## Features

- **4 guided exercises** — Quick Kegel, Long Hold, Pyramid, Breath + Kegel
- **Animated timer** — SVG circle countdown with hold/rest phase auto-advance
- **Streak tracking** — daily streak with 7-day weekly calendar view
- **Progress screen** — bar chart (last 7 days), lifetime stats, session history
- **Daily reminders** — configurable push notification via expo-notifications
- **Haptic feedback** — phase changes, session complete, card tap
- **Glass tab bar** — iOS-style blur navigation bar
- **100% local** — no account, no backend, AsyncStorage only

---

## Tech Stack

| Layer | Library |
|---|---|
| Framework | Expo SDK 54 (managed workflow) |
| Navigation | expo-router v6 (file-based) |
| Animation | react-native-reanimated v4 |
| State | Zustand |
| Storage | @react-native-async-storage/async-storage |
| Notifications | expo-notifications |
| Haptics | expo-haptics |
| Charts | react-native-gifted-charts |
| UI blur | expo-blur |
| Icons | @expo/vector-icons (Ionicons) |
| Language | TypeScript (strict mode) |

---

## Project Structure

```
PelviX/
├── app/
│   ├── (tabs)/
│   │   ├── index.tsx           # HomeScreen — exercise list + streak
│   │   ├── progress.tsx        # ProgressScreen — charts + history
│   │   └── settings.tsx        # SettingsScreen — reminders + reset
│   ├── exercise/
│   │   └── [id].tsx            # TimerScreen — animated countdown
│   └── done.tsx                # DoneScreen — session summary
├── components/
│   ├── CircleTimer.tsx         # SVG animated countdown circle
│   ├── ExerciseCard.tsx        # Home list card
│   ├── StreakBadge.tsx         # Flame + streak count
│   ├── WeeklyCalendar.tsx      # 7-day dot row
│   └── SetDots.tsx             # Set progress indicators
├── constants/
│   ├── colors.ts               # Design tokens
│   ├── exercises.ts            # All 4 exercise definitions
│   └── typography.ts
├── hooks/
│   ├── useTimer.ts             # Timer state machine (hold/rest phases)
│   ├── useStreak.ts            # Streak read/write + increment logic
│   ├── useSessionHistory.ts    # Session CRUD + weekly aggregation
│   └── useNotifications.ts     # Daily reminder scheduling
├── store/
│   └── sessionStore.ts         # Zustand — active session transfer
├── utils/
│   ├── storage.ts              # AsyncStorage typed wrapper
│   ├── streakUtils.ts          # Pure streak calculation functions
│   ├── timerUtils.ts           # Pure timer phase functions
│   └── dateUtils.ts            # Turkish locale date formatting
└── types/
    └── index.ts                # Exercise, Session, UserStats, Difficulty
```

---

## Getting Started

### Prerequisites

- Node 18+
- Expo CLI: `npm install -g expo-cli`
- iOS: Xcode + iOS Simulator, or Expo Go on a real device
- Android: Android Studio + AVD, or Expo Go on a real device

### Install

```bash
git clone https://github.com/your-org/pelvix.git
cd pelvix/PelviX
npm install
```

### Run

```bash
npx expo start          # Opens Expo dev menu
npx expo start --ios    # Opens iOS simulator directly
npx expo start --android
```

Scan the QR code with Expo Go (iOS/Android) to run on a real device.

---

## Building for Production

This project uses [EAS Build](https://docs.expo.dev/build/introduction/).

```bash
# Login
npx eas login

# Preview build (internal distribution, no store)
npx eas build --platform ios --profile preview
npx eas build --platform android --profile preview

# Production build
npx eas build --platform ios --profile production
npx eas build --platform android --profile production

# Submit to stores
npx eas submit --platform ios
npx eas submit --platform android
```

### App Identifiers

| Platform | Identifier |
|---|---|
| iOS | `com.pelvix.app` |
| Android | `com.pelvix.app` |

---

## Testing

```bash
npx jest                # Run all tests
npx jest --watch        # Watch mode
npx tsc --noEmit        # Type check only
npx expo lint           # Lint
```

Tests cover pure utility logic:

| File | Tests |
|---|---|
| `utils/streakUtils.ts` | 11 — increment, reset, same-day guard, longest streak |
| `utils/timerUtils.ts` | 9 — phase transitions, rep/set counting, done state |

---

## Design System

### Colors

```ts
bg:           #0A0A0A   // screen background
surface:      #111111   // cards
surfaceAlt:   #1A1A1A   // elevated surfaces
red:          #E53935   // primary action, active timer
redDim:       #3D1010   // red tint background
textPrimary:  #F5F5F5
textSecondary:#888888
border:       #222222
success:      #2E7D32
```

### Rules

- Dark only — no light mode
- Red for all primary actions and active states
- No shadows — use border + surface elevation
- Rounded corners: cards `16`, buttons `12`, pills `20`
- No gradients — flat surfaces only

---

## Roadmap

See [`FUTURE.md`](./FUTURE.md) for the full backlog.

### v1.1
- Onboarding flow (goal selection + level test)
- Badge / achievement system
- Weekly summary push notification
- Streak freeze (1 per month)

### v1.2
- Symptom journal
- 30-day structured program
- Premium paywall (RevenueCat)

### v2.0
- AI program recommendation (Claude API)
- Advanced analytics
- Content library
- Apple Watch support

---

## License

Private — all rights reserved.
