import { useEffect, useState } from 'react';
import { Accelerometer, Gyroscope } from 'expo-sensors';
import type { AccelerometerMeasurement, GyroscopeMeasurement } from 'expo-sensors';

const PREVIEW_INTERVAL_MS = 150;

export function usePhoneSensorCheck() {
  const [isReading, setIsReading] = useState(false);
  const [accelerometer, setAccelerometer] = useState<AccelerometerMeasurement>();
  const [gyroscope, setGyroscope] = useState<GyroscopeMeasurement>();
  const [error, setError] = useState<string>();

  useEffect(() => {
    if (!isReading) return;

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
          setError(`${hasAccelerometer ? 'Gyroscope' : 'Accelerometer'} unavailable. Try on your physical phone.`);
          setIsReading(false);
          return;
        }

        Accelerometer.setUpdateInterval(PREVIEW_INTERVAL_MS);
        Gyroscope.setUpdateInterval(PREVIEW_INTERVAL_MS);
        accelerometerSubscription = Accelerometer.addListener(setAccelerometer);
        gyroscopeSubscription = Gyroscope.addListener(setGyroscope);
      } catch {
        if (!active) return;
        setError('Could not start motion readings. Check motion access and try again.');
        setIsReading(false);
      }
    }

    void subscribe();
    return () => {
      active = false;
      accelerometerSubscription?.remove();
      gyroscopeSubscription?.remove();
    };
  }, [isReading]);

  function start() {
    setError(undefined);
    setAccelerometer(undefined);
    setGyroscope(undefined);
    setIsReading(true);
  }

  return {
    accelerometer,
    gyroscope,
    error,
    isReading,
    start,
    stop: () => setIsReading(false),
  };
}
