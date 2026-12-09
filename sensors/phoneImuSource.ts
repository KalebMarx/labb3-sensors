import { Accelerometer, Gyroscope } from 'expo-sensors';
import type { SensorReading } from '../models/elevation';

const UPDATE_INTERVAL_MS = 20;

type PhoneImuListeners = {
  onAccelerometer: (reading: SensorReading) => void;
  onGyroscope: (reading: SensorReading) => void;
  onError: (message: string) => void;
};

export function subscribeToPhoneImu(listeners: PhoneImuListeners) {
  let active = true;
  let accelerometerSubscription: ReturnType<typeof Accelerometer.addListener> | undefined;
  let gyroscopeSubscription: ReturnType<typeof Gyroscope.addListener> | undefined;

  async function subscribe() {
    try {
      const [hasAccelerometer, hasGyroscope] = await Promise.all([
        Accelerometer.isAvailableAsync(),
        Gyroscope.isAvailableAsync(),
      ]);
      if (!active) return;

      if (!hasAccelerometer || !hasGyroscope) {
        const sensor = hasAccelerometer ? 'Gyroscope' : 'Accelerometer';
        listeners.onError(`${sensor} unavailable. Try on your physical phone.`);
        return;
      }

      Accelerometer.setUpdateInterval(UPDATE_INTERVAL_MS);
      Gyroscope.setUpdateInterval(UPDATE_INTERVAL_MS);
      accelerometerSubscription = Accelerometer.addListener(listeners.onAccelerometer);
      gyroscopeSubscription = Gyroscope.addListener(listeners.onGyroscope);
    } catch {
      if (active) listeners.onError('Could not start motion readings. Check motion access and try again.');
    }
  }

  void subscribe();
  return () => {
    active = false;
    accelerometerSubscription?.remove();
    gyroscopeSubscription?.remove();
  };
}
