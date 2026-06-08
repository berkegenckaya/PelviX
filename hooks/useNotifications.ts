import { useState, useEffect, useCallback } from 'react'
import * as Notifications from 'expo-notifications'
import AsyncStorage from '@react-native-async-storage/async-storage'

const KEYS = {
  ENABLED: 'pelvix:notif_enabled',
  HOUR:    'pelvix:notif_hour',
  MINUTE:  'pelvix:notif_minute',
  ID:      'pelvix:notif_id',
}

const MESSAGES = [
  'Bugün antrenmanını yaptın mı? Pelvik tabanın seni bekliyor!',
  'Günlük 5 dakika büyük fark yaratır. Haydi başla!',
  'Düzenli egzersiz = güçlü sonuçlar. Bugünkü seansını atla!',
]

export function useNotifications() {
  const [isEnabled, setIsEnabled] = useState(false)
  const [hour, setHour] = useState(20)
  const [minute, setMinute] = useState(0)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      try {
        const [enabled, h, m] = await Promise.all([
          AsyncStorage.getItem(KEYS.ENABLED),
          AsyncStorage.getItem(KEYS.HOUR),
          AsyncStorage.getItem(KEYS.MINUTE),
        ])
        setIsEnabled(enabled === 'true')
        if (h) setHour(parseInt(h))
        if (m) setMinute(parseInt(m))
      } catch {
        // use defaults
      }
      setIsLoading(false)
    }
    load()
  }, [])

  const requestPermissions = useCallback(async (): Promise<boolean> => {
    const { status } = await Notifications.requestPermissionsAsync()
    return status === 'granted'
  }, [])

  const scheduleDaily = useCallback(async (h: number, m: number): Promise<void> => {
    const granted = await requestPermissions()
    if (!granted) return

    const existingId = await AsyncStorage.getItem(KEYS.ID).catch(() => null)
    if (existingId) {
      await Notifications.cancelScheduledNotificationAsync(existingId).catch(() => {})
    }

    const body = MESSAGES[Math.floor(Math.random() * MESSAGES.length)]
    const id = await Notifications.scheduleNotificationAsync({
      content: { title: 'PelviX 💪', body, sound: true },
      trigger: { hour: h, minute: m, repeats: true } as Notifications.NotificationTriggerInput,
    })

    await Promise.all([
      AsyncStorage.setItem(KEYS.ID, id),
      AsyncStorage.setItem(KEYS.ENABLED, 'true'),
      AsyncStorage.setItem(KEYS.HOUR, String(h)),
      AsyncStorage.setItem(KEYS.MINUTE, String(m)),
    ])
    setIsEnabled(true)
    setHour(h)
    setMinute(m)
  }, [requestPermissions])

  const cancelAll = useCallback(async (): Promise<void> => {
    await Notifications.cancelAllScheduledNotificationsAsync().catch(() => {})
    await Promise.all([
      AsyncStorage.removeItem(KEYS.ID),
      AsyncStorage.setItem(KEYS.ENABLED, 'false'),
    ]).catch(() => {})
    setIsEnabled(false)
  }, [])

  return {
    isEnabled,
    hour,
    minute,
    setHour,
    setMinute,
    requestPermissions,
    scheduleDaily,
    cancelAll,
    isLoading,
  }
}
