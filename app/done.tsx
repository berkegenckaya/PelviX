import { View, Text, TouchableOpacity, StyleSheet } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { router } from 'expo-router'
import { useEffect } from 'react'
import { Ionicons } from '@expo/vector-icons'
import * as Haptics from 'expo-haptics'
import { Colors } from '../constants/colors'
import { Typography } from '../constants/typography'
import { useSessionStore } from '../store/sessionStore'
import { useStreak } from '../hooks/useStreak'
import { EXERCISES } from '../constants/exercises'

function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  if (s === 0) return `${m}dk`
  return `${m}dk ${s}s`
}

export default function DoneScreen() {
  const { activeSession, clearSession } = useSessionStore()
  const { streak } = useStreak()

  const exercise = EXERCISES.find(e => e.id === activeSession?.exerciseId)

  useEffect(() => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {})
  }, [])

  const handleHome = () => {
    clearSession()
    router.replace('/')
  }

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>

        {/* Trophy */}
        <View style={styles.iconWrap}>
          <Ionicons name="trophy" size={72} color={Colors.red} />
        </View>

        <Text style={styles.heading}>Harika İş!</Text>
        {exercise && (
          <Text style={styles.subheading}>{exercise.name} tamamlandı</Text>
        )}

        {/* Stats */}
        <View style={styles.statsRow}>
          <View style={styles.stat}>
            <Text style={styles.statVal}>{activeSession?.totalSets ?? '–'}</Text>
            <Text style={styles.statLabel}>Set</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.stat}>
            <Text style={styles.statVal}>{activeSession?.totalReps ?? '–'}</Text>
            <Text style={styles.statLabel}>Tekrar</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.stat}>
            <Text style={styles.statVal}>
              {activeSession?.durationSeconds ? formatDuration(activeSession.durationSeconds) : '–'}
            </Text>
            <Text style={styles.statLabel}>Süre</Text>
          </View>
        </View>

        {/* Streak */}
        <View style={styles.streakBox}>
          <Ionicons name="flame" size={28} color={Colors.red} />
          <Text style={styles.streakText}>{streak} gün streak!</Text>
        </View>

        <TouchableOpacity style={styles.homeBtn} onPress={handleHome} activeOpacity={0.8}>
          <Text style={styles.homeBtnText}>Ana Ekrana Dön</Text>
        </TouchableOpacity>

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
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    gap: 24,
  },
  iconWrap: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: Colors.redDim,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.redMuted,
  },
  heading: {
    ...Typography.h1,
    color: Colors.textPrimary,
    textAlign: 'center',
  },
  subheading: {
    ...Typography.body,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginTop: -12,
  },
  statsRow: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: Colors.border,
    width: '100%',
  },
  stat: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
  },
  statVal: {
    fontSize: 28,
    fontWeight: '700' as const,
    color: Colors.textPrimary,
    letterSpacing: -0.5,
  },
  statLabel: {
    ...Typography.caption,
    color: Colors.textMuted,
  },
  statDivider: {
    width: 1,
    backgroundColor: Colors.border,
    marginVertical: 4,
  },
  streakBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: Colors.redDim,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colors.redMuted,
  },
  streakText: {
    ...Typography.h3,
    color: Colors.textPrimary,
  },
  homeBtn: {
    backgroundColor: Colors.red,
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 48,
    width: '100%',
    alignItems: 'center',
  },
  homeBtnText: {
    ...Typography.body,
    color: Colors.white,
    fontWeight: '700' as const,
  },
})
