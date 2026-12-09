import { StatusBar, StyleSheet, Text, View, Pressable, ScrollView } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { ACCELEROMETER_COLOR, ElevationGraph, FUSED_COLOR } from './components/ElevationGraph';
import { useMeasurementViewModel } from './viewmodels/useMeasurementViewModel';

export default function App() {
  const { samples, error, isReading, isExporting, canExport, start, stop, exportRecording } = useMeasurementViewModel();
  const elevation = samples[samples.length - 1];
  let status = 'Ready';
  if (isReading) status = elevation ? 'Recording' : 'Waiting for sensors…';
  else if (elevation) status = 'Recording finished';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" />
      <SafeAreaView style={styles.screen}>
        <ScrollView contentContainerStyle={styles.content}>
          <Text accessibilityRole="header" style={styles.heading}>Arm elevation</Text>
          <Text style={styles.secondary}>Hold the phone against the front of your upper arm, with the screen facing forward and the top edge toward your shoulder. Start with your arm down, then lift it sideways.</Text>

          <Text accessibilityLiveRegion="polite" style={error ? styles.error : styles.secondary}>
            {error ?? status}
          </Text>
          <Pressable
            accessibilityRole="button"
            disabled={isExporting}
            onPress={isReading ? stop : start}
            style={[styles.button, isExporting && styles.disabledButton]}
          >
            <Text style={styles.buttonLabel}>{isReading ? 'Stop recording' : 'Start recording'}</Text>
          </Pressable>
          {canExport && (
            <Pressable
              accessibilityRole="button"
              disabled={isExporting}
              onPress={exportRecording}
              style={[styles.button, styles.exportButton, isExporting && styles.disabledButton]}
            >
              <Text style={styles.exportLabel}>{isExporting ? 'Exporting…' : 'Export CSV'}</Text>
            </Pressable>
          )}

          <View style={styles.card}>
            <View style={styles.estimates}>
              <View style={styles.estimate}>
                <Text style={[styles.secondary, styles.accelerometer]}>Accelerometer</Text>
                <Text style={[styles.value, styles.accelerometer]}>{elevation ? `${elevation.accelerometerDegrees.toFixed(1)}°` : '—'}</Text>
              </View>
              <View style={styles.estimate}>
                <Text style={[styles.secondary, styles.fused]}>Accelerometer + gyro</Text>
                <Text style={[styles.value, styles.fused]}>{elevation ? `${elevation.fusedDegrees.toFixed(1)}°` : '—'}</Text>
              </View>
            </View>
            {elevation ? <ElevationGraph samples={samples} /> : null}
          </View>
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f1f5f5' },
  content: { padding: 24, gap: 16, width: '100%', maxWidth: 560, alignSelf: 'center' },
  heading: { color: '#102d33', fontSize: 32, fontWeight: '700' },
  secondary: { color: '#415c62', fontSize: 15, lineHeight: 22 },
  card: { backgroundColor: '#ffffff', padding: 16, gap: 12, borderRadius: 12 },
  estimates: { flexDirection: 'row', gap: 12 },
  estimate: { flex: 1 },
  value: { fontSize: 24, fontWeight: '600', fontVariant: ['tabular-nums'] },
  accelerometer: { color: ACCELEROMETER_COLOR },
  fused: { color: FUSED_COLOR },
  error: { color: '#9e2727', fontSize: 15 },
  button: { backgroundColor: '#175a59', borderRadius: 10, padding: 14, alignItems: 'center' },
  buttonLabel: { color: '#ffffff', fontSize: 16, fontWeight: '600' },
  exportButton: { backgroundColor: '#ffffff', borderColor: '#175a59', borderWidth: 1 },
  exportLabel: { color: '#175a59', fontSize: 16, fontWeight: '600' },
  disabledButton: { opacity: 0.6 },
});
