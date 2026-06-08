@AGENTS.md
# PelviX — Claude Code Project Context

Men's pelvic floor & sexual health app. Kegel exercises, session tracking, streak system.
Built with React Native (Expo) + TypeScript. Target: iOS & Android.

## Session Start Protocol

At the start of every session, in this order:
1. Read `PHASES.md` — find the current phase (last incomplete one)
2. Read `DONE.md` — understand what has already been built
3. Run the Pre-flight Checklist for the current phase before writing any code
4. Only then begin the Tasks for that phase

Never skip the checklist. Never start a new phase without appending to DONE.md first.

---

## Bash Commands

```bash
npx expo start          # Dev server
npx expo start --ios    # iOS simulator
npx expo start --android
npx tsc --noEmit        # Type check (always run after changes)
npx expo lint           # Lint
npx eas build --platform ios --profile preview   # Preview build
npx eas build --platform android --profile preview
```

---

## Project Structure

```
PelviX/
├── app/                        # expo-router screens (file-based routing)
│   ├── (tabs)/
│   │   ├── index.tsx           # HomeScreen — exercise list + streak
│   │   ├── progress.tsx        # ProgressScreen — charts + history
│   │   └── settings.tsx        # SettingsScreen — reminders + profile
│   ├── exercise/
│   │   └── [id].tsx            # TimerScreen — countdown + phases
│   └── done.tsx                # DoneScreen — session summary
├── components/
│   ├── CircleTimer.tsx         # Animated circular countdown (reanimated)
│   ├── ExerciseCard.tsx        # Home list item
│   ├── StreakBadge.tsx
│   ├── WeeklyCalendar.tsx
│   └── SetDots.tsx
├── constants/
│   ├── colors.ts               # Design tokens (see palette below)
│   ├── exercises.ts            # All exercise definitions
│   └── typography.ts
├── hooks/
│   ├── useTimer.ts             # Timer logic (hold/rest phases)
│   ├── useStreak.ts            # Streak read/write via AsyncStorage
│   └── useSessionHistory.ts
├── store/
│   └── sessionStore.ts         # Zustand store for session state
├── utils/
│   └── storage.ts              # AsyncStorage wrapper (typed)
└── types/
    └── index.ts                # Shared TS types
```

---

## Tech Stack

| Layer | Library |
|---|---|
| Framework | Expo SDK 52+ (bare or managed) |
| Navigation | expo-router v4 |
| Animation | react-native-reanimated v3 |
| State | Zustand |
| Storage | @react-native-async-storage/async-storage |
| Notifications | expo-notifications |
| Icons | @expo/vector-icons (Ionicons) |
| Charts | react-native-gifted-charts |
| Types | TypeScript strict mode |

---

## Design System

### Color Palette

```ts
// constants/colors.ts
export const Colors = {
  // Backgrounds
  bg: '#0A0A0A',          // screen background
  surface: '#111111',     // cards, bottom sheets
  surfaceAlt: '#1A1A1A',  // elevated surfaces

  // Primary
  red: '#E53935',         // primary action, active state
  redDim: '#3D1010',      // red tint background
  redMuted: '#7B1E1E',    // secondary red

  // Text
  textPrimary: '#F5F5F5',
  textSecondary: '#888888',
  textMuted: '#444444',

  // UI
  border: '#222222',
  success: '#2E7D32',
  white: '#FFFFFF',
}
```

### Typography

```ts
// constants/typography.ts
export const Typography = {
  h1: { fontSize: 28, fontWeight: '700' as const, letterSpacing: -0.5 },
  h2: { fontSize: 22, fontWeight: '600' as const, letterSpacing: -0.3 },
  h3: { fontSize: 17, fontWeight: '600' as const },
  body: { fontSize: 15, fontWeight: '400' as const, lineHeight: 22 },
  caption: { fontSize: 12, fontWeight: '400' as const },
  mono: { fontSize: 13, fontFamily: 'monospace' as const },
}
```

### Design Rules

- **Dark only** — no light mode. All screens use `bg: #0A0A0A`
- **Red for action** — primary buttons, active timers, streak flame
- **No shadows** — use border + surface elevation instead
- **Rounded corners** — cards: `borderRadius: 16`, buttons: `borderRadius: 12`, pills: `borderRadius: 20`
- **Spacing scale** — 4, 8, 12, 16, 24, 32, 48 (multiples of 4)
- **No gradients** — flat surfaces only
- **Minimal borders** — `1px solid #222222` only where needed for separation
- **Typography weight** — heavy (700) for numbers/stats, medium (600) for labels, regular (400) for body

---

## Exercise Data Model

```ts
// types/index.ts
export type Difficulty = 'easy' | 'medium' | 'hard'

export interface Exercise {
  id: string
  name: string
  description: string
  instruction: string       // what to do during "hold" phase
  holdSeconds: number       // contract duration
  restSeconds: number       // relax duration
  repsPerSet: number
  sets: number
  difficulty: Difficulty
  durationMinutes: number   // estimated total
  benefits: string[]        // shown on detail screen
}

export interface Session {
  id: string
  exerciseId: string
  completedAt: string       // ISO 8601
  totalSets: number
  totalReps: number
  durationSeconds: number
}

export interface UserStats {
  streak: number
  longestStreak: number
  totalSessions: number
  lastSessionDate: string | null   // ISO date string YYYY-MM-DD
  weeklyCompletions: string[]      // array of ISO date strings
}
```

---

## Exercises Definition

```ts
// constants/exercises.ts — all 4 exercises
export const EXERCISES: Exercise[] = [
  {
    id: 'quick-kegel',
    name: 'Hızlı Kegel',
    description: 'Hızlı kasıp bırakma. Başlangıç için ideal.',
    instruction: 'Kasları hızlıca sık ve bırak',
    holdSeconds: 1,
    restSeconds: 1,
    repsPerSet: 10,
    sets: 3,
    difficulty: 'easy',
    durationMinutes: 4,
    benefits: ['Kas farkındalığı', 'Başlangıç kontrolü'],
  },
  {
    id: 'long-hold',
    name: 'Uzun Tutma',
    description: '10 saniye tutarak derin kas çalışması.',
    instruction: 'Kasları sık ve 10 saniye tut',
    holdSeconds: 10,
    restSeconds: 10,
    repsPerSet: 8,
    sets: 4,
    difficulty: 'medium',
    durationMinutes: 6,
    benefits: ['Dayanıklılık', 'Uzun süreli kontrol'],
  },
  {
    id: 'pyramid',
    name: 'Piramit',
    description: 'Artan sürelerle güçlendirme protokolü.',
    instruction: 'Her sette 2sn daha uzun tut',
    holdSeconds: 5,
    restSeconds: 5,
    repsPerSet: 6,
    sets: 5,
    difficulty: 'hard',
    durationMinutes: 8,
    benefits: ['Maksimum güçlendirme', 'Progresif yüklenme'],
  },
  {
    id: 'breath-kegel',
    name: 'Nefes + Kegel',
    description: 'Diyafram nefesiyle senkronize çalışma.',
    instruction: 'Nefes verirken kas, alırken bırak',
    holdSeconds: 3,
    restSeconds: 3,
    repsPerSet: 8,
    sets: 3,
    difficulty: 'medium',
    durationMinutes: 5,
    benefits: ['Sinir-kas bağlantısı', 'Nefes kontrolü'],
  },
]
```

---

## Key Screen Specs

### HomeScreen (`app/(tabs)/index.tsx`)
- Top: streak card (red flame icon + count + "gün" label)
- Weekly dots row: 7 circles, filled red if session that day
- Section: "Egzersizler" — FlatList of ExerciseCards
- Each card: exercise name, meta (sets×reps · duration), difficulty badge
- Tap card → navigate to `/exercise/[id]`

### TimerScreen (`app/exercise/[id].tsx`)
- Receive exercise by id, look up from EXERCISES constant
- CircleTimer: SVG circle, Reanimated for smooth progress
  - Green stroke (#2E7D32) = rest phase
  - Red stroke (#E53935) = hold/contract phase
- Large countdown number center of circle
- Phase label below ("Kas!" / "Dinlen" / "Hazır")
- Rep and set counter below timer
- SetDots row showing progress
- Two buttons: "Atla" (ghost) + "Başla/Duraklat" (red filled)
- On finish → save session to AsyncStorage → navigate to `/done`

### DoneScreen (`app/done.tsx`)
- Pass session data via router params or Zustand
- Large checkmark or trophy
- 3 stat cards: sets, total reps, duration
- Streak increment display ("🔥 8 gün!")
- CTA button: "Ana ekrana dön" → navigate to home + reset stack

### ProgressScreen (`app/(tabs)/progress.tsx`)
- Weekly bar chart (last 7 days, sessions per day)
- Lifetime stats row: total sessions, total reps, longest streak
- Recent sessions list (last 10, each showing exercise name + date + duration)

---

## State & Storage

### Zustand store (`store/sessionStore.ts`)
```ts
interface SessionStore {
  activeSession: Partial<Session> | null
  setActiveSession: (s: Partial<Session>) => void
  clearSession: () => void
}
```

### AsyncStorage keys
```ts
const KEYS = {
  SESSIONS: 'pelvix:sessions',          // Session[]
  STATS: 'pelvix:stats',               // UserStats
}
```

### Streak logic (in `hooks/useStreak.ts`)
- On session complete: compare `lastSessionDate` with today
- If yesterday → increment streak
- If today (already done) → no change
- If gap > 1 day → reset streak to 1
- Update `weeklyCompletions` array (keep last 7 unique dates)

---

## Timer Logic (`hooks/useTimer.ts`)

```
phases per rep: [hold → rest] × repsPerSet
sets: repeat repsPerSet block × sets
total phases: sets × repsPerSet × 2

state machine:
  idle → playing → (hold ↔ rest) × N → done
```

- Use `setInterval` with 1s tick
- Track `elapsedInPhase`, `currentRep`, `currentSet`, `phase`
- On phase end: auto-advance (no user tap needed)
- Expose: `{ timeLeft, phase, currentRep, currentSet, progress, isPlaying, toggle, skip, reset }`

---

## Code Style

- TypeScript strict mode — no `any`, no `@ts-ignore`
- Functional components only — no class components
- Named exports for components, default export for screens
- Props interface above every component (`interface Props { ... }`)
- `StyleSheet.create()` at bottom of every file
- No inline styles except one-off dynamic values (e.g., `{ width: progress * 100 + '%' }`)
- Constants in SCREAMING_SNAKE_CASE, components in PascalCase, hooks in camelCase with `use` prefix
- Import order: React → RN core → expo → third-party → local (components → hooks → utils → types → constants)

---

## Engineering Principles

### Screens Are Thin

Screens only do three things: layout, navigation, and wiring hooks together.
No business logic, no direct storage calls, no complex state inside a screen.

```ts
// ✅ correct — screen is thin
export default function TimerScreen() {
  const { exercise } = useLocalSearchParams()
  const timer = useTimer(exercise)
  const { saveSession } = useSessionHistory()

  return <TimerView {...timer} onDone={saveSession} />
}

// ❌ wrong — business logic in screen
export default function TimerScreen() {
  const [elapsed, setElapsed] = useState(0)
  const [phase, setPhase] = useState('hold')
  useEffect(() => {
    const interval = setInterval(() => { /* ... 50 lines of logic */ }, 1000)
    return () => clearInterval(interval)
  }, [])
  // ...
}
```

### One Responsibility Per File

Every file does one thing. If you find yourself writing "and" to describe what a file does, split it.

- `useTimer.ts` — manages countdown state only
- `useStreak.ts` — reads/writes streak only
- `storage.ts` — AsyncStorage wrapper only, no business logic
- `ExerciseCard.tsx` — renders one card, receives all data via props

### Component Reusability Rules

A component is reusable if it:
- Receives all data via props (no internal data fetching)
- Has no hardcoded strings — text comes from props or constants
- Has no navigation calls inside — onPress callbacks are passed in
- Works in isolation (can be rendered in a hypothetical Storybook)

```ts
// ✅ reusable
interface Props {
  label: string
  value: number
  color?: string
}
export const StatCard = ({ label, value, color }: Props) => { ... }

// ❌ not reusable — hardcoded and coupled
export const StreakCard = () => {
  const streak = useStreakStore(s => s.streak) // fetches own data
  return <View><Text>🔥 {streak} gün</Text></View>
}
```

### Refactor Triggers

Refactor immediately when you see any of these:

- A screen file exceeds ~120 lines — extract logic to a hook
- A component file exceeds ~80 lines — split into sub-components
- The same logic appears in 2+ places — extract to `utils/` or a shared hook
- A `useEffect` has more than 10 lines — it belongs in a hook
- A function has more than 3 parameters — introduce an options object
- A component has more than 5 props — consider splitting the component

### Hook Design Rules

Hooks own all stateful logic. Follow this pattern:

```ts
// hooks/useTimer.ts
export function useTimer(exercise: Exercise) {
  // internal state — not exposed directly
  const [elapsedInPhase, setElapsedInPhase] = useState(0)
  const [currentRep, setCurrentRep] = useState(1)
  const [currentSet, setCurrentSet] = useState(1)
  const [phase, setPhase] = useState<'hold' | 'rest' | 'idle'>('idle')
  const [isPlaying, setIsPlaying] = useState(false)

  // derived values — computed, not stored
  const timeLeft = phase === 'hold'
    ? exercise.holdSeconds - elapsedInPhase
    : exercise.restSeconds - elapsedInPhase
  const progress = elapsedInPhase / (phase === 'hold' ? exercise.holdSeconds : exercise.restSeconds)

  // actions — clean API surface
  const toggle = useCallback(() => setIsPlaying(p => !p), [])
  const skip = useCallback(() => { /* advance phase */ }, [])
  const reset = useCallback(() => { /* reset all state */ }, [])

  // return only what consumers need
  return { timeLeft, progress, phase, currentRep, currentSet, isPlaying, toggle, skip, reset }
}
```

Rules:
- Derived values are computed (not stored in state) to avoid sync bugs
- Expose a clean, minimal API — internals stay inside the hook
- Use `useCallback` on all returned functions to prevent render loops
- One hook = one domain (timer state, session history, streak — never mixed)

### Error Handling

Every async operation must handle errors explicitly. Never swallow errors silently.

```ts
// ✅ correct
const loadStats = async (): Promise<UserStats | null> => {
  try {
    return await storage.getStats()
  } catch (error) {
    console.error('[useStreak] Failed to load stats:', error)
    return null
  }
}

// ❌ wrong — silent failure
const loadStats = async () => {
  const stats = await storage.getStats()
  return stats
}
```

- All storage reads return `T | null` — callers handle null explicitly
- Log errors with `[FileName]` prefix for easy filtering
- Show user-facing fallback state when data fails to load, never crash

### Performance Rules

Apply these only when there is a measurable problem — not preemptively.

- `React.memo` on list items (`ExerciseCard`, `SessionRow`) that receive stable props
- `useCallback` on all functions returned from hooks (prevents child re-renders)
- `useMemo` only for expensive computations (chart data transformation, not simple string formatting)
- FlatList over ScrollView for any list with 10+ items
- Never create objects/arrays inline in JSX props — define them outside or memoize

```ts
// ❌ creates new array every render — breaks FlatList optimization
<FlatList data={exercises.filter(e => e.difficulty === 'easy')} ... />

// ✅ stable reference
const easyExercises = useMemo(
  () => exercises.filter(e => e.difficulty === 'easy'),
  [exercises]
)
<FlatList data={easyExercises} ... />
```

### Naming Conventions

| Thing | Convention | Example |
|---|---|---|
| Screen files | lowercase with `-` | `timer-screen.tsx` or `[id].tsx` |
| Component files | PascalCase | `ExerciseCard.tsx` |
| Hook files | camelCase with `use` | `useTimer.ts` |
| Util files | camelCase | `storage.ts`, `dateUtils.ts` |
| Types/interfaces | PascalCase | `Exercise`, `UserStats` |
| Constants | SCREAMING_SNAKE_CASE | `EXERCISES`, `STORAGE_KEYS` |
| Boolean props/state | `is` / `has` prefix | `isPlaying`, `hasCompleted` |
| Handler props | `on` prefix | `onComplete`, `onSkip` |
| Async functions | verb + noun | `loadStats`, `saveSession` |

### Testing Approach

Test logic, not UI. Priority order:

1. **Hooks** — highest value, pure logic, easy to test
   - `useTimer`: phase transitions, rep/set counting, edge cases
   - `useStreak`: streak increment, reset after gap, same-day guard
   - `storage`: read/write/null fallback

2. **Utils** — pure functions in `utils/` should have 100% coverage

3. **Screens** — smoke tests only (renders without crashing)

4. **Components** — skip unless they contain conditional logic

```ts
// hooks/__tests__/useStreak.test.ts
it('increments streak when last session was yesterday', () => {
  const yesterday = subDays(new Date(), 1).toISOString().split('T')[0]
  const stats = { streak: 5, lastSessionDate: yesterday, ... }
  expect(calculateNewStreak(stats)).toBe(6)
})

it('resets streak when gap is more than 1 day', () => {
  const threeDaysAgo = subDays(new Date(), 3).toISOString().split('T')[0]
  const stats = { streak: 12, lastSessionDate: threeDaysAgo, ... }
  expect(calculateNewStreak(stats)).toBe(1)
})
```

### Git Conventions

```
feat: add pyramid exercise timer
fix: streak not resetting after 2-day gap
refactor: extract timer logic into useTimer hook
style: update ExerciseCard border radius
chore: upgrade expo-router to v4.1
```

- One logical change per commit
- Commit after each working feature, not at end of day
- Branch names: `feat/progress-screen`, `fix/streak-reset`, `refactor/timer-hook`

---

## What NOT to Do

- No `expo-av` for sounds in v1 — add in v2
- No backend/API in v1 — 100% local storage
- No login/auth — anonymous local-only
- No health app integrations (HealthKit, Google Fit) in v1
- No `useEffect` for data that belongs in a hook — extract to `hooks/`
- Don't put business logic in screen components — keep screens thin
- Don't use `any` type — define proper interfaces in `types/index.ts`
- Don't hardcode colors or spacing — always use `Colors` and spacing constants

---

## Workflow

1. **Before coding a screen**: check `types/index.ts` for existing types, check `constants/` for existing values
2. **After any change**: run `npx tsc --noEmit` — fix all errors before moving on
3. **New component**: create file, add Props interface, StyleSheet at bottom, named export
4. **New screen**: create in correct `app/` folder, add to navigation if needed
5. **Storage changes**: update the typed wrapper in `utils/storage.ts`, never call AsyncStorage directly in components

---

## v1 Scope (Ship This First)

- [x] 4 exercises
- [x] Timer with hold/rest phases
- [x] Session save to local storage
- [x] Streak tracking
- [x] Weekly calendar dots
- [x] Done screen with summary
- [x] Progress screen with chart

## v2 Backlog (Don't Build Now)

- Push notifications / daily reminder
- Sound effects + haptic feedback
- Custom exercise builder
- Symptom tracker (erektil sağlık notları)
- Achievement badges
- iCloud / Google Drive backup
- Onboarding flow