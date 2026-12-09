import type { ElevationEstimate } from './elevation';

export function formatRecordingCsv(samples: readonly ElevationEstimate[]): string {
  const rows = ['elapsed_ms,accel_deg,fused_deg'];
  const startTime = samples[0]?.timestamp ?? 0;

  for (const sample of samples) {
    const elapsedMs = Math.round((sample.timestamp - startTime) * 1000);
    const accelerometer = sample.accelerometerDegrees.toFixed(3);
    const fused = sample.fusedDegrees.toFixed(3);
    rows.push(`${elapsedMs},${accelerometer},${fused}`);
  }

  return `${rows.join('\r\n')}\r\n`;
}
