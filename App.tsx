import { StatusBar, StyleSheet, Text, View, Pressable, ScrollView } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { usePhoneSensorCheck } from './sensors/usePhoneSensorCheck';

type Reading = { x: number; y: number; z: number; timestamp: number };

function SensorReading({ title, unit, reading }: {
  title: string;
  unit: string;
  reading?: Reading;
}) {
  return (
    <View style={styles.card}>
      <Text style={styles.sensorTitle}>{title} ({unit})</Text>
      {reading ? (
        <>
          <View style={styles.axes}>
            {(['x', 'y', 'z'] as const).map((axis) => (
              <View key={axis} style={styles.axis}>
                <Text style={styles.secondary}>{axis.toUpperCase()}</Text>
                <Text style={styles.value}>{reading[axis].toFixed(3)}</Text>
              </View>
            ))}
          </View>
          <Text style={styles.secondary}>Sensor timestamp {reading.timestamp.toFixed(3)} s</Text>
        </>
      ) : <Text style={styles.secondary}>No readings yet</Text>}
    </View>
  );
}

export default function App() {
  const { accelerometer, gyroscope, error, isReading, start, stop } = usePhoneSensorCheck();
  const hasReadings = accelerometer !== undefined && gyroscope !== undefined;
  let status = 'Ready';
  if (isReading) status = hasReadings ? 'Live readings' : 'Waiting for sensors…';
  else if (hasReadings) status = 'Stopped · last readings shown';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" />
      <SafeAreaView style={styles.screen}>
        <ScrollView contentContainerStyle={styles.content}>
          <Text accessibilityRole="header" style={styles.heading}>Phone sensor check</Text>
          <Text style={styles.secondary}>Hold the phone with your upper arm down. Raise your arm to horizontal, pause, then lower it.</Text>

          <SensorReading title="Accelerometer" unit="g" reading={accelerometer} />
          <SensorReading title="Gyroscope" unit="rad/s" reading={gyroscope} />

          <Text accessibilityLiveRegion="polite" style={error ? styles.error : styles.secondary}>
            {error ?? status}
          </Text>
          <Pressable accessibilityRole="button" onPress={isReading ? stop : start} style={styles.button}>
            <Text style={styles.buttonLabel}>{isReading ? 'Stop sensor check' : 'Start sensor check'}</Text>
          </Pressable>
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
  sensorTitle: { color: '#102d33', fontSize: 18, fontWeight: '600' },
  axes: { flexDirection: 'row', gap: 8 },
  axis: { flex: 1 },
  value: { color: '#102d33', fontSize: 20, fontVariant: ['tabular-nums'] },
  error: { color: '#9e2727', fontSize: 15 },
  button: { backgroundColor: '#175a59', borderRadius: 10, padding: 14, alignItems: 'center' },
  buttonLabel: { color: '#ffffff', fontSize: 16, fontWeight: '600' },
});
