import { View, Text, FlatList, StyleSheet, ActivityIndicator } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { router } from 'expo-router'
import { useFocusEffect } from 'expo-router'
import { useCallback } from 'react'
import { Colors } from '../../constants/colors'
import { Typography } from '../../constants/typography'
import { EXERCISES } from '../../constants/exercises'
import { useStreak } from '../../hooks/useStreak'
import ExerciseCard from '../../components/ExerciseCard'
import { StreakBadge } from '../../components/StreakBadge'
import { WeeklyCalendar } from '../../components/WeeklyCalendar'
import { todayISO } from '../../utils/streakUtils'
import type { Exercise } from '../../types'

export default function HomeScreen() {
  const { streak, weeklyCompletions, reload, isLoading } = useStreak()

  useFocusEffect(
    useCallback(() => {
      reload()
    }, [reload])
  )

  const renderItem = useCallback(({ item }: { item: Exercise }) => (
    <ExerciseCard
      exercise={item}
      onPress={() => router.push(`/exercise/${item.id}`)}
    />
  ), [])

  return (
    <SafeAreaView style={styles.safe}>
      <FlatList
        data={EXERCISES}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View>
            <Text style={styles.appName}>PelviX</Text>
            {isLoading
              ? <ActivityIndicator color={Colors.red} style={styles.loader} />
              : <StreakBadge streak={streak} />
            }
            <WeeklyCalendar completions={weeklyCompletions} today={todayISO()} />
            <Text style={styles.sectionTitle}>Egzersizler</Text>
          </View>
        }
      />
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.bg,
  },
  content: {
    padding: 16,
    paddingBottom: 100,
  },
  appName: {
    ...Typography.h1,
    color: Colors.textPrimary,
    marginBottom: 16,
    marginTop: 8,
  },
  sectionTitle: {
    ...Typography.h2,
    color: Colors.textPrimary,
    marginTop: 24,
    marginBottom: 12,
  },
  loader: {
    marginBottom: 16,
    height: 68,
  },
})
