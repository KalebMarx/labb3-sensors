import Svg, { Circle, G, Line, Polyline, Text } from 'react-native-svg';
import type { ElevationEstimate } from '../models/elevation';

export const ACCELEROMETER_COLOR = '#175a59';
export const FUSED_COLOR = '#6747a5';

const LEFT = 36;
const RIGHT = 296;
const TOP = 12;
const BOTTOM = 142;
const LABEL_COLOR = '#415c62';
const GRID_COLOR = '#d9e3e3';

export function ElevationGraph({ samples }: { samples: readonly ElevationEstimate[] }) {
  const first = samples[0];
  const last = samples[samples.length - 1];
  if (!first || !last) return null;

  const duration = Math.max(1, Math.ceil(last.timestamp - first.timestamp));
  const peak = samples.reduce((max, sample) => Math.max(max, sample.accelerometerDegrees, sample.fusedDegrees), 0);
  const maxDegrees = Math.max(90, Math.ceil(peak / 30) * 30);

  const timeToX = (seconds: number) => LEFT + (seconds / duration) * (RIGHT - LEFT);
  const degreesToY = (degrees: number) => BOTTOM - (degrees / maxDegrees) * (BOTTOM - TOP);

  function linePoints(angle: 'accelerometerDegrees' | 'fusedDegrees') {
    return samples.map((sample) => {
      const x = timeToX(sample.timestamp - first.timestamp);
      return `${x.toFixed(2)},${degreesToY(sample[angle]).toFixed(2)}`;
    }).join(' ');
  }

  return (
    <Svg
      width="100%"
      height={200}
      viewBox="0 0 310 184"
      accessible
      accessibilityRole="image"
      accessibilityLabel="Graph of accelerometer and accelerometer plus gyroscope elevation in degrees over time"
    >
      {[0, maxDegrees / 3, 2 * maxDegrees / 3, maxDegrees].map((degrees) => {
        const y = degreesToY(degrees);
        return (
          <G key={degrees}>
            <Line x1={LEFT} x2={RIGHT} y1={y} y2={y} stroke={GRID_COLOR} />
            <Text x={LEFT - 6} y={y + 4} textAnchor="end" fontSize={11} fill={LABEL_COLOR}>{`${degrees}°`}</Text>
          </G>
        );
      })}
      <Line x1={LEFT} x2={LEFT} y1={TOP} y2={BOTTOM} stroke={GRID_COLOR} />
      {[0, duration / 2, duration].map((seconds) => (
        <Text key={seconds} x={timeToX(seconds)} y={BOTTOM + 17} textAnchor="middle" fontSize={11} fill={LABEL_COLOR}>
          {seconds}
        </Text>
      ))}
      <Text x={(LEFT + RIGHT) / 2} y={BOTTOM + 34} textAnchor="middle" fontSize={11} fill={LABEL_COLOR}>
        Time (s)
      </Text>
      {samples.length === 1 ? (
        <Circle cx={LEFT} cy={degreesToY(first.fusedDegrees)} r={3} fill={FUSED_COLOR} />
      ) : (
        <>
          <Polyline points={linePoints('accelerometerDegrees')} stroke={ACCELEROMETER_COLOR} strokeWidth={2} fill="none" />
          <Polyline points={linePoints('fusedDegrees')} stroke={FUSED_COLOR} strokeWidth={2} strokeDasharray="5 3" fill="none" />
        </>
      )}
    </Svg>
  );
}
