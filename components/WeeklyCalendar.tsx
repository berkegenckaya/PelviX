import React from 'react'
import { View, Text, StyleSheet } from 'react-native'
import { Colors } from '../constants/colors'
import { Typography } from '../constants/typography'

interface Props {
  completions: string[]
  today: string
}

const LABELS = ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'] // 0=Sun

function getLast7Days(): Array<{ iso: string; label: string }> {
  const days = []
  for (let i = 6; i >= 0; i--) {
    const d = new Date()
    d.setDate(d.getDate() - i)
    days.push({ iso: d.toISOString().split('T')[0], label: LABELS[d.getDay()] })
  }
  return days
}

export function WeeklyCalendar({ completions, today }: Props) {
  const days = getLast7Days()
  const done = new Set(completions)

  return (
    <View style={styles.row}>
      {days.map(({ iso, label }) => {
        const isToday = iso === today
        const isDone = done.has(iso)
        return (
          <View key={iso} style={styles.col}>
            <View style={[styles.dot, isDone && styles.dotDone, isToday && !isDone && styles.dotToday]} />
            <Text style={[styles.label, isToday && styles.labelToday]}>{label}</Text>
          </View>
        )
      })}
    </View>
  )
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  col: {
    alignItems: 'center',
    gap: 6,
  },
  dot: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.surfaceAlt,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  dotDone: {
    backgroundColor: Colors.red,
    borderColor: Colors.red,
  },
  dotToday: {
    borderColor: Colors.red,
    borderWidth: 2,
  },
  label: {
    ...Typography.caption,
    color: Colors.textMuted,
  },
  labelToday: {
    color: Colors.red,
    fontWeight: '600' as const,
  },
})
