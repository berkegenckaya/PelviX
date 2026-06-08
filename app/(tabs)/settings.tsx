import { View, Text, Switch, TouchableOpacity, StyleSheet, ScrollView, Alert, ActivityIndicator } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import Constants from 'expo-constants'
import { Colors } from '../../constants/colors'
import { Typography } from '../../constants/typography'
import { useNotifications } from '../../hooks/useNotifications'
import { useStreak } from '../../hooks/useStreak'
import { storage } from '../../utils/storage'

const APP_VERSION = Constants.expoConfig?.version ?? '1.0.0'
const MINUTE_STEPS = [0, 15, 30, 45]

export default function SettingsScreen() {
  const { isEnabled, hour, minute, setHour, setMinute, scheduleDaily, cancelAll, isLoading } = useNotifications()
  const { reload: reloadStreak } = useStreak()

  const handleToggle = async (val: boolean) => {
    if (val) {
      await scheduleDaily(hour, minute)
    } else {
      await cancelAll()
    }
  }

  const handleSaveTime = async () => {
    if (isEnabled) {
      await scheduleDaily(hour, minute)
    }
    Alert.alert('Kaydedildi', `Hatırlatma ${pad(hour)}:${pad(minute)} olarak ayarlandı.`)
  }

  const handleResetStreak = () => {
    Alert.alert(
      'Streak\'i Sıfırla',
      'Tüm streak geçmişin silinecek. Bu işlem geri alınamaz.',
      [
        { text: 'İptal', style: 'cancel' },
        {
          text: 'Sıfırla',
          style: 'destructive',
          onPress: async () => {
            await storage.saveStats({
              streak: 0,
              longestStreak: 0,
              totalSessions: 0,
              lastSessionDate: null,
              weeklyCompletions: [],
            })
            reloadStreak()
            Alert.alert('Sıfırlandı', 'Streak geçmişin temizlendi.')
          },
        },
      ]
    )
  }

  const cycleMinute = (dir: 1 | -1) => {
    const idx = MINUTE_STEPS.indexOf(minute)
    const next = (idx + dir + MINUTE_STEPS.length) % MINUTE_STEPS.length
    setMinute(MINUTE_STEPS[next])
  }

  if (isLoading) {
    return (
      <SafeAreaView style={styles.safe}>
        <ActivityIndicator color={Colors.red} style={{ flex: 1 }} />
      </SafeAreaView>
    )
  }

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.heading}>Ayarlar</Text>

        {/* Notifications */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Günlük Hatırlatma</Text>
          <View style={styles.card}>
            <View style={styles.row}>
              <Text style={styles.rowLabel}>Hatırlatmayı Etkinleştir</Text>
              <Switch
                value={isEnabled}
                onValueChange={handleToggle}
                trackColor={{ false: Colors.surfaceAlt, true: Colors.redMuted }}
                thumbColor={isEnabled ? Colors.red : Colors.textMuted}
              />
            </View>

            {isEnabled && (
              <>
                <View style={styles.divider} />
                <Text style={styles.timeLabel}>Saat</Text>
                <View style={styles.timePicker}>
                  <View style={styles.timeUnit}>
                    <TouchableOpacity style={styles.stepBtn} onPress={() => setHour(h => (h - 1 + 24) % 24)}>
                      <Text style={styles.stepBtnText}>−</Text>
                    </TouchableOpacity>
                    <Text style={styles.timeVal}>{pad(hour)}</Text>
                    <TouchableOpacity style={styles.stepBtn} onPress={() => setHour(h => (h + 1) % 24)}>
                      <Text style={styles.stepBtnText}>+</Text>
                    </TouchableOpacity>
                  </View>
                  <Text style={styles.timeSep}>:</Text>
                  <View style={styles.timeUnit}>
                    <TouchableOpacity style={styles.stepBtn} onPress={() => cycleMinute(-1)}>
                      <Text style={styles.stepBtnText}>−</Text>
                    </TouchableOpacity>
                    <Text style={styles.timeVal}>{pad(minute)}</Text>
                    <TouchableOpacity style={styles.stepBtn} onPress={() => cycleMinute(1)}>
                      <Text style={styles.stepBtnText}>+</Text>
                    </TouchableOpacity>
                  </View>
                </View>
                <TouchableOpacity style={styles.saveBtn} onPress={handleSaveTime} activeOpacity={0.8}>
                  <Text style={styles.saveBtnText}>Saati Kaydet</Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        </View>

        {/* Danger zone */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>İstatistikler</Text>
          <View style={styles.card}>
            <TouchableOpacity style={styles.dangerRow} onPress={handleResetStreak} activeOpacity={0.7}>
              <Text style={styles.dangerText}>Streak'i Sıfırla</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* App info */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Uygulama</Text>
          <View style={styles.card}>
            <View style={styles.row}>
              <Text style={styles.rowLabel}>Versiyon</Text>
              <Text style={styles.rowValue}>{APP_VERSION}</Text>
            </View>
          </View>
        </View>

      </ScrollView>
    </SafeAreaView>
  )
}

function pad(n: number) {
  return String(n).padStart(2, '0')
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
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    ...Typography.h2,
    color: Colors.textPrimary,
    marginBottom: 12,
  },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  rowLabel: {
    ...Typography.body,
    color: Colors.textPrimary,
  },
  rowValue: {
    ...Typography.body,
    color: Colors.textSecondary,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.border,
    marginHorizontal: 16,
  },
  timeLabel: {
    ...Typography.caption,
    color: Colors.textMuted,
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 8,
  },
  timePicker: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
    paddingBottom: 14,
    gap: 8,
  },
  timeUnit: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  stepBtn: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: Colors.surfaceAlt,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  stepBtnText: {
    fontSize: 20,
    color: Colors.textPrimary,
    lineHeight: 22,
  },
  timeVal: {
    fontSize: 28,
    fontWeight: '700' as const,
    color: Colors.textPrimary,
    letterSpacing: -0.5,
    minWidth: 44,
    textAlign: 'center',
  },
  timeSep: {
    fontSize: 28,
    fontWeight: '700' as const,
    color: Colors.textMuted,
  },
  saveBtn: {
    margin: 16,
    marginTop: 0,
    paddingVertical: 12,
    borderRadius: 10,
    backgroundColor: Colors.red,
    alignItems: 'center',
  },
  saveBtnText: {
    ...Typography.body,
    color: Colors.white,
    fontWeight: '600' as const,
  },
  dangerRow: {
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  dangerText: {
    ...Typography.body,
    color: '#EF4444',
    fontWeight: '600' as const,
  },
})
