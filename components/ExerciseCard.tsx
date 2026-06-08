import React, { useCallback } from 'react'
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native'
import * as Haptics from 'expo-haptics'
import { Colors } from '../constants/colors'
import { Typography } from '../constants/typography'
import type { Exercise } from '../types'

interface Props {
  exercise: Exercise
  onPress: () => void
}

const BADGE = {
  easy:   { label: 'Kolay', color: Colors.success },
  medium: { label: 'Orta',  color: '#F59E0B' },
  hard:   { label: 'Zor',   color: Colors.red },
} as const

function ExerciseCard({ exercise, onPress }: Props) {
  const badge = BADGE[exercise.difficulty]

  const handlePress = useCallback(() => {
    Haptics.selectionAsync().catch(() => {})
    onPress()
  }, [onPress])

  return (
    <TouchableOpacity style={styles.card} onPress={handlePress} activeOpacity={0.7}>
      <View style={styles.header}>
        <Text style={styles.name}>{exercise.name}</Text>
        <View style={[styles.badge, { borderColor: badge.color }]}>
          <Text style={[styles.badgeText, { color: badge.color }]}>{badge.label}</Text>
        </View>
      </View>
      <Text style={styles.description}>{exercise.description}</Text>
      <Text style={styles.meta}>
        {exercise.sets}×{exercise.repsPerSet} · {exercise.durationMinutes}dk
      </Text>
    </TouchableOpacity>
  )
}

export default React.memo(ExerciseCard)

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  name: {
    ...Typography.h3,
    color: Colors.textPrimary,
    flex: 1,
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 20,
    borderWidth: 1,
  },
  badgeText: {
    ...Typography.caption,
    fontWeight: '600' as const,
  },
  description: {
    ...Typography.body,
    color: Colors.textSecondary,
    marginBottom: 8,
  },
  meta: {
    ...Typography.caption,
    color: Colors.textMuted,
  },
})
