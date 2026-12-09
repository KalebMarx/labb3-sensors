import { useCallback, useEffect, useRef, useState } from 'react';
import { estimateElevation } from '../models/elevation';
import type { ElevationEstimate, SensorReading } from '../models/elevation';
import { subscribeToPhoneImu } from '../sensors/phoneImuSource';
import { shareRecording } from '../services/shareRecording';

const GRAPH_REFRESH_SECONDS = 0.1;

export function useMeasurementViewModel() {
  const [isReading, setIsReading] = useState(false);
  const [samples, setSamples] = useState<ElevationEstimate[]>([]);
  const [error, setError] = useState<string>();
  const [isExporting, setIsExporting] = useState(false);
  const activeRecording = useRef<ElevationEstimate[] | undefined>(undefined);
  const exportInProgress = useRef(false);
  const canExport = !isReading && samples.length > 0;

  const stop = useCallback(() => {
    if (activeRecording.current) {
      setSamples([...activeRecording.current]);
      activeRecording.current = undefined;
    }
    setIsReading(false);
  }, []);

  useEffect(() => {
    const recording = activeRecording.current;
    if (!isReading || !recording) return;

    let latestAccelerometer: SensorReading | undefined;
    let previousEstimate: ElevationEstimate | undefined;
    let lastGraphUpdate = -Infinity;

    return subscribeToPhoneImu({
      onAccelerometer(reading) {
        latestAccelerometer = reading;
      },
      onGyroscope(reading) {
        if (!latestAccelerometer || activeRecording.current !== recording) return;

        const estimate = estimateElevation(latestAccelerometer, reading, previousEstimate);
        if (estimate === previousEstimate) return;

        previousEstimate = estimate;
        recording.push({
          timestamp: estimate.timestamp,
          accelerometerDegrees: Math.abs(estimate.accelerometerDegrees),
          fusedDegrees: Math.abs(estimate.fusedDegrees),
        });

        // Keep every sample and refresh the graph at a lower rate than the sensors.
        if (estimate.timestamp - lastGraphUpdate >= GRAPH_REFRESH_SECONDS) {
          lastGraphUpdate = estimate.timestamp;
          setSamples([...recording]);
        }
      },
      onError(message) {
        if (activeRecording.current !== recording) return;
        setError(message);
        stop();
      },
    });
  }, [isReading, stop]);

  function start() {
    if (activeRecording.current || exportInProgress.current) return;

    activeRecording.current = [];
    setError(undefined);
    setSamples([]);
    setIsReading(true);
  }

  async function exportRecording() {
    if (!canExport || activeRecording.current || exportInProgress.current) return;

    exportInProgress.current = true;
    setIsExporting(true);
    setError(undefined);
    try {
      const shareAvailable = await shareRecording(samples);
      if (!shareAvailable) setError('CSV sharing is unavailable on this device.');
    } catch {
      setError('Could not export the recording. Try again.');
    } finally {
      exportInProgress.current = false;
      setIsExporting(false);
    }
  }

  return {
    samples,
    error,
    isReading,
    isExporting,
    canExport,
    start,
    stop,
    exportRecording,
  };
}
