import { estimateElevation } from '../models/elevation.ts';
import { formatRecordingCsv } from '../models/recordingCsv.ts';

function assertNear(actual: number, expected: number, tolerance = 0.001) {
  if (!Number.isFinite(actual) || Math.abs(actual - expected) > tolerance) {
    throw new Error(`Expected ${expected}° within ${tolerance}°, received ${actual}°.`);
  }
}

export const measurementCases = [
  {
    name: 'Accelerometer EWMA smooths an arm raise to 90°',
    run() {
      const armDown = { x: 0, y: -1, z: 0, timestamp: 0 };
      const horizontal = { x: -1, y: 0, z: 0, timestamp: 0 };
      const stillGyro = { x: 0, y: 0, z: 0, timestamp: 0 };

      let estimate = estimateElevation(armDown, stillGyro);
      assertNear(estimate.accelerometerDegrees, 0);

      estimate = estimateElevation(horizontal, { ...stillGyro, timestamp: 0.02 }, estimate);
      assertNear(estimate.accelerometerDegrees, 18);

      for (let step = 2; step <= 40; step++) {
        estimate = estimateElevation(horizontal, { ...stillGyro, timestamp: step * 0.02 }, estimate);
      }
      assertNear(estimate.accelerometerDegrees, 90, 0.1);
    },
  },
  {
    name: 'Complementary filter integrates the gyro and corrects toward accelerometer tilt',
    run() {
      const armDown = { x: 0, y: -1, z: 0, timestamp: 0 };
      const initial = estimateElevation(armDown, { x: 0, y: 0, z: 0, timestamp: 0 });
      const estimate = estimateElevation(armDown, { x: 0, y: 0, z: Math.PI, timestamp: 0.1 }, initial);

      // π rad/s for 0.1 s predicts 18°. The zero-degree tilt contributes 2%.
      assertNear(estimate.fusedDegrees, 17.64);
    },
  },
  {
    name: 'CSV includes every sample, both estimates, and elapsed milliseconds',
    run() {
      const csv = formatRecordingCsv([
        { timestamp: 500.125, accelerometerDegrees: 0.125, fusedDegrees: 0 },
        { timestamp: 500.145, accelerometerDegrees: 45, fusedDegrees: 46.25 },
        { timestamp: 500.168, accelerometerDegrees: 90.125, fusedDegrees: 89.5 },
      ]);
      const expected = [
        'elapsed_ms,accel_deg,fused_deg',
        '0,0.125,0.000',
        '20,45.000,46.250',
        '43,90.125,89.500',
        '',
      ].join('\r\n');

      if (csv !== expected) throw new Error(`Expected CSV:\n${expected}\nReceived:\n${csv}`);
    },
  },
];
