export type SensorReading = {
  x: number;
  y: number;
  z: number;
  timestamp: number;
};

export type ElevationEstimate = {
  timestamp: number;
  accelerometerDegrees: number;
  fusedDegrees: number;
};

const RADIANS_TO_DEGREES = 180 / Math.PI;
const EWMA_WEIGHT = 0.2;
const FUSION_ACCELEROMETER_WEIGHT = 0.02;
const MAX_GYRO_GAP_SECONDS = 0.25;

export function estimateElevation(
  accelerometer: SensorReading,
  gyroscope: SensorReading,
  previous?: ElevationEstimate,
): ElevationEstimate {
  // The phone's top points toward the shoulder, and the lift rotates in the screen plane.
  const tilt = Math.atan2(-accelerometer.x, -accelerometer.y) * RADIANS_TO_DEGREES;
  const timestamp = gyroscope.timestamp;

  if (!previous || timestamp - previous.timestamp > MAX_GYRO_GAP_SECONDS) {
    return { timestamp, accelerometerDegrees: tilt, fusedDegrees: tilt };
  }

  const elapsedSeconds = timestamp - previous.timestamp;
  if (elapsedSeconds <= 0) return previous;

  // The gyro reports radians per second around the axis perpendicular to the screen.
  const gyroPrediction = previous.fusedDegrees + gyroscope.z * elapsedSeconds * RADIANS_TO_DEGREES;
  return {
    timestamp,
    accelerometerDegrees: EWMA_WEIGHT * tilt + (1 - EWMA_WEIGHT) * previous.accelerometerDegrees,
    fusedDegrees: FUSION_ACCELEROMETER_WEIGHT * tilt + (1 - FUSION_ACCELEROMETER_WEIGHT) * gyroPrediction,
  };
}
