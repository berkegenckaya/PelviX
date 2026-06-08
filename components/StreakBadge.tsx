import React from 'react'
import { View, Text, StyleSheet } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { Colors } from '../constants/colors'
import { Typography } from '../constants/typography'

interface Props {
  streak: number
}

export function StreakBadge({ streak }: Props) {
  return (
    <View style={styles.container}>
      <Ionicons name="flame" size={36} color={Colors.red} />
      <View style={styles.text}>
        <Text style={styles.count}>{streak}</Text>
        <Text style={styles.label}>gün streak</Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.redDim,
    borderRadius: 16,
    padding: 16,
    gap: 12,
    borderWidth: 1,
    borderColor: Colors.redMuted,
    marginBottom: 16,
  },
  text: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 6,
  },
  count: {
    fontSize: 36,
    fontWeight: '700' as const,
    color: Colors.textPrimary,
    letterSpacing: -1,
  },
  label: {
    ...Typography.body,
    color: Colors.textSecondary,
  },
})
