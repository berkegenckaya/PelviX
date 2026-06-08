import React from 'react'
import { View, Text, StyleSheet } from 'react-native'
import { Colors } from '../constants/colors'
import { Typography } from '../constants/typography'
import { formatDate } from '../utils/dateUtils'
import type { Session } from '../types'

interface Props {
  session: Session
  exerciseName: string
}

function SessionRow({ session, exerciseName }: Props) {
  const minutes = Math.floor(session.durationSeconds / 60)
  const meta = `${minutes}dk · ${session.totalSets} set · ${session.totalReps} tekrar`

  return (
    <View style={styles.row}>
      <View style={styles.info}>
        <Text style={styles.name}>{exerciseName}</Text>
        <Text style={styles.meta}>{meta}</Text>
      </View>
      <Text style={styles.date}>{formatDate(session.completedAt)}</Text>
    </View>
  )
}

export default React.memo(SessionRow)

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  info: {
    flex: 1,
    gap: 4,
  },
  name: {
    ...Typography.body,
    color: Colors.textPrimary,
    fontWeight: '600' as const,
  },
  meta: {
    ...Typography.caption,
    color: Colors.textMuted,
  },
  date: {
    ...Typography.caption,
    color: Colors.textSecondary,
    textAlign: 'right',
    flexShrink: 0,
  },
})
