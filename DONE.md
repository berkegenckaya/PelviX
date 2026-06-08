# PelviX — Done Log

This file is append-only. Never edit past entries.
After completing each phase, append a new block below following the template in PHASES.md.

---

<!-- Phase completion entries go here -->

## Phase 0 — Foundation
Date: 2026-06-08
Status: ✅ Complete

### Completed
- Installed all dependencies: expo-router 56.2.9, react-native-reanimated 4.3.1, react-native-worklets 0.8.3, @react-native-async-storage/async-storage 2.2.0, expo-notifications 56.0.16, expo-haptics 56.0.3, @expo/vector-icons 15.1.1, zustand 5.0.14, react-native-gifted-charts 1.4.77
- Created full folder structure: app/(tabs)/, app/exercise/, components/, constants/, hooks/, store/, utils/, types/
- Created types/index.ts — Exercise, Session, UserStats, Difficulty
- Created constants/colors.ts — full Colors object
- Created constants/typography.ts — full Typography object
- Created constants/exercises.ts — all 4 exercises
- Created utils/storage.ts — typed AsyncStorage wrapper
- Created store/sessionStore.ts — Zustand session store
- Created app/_layout.tsx — Stack navigator with dark bg
- Created app/(tabs)/_layout.tsx — Tab navigator (Home, Progress, Settings)
- Created placeholder screens: index.tsx, progress.tsx, settings.tsx, exercise/[id].tsx, done.tsx
- Configured package.json main → expo-router/entry
- Configured app.json — scheme, dark mode, expo-router + expo-notifications plugins, typedRoutes
- Created babel.config.js with babel-preset-expo
- Configured eslint (flat config, eslint-config-expo 56.0.4)

### Blockers
- none

### Notes
- react upgraded from 19.2.3 → 19.2.7 to satisfy react-dom peer dep from expo-router's radix-ui transitive deps
- expo lint --no-error-on-unmatched-pattern required because components/ is empty until Phase 2

---

## Phase 1 — Data Layer
Date: 2026-06-08
Status: ✅ Complete

### Completed
- utils/streakUtils.ts — calculateNewStreak, updateWeeklyCompletions, buildUpdatedStats (pure functions)
- utils/timerUtils.ts — getNextPhase, getPhaseDuration, calcTotalSeconds (pure functions)
- utils/storage.ts — already complete from Phase 0
- hooks/useStreak.ts — loads stats from storage, exposes streak/longestStreak/weeklyCompletions/incrementStreak
- hooks/useSessionHistory.ts — loads sessions, saveSession, getRecentSessions, getWeeklyCount
- hooks/useTimer.ts — full state machine: idle→hold↔rest×N→done, toggle/skip/reset, onDone callback
- store/sessionStore.ts — already complete from Phase 0
- Jest configured with jest-expo preset
- utils/__tests__/streakUtils.test.ts — 11 tests
- utils/__tests__/timerUtils.test.ts — 9 tests

### Test Results
- streakUtils: 11/11 passing
- timerUtils: 9/9 passing
- Total: 20/20

### Blockers
- none

### Notes
- tsconfig types: ["jest"] added for test file type checking
- @types/jest 30.x required for Jest 29 compatibility