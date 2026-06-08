import React, { useEffect, useRef } from 'react'
import { View, Text, StyleSheet, Animated } from 'react-native'
import Svg, { Circle } from 'react-native-svg'
import { Colors } from '../constants/colors'
import type { TimerPhase } from '../utils/timerUtils'

const AnimatedCircle = Animated.createAnimatedComponent(Circle)

const SIZE = 220
const STROKE = 12
const RADIUS = (SIZE - STROKE) / 2
const CIRC = 2 * Math.PI * RADIUS

const PHASE_LABEL: Record<TimerPhase, string> = {
  idle: 'Hazır',
  hold: 'Kas!',
  rest: 'Dinlen',
  done: 'Bitti',
}

const PHASE_COLOR: Record<TimerPhase, string> = {
  idle: Colors.border,
  hold: Colors.red,
  rest: Colors.success,
  done: Colors.success,
}

interface Props {
  progress: number
  phase: TimerPhase
  timeLeft: number
}

export function CircleTimer({ progress, phase, timeLeft }: Props) {
  const animProgress = useRef(new Animated.Value(0)).current
  const prevPhase = useRef<TimerPhase>(phase)
  const animRef = useRef<Animated.CompositeAnimation | null>(null)

  useEffect(() => {
    if (phase !== prevPhase.current) {
      prevPhase.current = phase
      animRef.current?.stop()
      animProgress.setValue(0)
    }
  }, [phase])

  useEffect(() => {
    animRef.current?.stop()
    animRef.current = Animated.timing(animProgress, {
      toValue: progress,
      duration: 950,
      useNativeDriver: false,
    })
    animRef.current.start()
  }, [progress])

  const strokeDashoffset = animProgress.interpolate({
    inputRange: [0, 1],
    outputRange: [CIRC, 0],
  })

  const strokeColor = PHASE_COLOR[phase]

  return (
    <View style={styles.wrap}>
      <Svg width={SIZE} height={SIZE}>
        <Circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          stroke={Colors.surfaceAlt}
          strokeWidth={STROKE}
          fill="none"
        />
        <AnimatedCircle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          stroke={strokeColor}
          strokeWidth={STROKE}
          fill="none"
          strokeDasharray={String(CIRC)}
          strokeDashoffset={strokeDashoffset as unknown as number}
          strokeLinecap="round"
          rotation="-90"
          origin={`${SIZE / 2}, ${SIZE / 2}`}
        />
      </Svg>
      <View style={styles.center}>
        <Text style={styles.time}>{timeLeft}</Text>
        <Text style={[styles.phaseLabel, { color: strokeColor }]}>
          {PHASE_LABEL[phase]}
        </Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  wrap: {
    width: SIZE,
    height: SIZE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  center: {
    position: 'absolute',
    alignItems: 'center',
  },
  time: {
    fontSize: 60,
    fontWeight: '700' as const,
    color: Colors.textPrimary,
    letterSpacing: -2,
  },
  phaseLabel: {
    fontSize: 16,
    fontWeight: '600' as const,
    marginTop: 4,
    letterSpacing: 0.5,
  },
})
