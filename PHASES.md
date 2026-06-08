# PelviX — Build Phases

This file is the build roadmap. Read it at the start of every session.
Before starting any phase, run the checklist. After completing a phase, append results to DONE.md.

---

## How to Use This File

1. Read the current phase
2. Run every item in **Pre-flight Checklist**
3. Build everything in **Tasks**
4. Run every item in **Exit Criteria** — all must pass before moving on
5. Append a summary block to `DONE.md`
6. Move to next phase

If a task is blocked or incomplete, note it in DONE.md under `## Blockers` and stop — do not start the next phase.

---

## Phase 0 — Foundation

**Goal:** Project scaffolded, all dependencies installed, folder structure in place, TypeScript compiles clean.

### Pre-flight Checklist
- [ ] CLAUDE.md is in project root and readable
- [ ] PHASES.md is in project root and readable
- [ ] Node 18+ is installed (`node -v`)
- [ ] Expo CLI is available (`npx expo --version`)
- [ ] No existing `/app` or `/components` folder conflicts

### Tasks

- [ ] Init Expo project: `npx create-expo-app PelviX --template blank-typescript`
- [ ] Install all dependencies:
  ```bash
  npx expo install expo-router react-native-reanimated
  npx expo install @react-native-async-storage/async-storage
  npx expo install expo-notifications expo-haptics
  npm install zustand
  npm install react-native-gifted-charts
  npm install @expo/vector-icons
  npx gluestack-ui@latest init
  ```
- [ ] Create full folder structure from CLAUDE.md:
  `app/`, `components/`, `constants/`, `hooks/`, `store/`, `utils/`, `types/`
- [ ] Create `types/index.ts` — `Exercise`, `Session`, `UserStats`, `Difficulty`
- [ ] Create `constants/colors.ts` — full `Colors` object from CLAUDE.md
- [ ] Create `constants/typography.ts` — full `Typography` object from CLAUDE.md
- [ ] Create `constants/exercises.ts` — all 4 exercises from CLAUDE.md
- [ ] Create `utils/storage.ts` — typed AsyncStorage wrapper (get/set for sessions + stats)
- [ ] Configure `app/_layout.tsx` — Gluestack provider + dark theme + expo-router Stack
- [ ] Configure `tsconfig.json` — strict mode on
- [ ] Add `.eslintrc.js` with RN + TypeScript rules

### Exit Criteria
- [ ] `npx tsc --noEmit` — zero errors
- [ ] `npx expo lint` — zero errors
- [ ] `npx expo start` — dev server starts without crash
- [ ] App opens on simulator/device — blank screen, no red box
- [ ] `Colors.red` and `Typography.h1` are importable and correct values

### DONE.md Entry Template
```
## Phase 0 — Foundation
Date: YYYY-MM-DD
Status: ✅ Complete / ❌ Blocked

### Completed
- list what was built

### Blockers
- none / describe issue

### Notes
- anything unexpected
```

---

## Phase 1 — Data Layer

**Goal:** All hooks and storage logic working and tested in isolation. No UI yet.

### Pre-flight Checklist
- [ ] Phase 0 exit criteria all passed (check DONE.md)
- [ ] `types/index.ts` exists with all interfaces
- [ ] `utils/storage.ts` exists with typed read/write functions
- [ ] `constants/exercises.ts` has all 4 exercises

### Tasks

- [ ] `utils/storage.ts` — implement fully:
  - `getSessions(): Promise<Session[]>`
  - `saveSession(s: Session): Promise<void>`
  - `getStats(): Promise<UserStats | null>`
  - `saveStats(s: UserStats): Promise<void>`
  - All functions return `null` on error, never throw to caller

- [ ] `hooks/useStreak.ts` — implement:
  - Load `UserStats` from storage on mount
  - `incrementStreak()` — compares today vs `lastSessionDate`, handles: same day (no-op), yesterday (increment), gap > 1 day (reset to 1)
  - Update `weeklyCompletions` (keep last 7 unique ISO dates)
  - Update `longestStreak` if current exceeds it
  - Expose: `{ streak, longestStreak, weeklyCompletions, incrementStreak, isLoading }`

- [ ] `hooks/useSessionHistory.ts` — implement:
  - Load sessions from storage on mount
  - `saveSession(session: Session): Promise<void>` — prepend to list, persist
  - `getRecentSessions(n: number): Session[]` — last N sessions
  - `getWeeklyCount(): number[]` — array of 7 numbers (Mon–Sun), sessions per day
  - Expose: `{ sessions, saveSession, getRecentSessions, getWeeklyCount, isLoading }`

- [ ] `store/sessionStore.ts` — Zustand store:
  - `activeSession: Partial<Session> | null`
  - `setActiveSession`, `clearSession`

- [ ] `hooks/useTimer.ts` — implement state machine:
  - States: `idle → playing → (hold ↔ rest) × N → done`
  - Internal: `elapsedInPhase`, `currentRep`, `currentSet`, `phase`, `isPlaying`
  - Derived: `timeLeft`, `progress` (0–1)
  - Actions: `toggle()`, `skip()`, `reset()`
  - On phase complete: auto-advance, no user tap needed
  - On all sets complete: call `onDone` callback with session data
  - Use `setInterval` with 1s tick, clear on unmount

- [ ] Write unit tests for pure logic:
  - `utils/streakUtils.ts` — extract `calculateNewStreak(stats, today)` as pure function
  - `utils/streakUtils.test.ts` — test: increment, reset, same-day guard, longest streak update
  - `utils/timerUtils.ts` — extract `getNextPhase(phase, rep, set, exercise)` as pure function
  - `utils/timerUtils.test.ts` — test: hold→rest, rest→hold, last rep→next set, last set→done

### Exit Criteria
- [ ] `npx tsc --noEmit` — zero errors
- [ ] All unit tests pass: `npx jest`
- [ ] `useTimer` advances from hold → rest → hold automatically in test
- [ ] `calculateNewStreak` handles all 3 date cases correctly
- [ ] `storage.getSessions()` returns `[]` (not null) when storage is empty
- [ ] `storage.getStats()` returns `null` (not crash) when storage is empty

### DONE.md Entry Template
```
## Phase 1 — Data Layer
Date: YYYY-MM-DD
Status: ✅ Complete / ❌ Blocked

### Completed
- list hooks/utils built

### Test Results
- streakUtils: X/X passing
- timerUtils: X/X passing

### Blockers
- none / describe issue

### Notes
- anything unexpected
```

---

## Phase 2 — Core Screens

**Goal:** HomeScreen and TimerScreen fully functional. User can browse exercises and complete a session.

### Pre-flight Checklist
- [ ] Phase 1 exit criteria all passed (check DONE.md)
- [ ] `useTimer` hook working and tested
- [ ] `useStreak` hook working
- [ ] `useSessionHistory` hook working
- [ ] `Colors` and `Typography` constants importable

### Tasks

- [ ] `components/ExerciseCard.tsx`:
  - Props: `exercise: Exercise`, `onPress: () => void`
  - Shows: name, description, `sets×reps · Xdk`, difficulty badge
  - Badge colors: easy=green, medium=amber, hard=red (from Colors)
  - `React.memo` wrapped

- [ ] `components/StreakBadge.tsx`:
  - Props: `streak: number`
  - Flame icon + count + "gün streak" label
  - Red tint background (`Colors.redDim`)

- [ ] `components/WeeklyCalendar.tsx`:
  - Props: `completions: string[]` (ISO date strings), `today: string`
  - 7 day pills (Pzt–Paz), filled red if date in completions
  - Today pill has red border

- [ ] `components/SetDots.tsx`:
  - Props: `total: number`, `current: number`, `completed: number`
  - Dots: gray=future, red=active, green=done

- [ ] `components/CircleTimer.tsx`:
  - Props: `progress: number` (0–1), `phase: 'hold' | 'rest' | 'idle'`, `timeLeft: number`
  - SVG circle with Reanimated animated stroke
  - Red stroke for hold, green for rest
  - Large `timeLeft` number in center
  - Phase label below number

- [ ] `app/(tabs)/index.tsx` — HomeScreen:
  - Wire `useStreak` → StreakBadge + WeeklyCalendar
  - FlatList of ExerciseCards from `EXERCISES` constant
  - Navigate to `/exercise/[id]` on card press
  - Screen background `Colors.bg`

- [ ] `app/exercise/[id].tsx` — TimerScreen:
  - Read `id` from params, look up exercise from `EXERCISES`
  - Wire `useTimer(exercise)` → CircleTimer + SetDots + rep/set counters
  - "Başla/Duraklat" button → `timer.toggle()`
  - "Atla" button → `timer.skip()`
  - On `onDone`: save session via `useSessionHistory.saveSession`, call `useStreak.incrementStreak`, navigate to `/done`
  - Back button → `router.back()` with confirm if session in progress

- [ ] `app/done.tsx` — DoneScreen:
  - Read session data from Zustand `sessionStore`
  - Show: sets, total reps, formatted duration (`Xdk Ys`)
  - Show updated streak ("🔥 8 gün!")
  - "Ana ekrana dön" → `router.replace('/')` + `clearSession()`

### Exit Criteria
- [ ] `npx tsc --noEmit` — zero errors
- [ ] App opens on HomeScreen with 4 exercise cards
- [ ] Tapping a card navigates to TimerScreen
- [ ] Timer counts down hold phase, auto-switches to rest, auto-switches back
- [ ] All sets complete → navigates to DoneScreen
- [ ] DoneScreen shows correct sets, reps, duration
- [ ] Streak increments by 1 after session
- [ ] Weekly calendar dot fills for today
- [ ] Back navigation from TimerScreen works

### DONE.md Entry Template
```
## Phase 2 — Core Screens
Date: YYYY-MM-DD
Status: ✅ Complete / ❌ Blocked

### Completed
- list components and screens built

### Manual Test Results
- [ ] Home → Timer → Done full flow
- [ ] Streak increments
- [ ] Weekly dot fills
- [ ] Timer phases auto-advance
- [ ] Back nav works

### Blockers
- none / describe issue

### Notes
- anything unexpected
```

---

## Phase 3 — Progress Screen

**Goal:** ProgressScreen showing history, charts, and lifetime stats.

### Pre-flight Checklist
- [ ] Phase 2 exit criteria all passed (check DONE.md)
- [ ] At least 3 sessions saved in local storage (complete Phase 2 sessions first)
- [ ] `useSessionHistory.getWeeklyCount()` returns correct data
- [ ] `react-native-gifted-charts` installed

### Tasks

- [ ] `app/(tabs)/progress.tsx` — ProgressScreen:
  - Lifetime stat cards row: total sessions, total reps, longest streak
  - Weekly bar chart: last 7 days, bar height = sessions that day, use `react-native-gifted-charts` BarChart
  - Chart colors: bar fill `Colors.red`, background `Colors.surface`
  - Section: "Son Antrenmanlar" — FlatList of last 10 sessions
  - Each session row: exercise name, date formatted (`"3 Haziran, Sal"`), duration

- [ ] `utils/dateUtils.ts`:
  - `formatDate(iso: string): string` — Turkish locale date format
  - `getLast7Days(): string[]` — array of last 7 ISO date strings (Mon–Sun order)
  - `getDayLabel(iso: string): string` — "Pzt", "Sal", etc.

- [ ] `components/SessionRow.tsx`:
  - Props: `session: Session`, `exerciseName: string`
  - Shows: exercise name, formatted date, duration in minutes
  - `React.memo` wrapped

- [ ] Bottom tab navigator: Home + Progress tabs with icons

### Exit Criteria
- [ ] `npx tsc --noEmit` — zero errors
- [ ] ProgressScreen renders without crash
- [ ] Bar chart shows correct session counts per day
- [ ] Lifetime stats are accurate (match sessions in storage)
- [ ] Session list shows correct exercise names and dates
- [ ] Tab navigation between Home and Progress works

### DONE.md Entry Template
```
## Phase 3 — Progress Screen
Date: YYYY-MM-DD
Status: ✅ Complete / ❌ Blocked

### Completed
- list what was built

### Manual Test Results
- [ ] Chart renders with data
- [ ] Stats are accurate
- [ ] Tab navigation works
- [ ] Session list shows correct data

### Blockers
- none / describe issue

### Notes
```

---

## Phase 4 — Polish & Notifications

**Goal:** Haptic feedback, daily reminder notifications, settings screen, app feels complete.

### Pre-flight Checklist
- [ ] Phase 3 exit criteria all passed (check DONE.md)
- [ ] `expo-haptics` installed
- [ ] `expo-notifications` installed
- [ ] All previous phases DONE.md entries marked ✅ Complete

### Tasks

- [ ] Haptic feedback:
  - `expo-haptics` — `impactAsync(Medium)` on timer phase change (hold→rest, rest→hold)
  - `notificationAsync()` on session complete
  - `selectionAsync()` on exercise card tap

- [ ] `app/(tabs)/settings.tsx` — SettingsScreen:
  - Daily reminder toggle (on/off)
  - Reminder time picker (default: 20:00)
  - "Streak'i Sıfırla" button with confirmation alert
  - App version display
  - Tab icon: settings gear

- [ ] `hooks/useNotifications.ts`:
  - `requestPermissions(): Promise<boolean>`
  - `scheduleDaily(hour: number, minute: number): Promise<void>` — schedules repeating daily notification
  - `cancelAll(): Promise<void>`
  - `isScheduled: boolean`

- [ ] Notification content:
  - Title: "PelviX 💪"
  - Body: rotates between 3 motivational messages (Turkish)

- [ ] Loading states: all screens show skeleton/spinner while data loads from AsyncStorage

- [ ] Error states: if storage fails, show friendly Turkish error message

- [ ] App icon + splash screen (placeholder assets ok for v1)

### Exit Criteria
- [ ] `npx tsc --noEmit` — zero errors
- [ ] Haptic fires on phase change (test on real device)
- [ ] Notification permission prompt appears on first launch
- [ ] Scheduling a reminder → notification arrives at set time
- [ ] Settings screen accessible via tab
- [ ] Streak reset works with confirmation
- [ ] No loading flash/jump on HomeScreen

### DONE.md Entry Template
```
## Phase 4 — Polish & Notifications
Date: YYYY-MM-DD
Status: ✅ Complete / ❌ Blocked

### Completed
- list what was built

### Manual Test Results
- [ ] Haptics fire on real device
- [ ] Notification scheduled and received
- [ ] Settings screen functional
- [ ] No loading flashes

### Blockers
- none / describe issue

### Notes
```

---

## Phase 5 — Build & Release

**Goal:** Production builds generated, tested on real devices, ready for store submission.

### Pre-flight Checklist
- [ ] Phase 4 exit criteria all passed (check DONE.md)
- [ ] EAS account configured (`eas whoami`)
- [ ] `app.json` has correct `bundleIdentifier` (iOS) and `package` (Android)
- [ ] App icon and splash screen assets ready (1024×1024 PNG)
- [ ] Privacy policy URL ready (required for health apps)

### Tasks

- [ ] `eas.json` — configure preview + production profiles
- [ ] `app.json` — set name, slug, version, icons, splash, permissions
- [ ] iOS permissions in `app.json`:
  - `NSHealthShareUsageDescription` — not needed v1
  - No special permissions required for local-only app
- [ ] Android permissions: none special required for v1
- [ ] Build preview (internal testing):
  ```bash
  npx eas build --platform ios --profile preview
  npx eas build --platform android --profile preview
  ```
- [ ] Test preview builds on real iOS + Android devices
- [ ] Fix any device-specific issues
- [ ] Build production:
  ```bash
  npx eas build --platform ios --profile production
  npx eas build --platform android --profile production
  ```
- [ ] Submit:
  ```bash
  npx eas submit --platform ios
  npx eas submit --platform android
  ```

### Exit Criteria
- [ ] Preview builds install and run on real iOS device
- [ ] Preview builds install and run on real Android device
- [ ] Full Home → Timer → Done flow works on real devices
- [ ] Haptics work on real devices
- [ ] Notifications work on real devices
- [ ] No console errors or warnings in production build
- [ ] Production builds generated without errors
- [ ] App submitted to App Store Connect + Google Play Console

### DONE.md Entry Template
```
## Phase 5 — Build & Release
Date: YYYY-MM-DD
Status: ✅ Complete / ❌ Blocked

### Build Info
- iOS build ID: ...
- Android build ID: ...
- App version: 1.0.0

### Device Tests
- [ ] iOS (device model): pass/fail
- [ ] Android (device model): pass/fail

### Submission
- [ ] App Store Connect: submitted / pending review
- [ ] Google Play Console: submitted / pending review

### Blockers
- none / describe issue

### Notes
```

---

## Quick Reference

| Phase | Goal | Key Output |
|---|---|---|
| 0 | Foundation | Scaffold + deps + types |
| 1 | Data Layer | Hooks + storage + tests |
| 2 | Core Screens | Home + Timer + Done |
| 3 | Progress | Charts + history |
| 4 | Polish | Haptics + notifications + settings |
| 5 | Release | Production builds + store submission |

**Never skip a phase. Never start the next phase with failing exit criteria.**