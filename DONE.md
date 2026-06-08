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

---

## Phase 2 — Core Screens
Date: 2026-06-08
Status: ✅ Complete

### Completed
- components/ExerciseCard.tsx — card with difficulty badge, React.memo
- components/StreakBadge.tsx — flame icon + streak count + red tint bg
- components/WeeklyCalendar.tsx — 7 day dots with correct day-of-week labels
- components/SetDots.tsx — gray/red/green dot row for set progress
- components/CircleTimer.tsx — SVG circle + Reanimated strokeDashoffset animation, phase-aware colors
- hooks/useStreak.ts — added reload() function
- hooks/useSessionHistory.ts — added reload() function
- app/(tabs)/index.tsx — HomeScreen: streak badge, weekly calendar, FlatList of exercise cards
- app/exercise/[id].tsx — TimerScreen: CircleTimer, SetDots, counters, Başla/Duraklat/Atla buttons, back confirm
- app/done.tsx — DoneScreen: trophy, stat cards, streak display, Ana Ekrana Dön CTA
- react-native-svg installed for CircleTimer SVG rendering

### Manual Test Results
- [ ] Home → Timer → Done full flow
- [ ] Streak increments
- [ ] Weekly dot fills
- [ ] Timer phases auto-advance
- [ ] Back nav works

### Blockers
- none

### Notes
- useFocusEffect on HomeScreen triggers reload() so streak/dots refresh when returning from Done
- CircleTimer tracks phase via useRef, immediately resets animation on phase change, then withTiming for smooth per-tick fill

---

## Phase 3 — Progress Screen
Date: 2026-06-08
Status: ✅ Complete

### Completed
- utils/dateUtils.ts — formatDate (Turkish locale), getLast7Days, getDayLabel
- components/SessionRow.tsx — exercise name, meta (dk/set/tekrar), date; React.memo
- app/(tabs)/progress.tsx — lifetime stats row, weekly BarChart (gifted-charts), recent 10 sessions list
- expo-linear-gradient installed (gifted-charts fallback dependency)
- useFocusEffect on ProgressScreen reloads sessions + streak on tab focus

### Manual Test Results
- [ ] Bar chart renders with session data
- [ ] Lifetime stats are accurate
- [ ] Tab navigation Home ↔ Progress works
- [ ] Session list shows correct exercise names and dates
- [ ] Empty state shows when no sessions

### Blockers
- none

### Notes
- gifted-charts auto-falls back to expo-linear-gradient when react-native-linear-gradient is absent
- barTopLabel shows count above each bar that has sessions

---

## Phase 4 — Polish & Notifications
Date: 2026-06-08
Status: ✅ Complete

### Completed
- hooks/useNotifications.ts — scheduleDaily (expo-notifications daily trigger), cancelAll, AsyncStorage persistence (isEnabled, hour, minute, notif ID), requestPermissions
- hooks/useTimer.ts — haptics: impactAsync(Medium) on hold/rest phase change, notificationAsync(Success) on done
- components/ExerciseCard.tsx — selectionAsync haptic on card press
- app/_layout.tsx — Notifications.setNotificationHandler at module level (shouldShowAlert/Sound/Badge/Banner/List)
- app/(tabs)/settings.tsx — daily reminder toggle + hour/minute picker + "Saati Kaydet", streak reset destructive action with Alert confirmation, app version display, ActivityIndicator loading state
- app/(tabs)/index.tsx — ActivityIndicator loading state while useStreak.isLoading
- app/done.tsx — notificationAsync(Success) haptic on mount

### Manual Test Results
- [ ] Haptic fires on ExerciseCard press
- [ ] Haptic fires on hold/rest phase transition
- [ ] Haptic fires on done screen mount
- [ ] Notification toggle enables/disables daily reminder
- [ ] Time picker saves and reschedules notification
- [ ] Streak reset clears to 0 with confirmation alert
- [ ] Loading spinner shows on HomeScreen during streak load

### Blockers
- none

### Notes
- NotificationBehavior type in expo-notifications SDK 54 requires shouldShowBanner + shouldShowList in addition to shouldShowAlert
- react-native-worklets@0.8.3 required as Babel plugin peer dep for reanimated v4 (Expo Go compatible)
- CircleTimer uses RN Animated (not reanimated) due to Expo Go worklets JSI crash

---

## Phase 5 — Build & Release
Date: 2026-06-08
Status: 🔄 In Progress — builds pending

### Completed
- eas.json — preview + production + development profiles configured
- app.json — splash screen config added (contain, #0A0A0A bg), expo-blur plugin registered
- app.json — bundleIdentifier: com.pelvix.app (iOS), package: com.pelvix.app (Android) confirmed
- icon.png 1024×1024 ✅, splash-icon.png 1024×1024 ✅
- EAS account: meroving ✅
- npx tsc --noEmit — zero errors ✅
- Tab bar updated to iOS glass effect (expo-blur BlurView, intensity 80, tint dark)

### Next Steps (manual)
- Run: npx eas build --platform ios --profile preview
- Run: npx eas build --platform android --profile preview
- Test preview builds on real devices
- Run: npx eas build --platform ios --profile production
- Run: npx eas build --platform android --profile production
- Submit via: npx eas submit --platform ios / --platform android

### Blockers
- Privacy policy URL needed before App Store submission (health app requirement)
- Apple Developer account must have app registered in App Store Connect

### Notes
- expo-blur added to plugins in app.json for native build support
- autoIncrement: true in production profile — build number auto-bumps each EAS build