import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { measurementCases } from './measurementCases';

export default function MeasurementTestScreen() {
  const results = measurementCases.map(({ name, run }) => {
    try {
      run();
      return { name, passed: true };
    } catch (error) {
      return { name, passed: false, message: error instanceof Error ? error.message : String(error) };
    }
  });
  const passed = results.filter((result) => result.passed).length;

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.screen}>
        <ScrollView contentContainerStyle={styles.content}>
          <Text accessibilityRole="header" style={styles.title}>Measurement tests</Text>
          <Text>{passed} of {results.length} passed</Text>
          {results.map((result) => (
            <View key={result.name} style={styles.result}>
              <Text style={styles.name}>{result.passed ? 'PASS' : 'FAIL'} · {result.name}</Text>
              {result.message && <Text>{result.message}</Text>}
            </View>
          ))}
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f1f5f5' },
  content: { padding: 24, gap: 16 },
  title: { color: '#102d33', fontSize: 28, fontWeight: '700' },
  result: { backgroundColor: '#ffffff', padding: 16, gap: 8, borderRadius: 12 },
  name: { color: '#102d33', fontWeight: '600' },
});
