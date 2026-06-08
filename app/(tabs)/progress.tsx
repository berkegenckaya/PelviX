import { View, Text, ScrollView, StyleSheet, useWindowDimensions } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useFocusEffect } from 'expo-router'
import { useCallback, useMemo } from 'react'
import { BarChart } from 'react-native-gifted-charts'
import { Colors } from '../../constants/colors'
import { Typography } from '../../constants/typography'
import { useSessionHistory } from '../../hooks/useSessionHistory'
import { useStreak } from '../../hooks/useStreak'
import { EXERCISES } from '../../constants/exercises'
import SessionRow from '../../components/SessionRow'
import { getLast7Days, getDayLabel } from '../../utils/dateUtils'

export default function ProgressScreen() {
  const { sessions, getWeeklyCount, getRecentSessions, reload } = useSessionHistory()
  const { longestStreak, totalSessions, reload: reloadStreak } = useStreak()
  const { width } = useWindowDimensions()

  useFocusEffect(
    useCallback(() => {
      reload()
      reloadStreak()
    }, [reload, reloadStreak])
  )

  const totalReps = useMemo(
    () => sessions.reduce((sum, s) => sum + s.totalReps, 0),
    [sessions]
  )

  const barData = useMemo(() => {
    const counts = getWeeklyCount()
    const days = getLast7Days()
    return days.map((day, i) => ({
      value: counts[i],
      label: getDayLabel(day),
      frontColor: counts[i] > 0 ? Colors.red : Colors.surfaceAlt,
      topLabelComponent: counts[i] > 0
        ? () => <Text style={styles.barTopLabel}>{counts[i]}</Text>
        : undefined,
    }))
  }, [getWeeklyCount])

  const maxBarVal = Math.max(3, ...barData.map(d => d.value))
  const chartWidth = width - 48

  const recentSessions = getRecentSessions(10)

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.heading}>İlerleme</Text>

        {/* Lifetime stats */}
        <View style={styles.statsRow}>
          <View style={styles.stat}>
            <Text style={styles.statVal}>{totalSessions}</Text>
            <Text style={styles.statLabel}>Antrenman</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.stat}>
            <Text style={styles.statVal}>{totalReps}</Text>
            <Text style={styles.statLabel}>Toplam Tekrar</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.stat}>
            <Text style={styles.statVal}>{longestStreak}</Text>
            <Text style={styles.statLabel}>En Uzun Streak</Text>
          </View>
        </View>

        {/* Weekly bar chart */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Son 7 Gün</Text>
          <View style={styles.chartCard}>
            <BarChart
              data={barData}
              barWidth={Math.floor((chartWidth - 32) / 7) - 6}
              spacing={6}
              barBorderRadius={6}
              frontColor={Colors.red}
              noOfSections={maxBarVal <= 3 ? 3 : maxBarVal}
              maxValue={maxBarVal}
              width={chartWidth - 32}
              yAxisColor="transparent"
              xAxisColor={Colors.border}
              yAxisTextStyle={{ color: Colors.textMuted, fontSize: 10 }}
              xAxisLabelTextStyle={styles.xAxisLabel}
              hideRules
              hideYAxisText
              backgroundColor={Colors.surface}
              xAxisThickness={1}
              yAxisThickness={0}
            />
          </View>
        </View>

        {/* Recent sessions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Son Antrenmanlar</Text>
          <View style={styles.sessionList}>
            {recentSessions.length === 0 ? (
              <Text style={styles.empty}>
                Henüz antrenman yok. İlk egzersizini tamamla!
              </Text>
            ) : (
              recentSessions.map(session => {
                const exercise = EXERCISES.find(e => e.id === session.exerciseId)
                return (
                  <SessionRow
                    key={session.id}
                    session={session}
                    exerciseName={exercise?.name ?? session.exerciseId}
                  />
                )
              })
            )}
          </View>
        </View>

      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.bg,
  },
  content: {
    padding: 24,
    paddingBottom: 110,
  },
  heading: {
    ...Typography.h1,
    color: Colors.textPrimary,
    marginBottom: 20,
    marginTop: 8,
  },
  statsRow: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: 24,
  },
  stat: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
  },
  statVal: {
    fontSize: 26,
    fontWeight: '700' as const,
    color: Colors.textPrimary,
    letterSpacing: -0.5,
  },
  statLabel: {
    ...Typography.caption,
    color: Colors.textMuted,
    textAlign: 'center',
  },
  statDivider: {
    width: 1,
    backgroundColor: Colors.border,
    marginVertical: 4,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    ...Typography.h2,
    color: Colors.textPrimary,
    marginBottom: 12,
  },
  chartCard: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
  },
  barTopLabel: {
    ...Typography.caption,
    color: Colors.textSecondary,
    marginBottom: 2,
  },
  xAxisLabel: {
    color: Colors.textMuted,
    fontSize: 11,
  },
  sessionList: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  empty: {
    ...Typography.body,
    color: Colors.textMuted,
    textAlign: 'center',
    paddingVertical: 32,
  },
})
