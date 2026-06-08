import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useLocalSearchParams, router } from 'expo-router'
import { useCallback } from 'react'
import { Colors } from '../../constants/colors'
import { Typography } from '../../constants/typography'
import { EXERCISES } from '../../constants/exercises'
import { useTimer } from '../../hooks/useTimer'
import { useStreak } from '../../hooks/useStreak'
import { useSessionHistory } from '../../hooks/useSessionHistory'
import { useSessionStore } from '../../store/sessionStore'
import { CircleTimer } from '../../components/CircleTimer'
import { SetDots } from '../../components/SetDots'
import type { Session } from '../../types'

export default function TimerScreen() {
  const { id } = useLocalSearchParams<{ id: string }>()
  const exercise = EXERCISES.find(e => e.id === id) ?? EXERCISES[0]

  const { saveSession } = useSessionHistory()
  const { incrementStreak } = useStreak()
  const { setActiveSession } = useSessionStore()

  const handleDone = useCallback(async (data: Omit<Session, 'id' | 'completedAt'>) => {
    const session: Session = {
      id: Date.now().toString(),
      completedAt: new Date().toISOString(),
      ...data,
    }
    setActiveSession(session)
    await saveSession(session)
    await incrementStreak()
    router.replace('/done')
  }, [saveSession, incrementStreak, setActiveSession])

  const timer = useTimer({ exercise, onDone: handleDone })

  const handleBack = useCallback(() => {
    if (timer.isPlaying) {
      Alert.alert(
        'Çıkmak istiyor musun?',
        'Mevcut antrenman kaydedilmeyecek.',
        [
          { text: 'İptal', style: 'cancel' },
          { text: 'Çık', style: 'destructive', onPress: () => router.back() },
        ]
      )
    } else {
      router.back()
    }
  }, [timer.isPlaying])

  const buttonLabel =
    timer.phase === 'done' ? 'Bitti' :
    timer.isPlaying ? 'Duraklat' :
    timer.phase === 'idle' ? 'Başla' : 'Devam'

  const completedSets = timer.phase === 'done'
    ? exercise.sets
    : Math.max(0, timer.currentSet - 1)

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>

        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={handleBack} hitSlop={12}>
            <Text style={styles.back}>← Geri</Text>
          </TouchableOpacity>
          <Text style={styles.title} numberOfLines={1}>{exercise.name}</Text>
          <View style={styles.headerRight} />
        </View>

        {/* Circle timer */}
        <View style={styles.timerWrap}>
          <CircleTimer
            progress={timer.progress}
            phase={timer.phase}
            timeLeft={timer.timeLeft}
          />
          <Text style={styles.instruction}>{exercise.instruction}</Text>
        </View>

        {/* Rep / Set counters */}
        <View style={styles.counters}>
          <View style={styles.counter}>
            <Text style={styles.counterVal}>
              {timer.currentRep > 0 ? timer.currentRep : '–'}
            </Text>
            <Text style={styles.counterLabel}>Rep</Text>
          </View>
          <View style={styles.sep} />
          <View style={styles.counter}>
            <Text style={styles.counterVal}>{exercise.repsPerSet}</Text>
            <Text style={styles.counterLabel}>/ Set</Text>
          </View>
          <View style={styles.sep} />
          <View style={styles.counter}>
            <Text style={styles.counterVal}>
              {timer.currentSet > 0 ? timer.currentSet : '–'}
            </Text>
            <Text style={styles.counterLabel}>Set</Text>
          </View>
          <View style={styles.sep} />
          <View style={styles.counter}>
            <Text style={styles.counterVal}>{exercise.sets}</Text>
            <Text style={styles.counterLabel}>/ Top</Text>
          </View>
        </View>

        {/* Set dots */}
        <SetDots
          total={exercise.sets}
          current={timer.phase === 'done' ? 0 : timer.currentSet}
          completed={completedSets}
        />

        {/* Buttons */}
        <View style={styles.buttons}>
          <TouchableOpacity
            style={styles.skipBtn}
            onPress={timer.skip}
            disabled={timer.phase === 'idle' || timer.phase === 'done'}
          >
            <Text style={[
              styles.skipText,
              (timer.phase === 'idle' || timer.phase === 'done') && styles.dimmed,
            ]}>
              Atla
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.mainBtn, timer.phase === 'done' && styles.mainBtnDone]}
            onPress={timer.toggle}
            disabled={timer.phase === 'done'}
            activeOpacity={0.8}
          >
            <Text style={styles.mainBtnText}>{buttonLabel}</Text>
          </TouchableOpacity>
        </View>

      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.bg,
  },
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
  },
  back: {
    ...Typography.body,
    color: Colors.textSecondary,
    width: 60,
  },
  title: {
    ...Typography.h3,
    color: Colors.textPrimary,
    flex: 1,
    textAlign: 'center',
  },
  headerRight: {
    width: 60,
  },
  timerWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
  },
  instruction: {
    ...Typography.body,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  counters: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: 4,
  },
  counter: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
  },
  counterVal: {
    fontSize: 22,
    fontWeight: '700' as const,
    color: Colors.textPrimary,
    letterSpacing: -0.5,
  },
  counterLabel: {
    ...Typography.caption,
    color: Colors.textMuted,
  },
  sep: {
    width: 1,
    backgroundColor: Colors.border,
    marginVertical: 4,
  },
  buttons: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },
  skipBtn: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
  },
  skipText: {
    ...Typography.body,
    color: Colors.textSecondary,
    fontWeight: '600' as const,
  },
  dimmed: {
    color: Colors.textMuted,
  },
  mainBtn: {
    flex: 2,
    paddingVertical: 16,
    borderRadius: 12,
    backgroundColor: Colors.red,
    alignItems: 'center',
  },
  mainBtnDone: {
    backgroundColor: Colors.surfaceAlt,
  },
  mainBtnText: {
    ...Typography.body,
    color: Colors.white,
    fontWeight: '700' as const,
  },
})
