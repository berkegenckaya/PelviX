import React from 'react'
import { View, StyleSheet } from 'react-native'
import { Colors } from '../constants/colors'

interface Props {
  total: number
  current: number
  completed: number
}

export function SetDots({ total, current, completed }: Props) {
  return (
    <View style={styles.row}>
      {Array.from({ length: total }, (_, i) => {
        const n = i + 1
        const isDone = n <= completed
        const isActive = n === current
        return (
          <View
            key={i}
            style={[styles.dot, isDone && styles.dotDone, isActive && styles.dotActive]}
          />
        )
      })}
    </View>
  )
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 8,
    justifyContent: 'center',
    marginVertical: 16,
  },
  dot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: Colors.surfaceAlt,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  dotDone: {
    backgroundColor: Colors.success,
    borderColor: Colors.success,
  },
  dotActive: {
    backgroundColor: Colors.red,
    borderColor: Colors.red,
    transform: [{ scale: 1.2 }],
  },
})
