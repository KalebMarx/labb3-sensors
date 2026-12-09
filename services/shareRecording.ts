import { File, Paths } from 'expo-file-system';
import { isAvailableAsync, shareAsync } from 'expo-sharing';
import type { ElevationEstimate } from '../models/elevation';
import { formatRecordingCsv } from '../models/recordingCsv';

export async function shareRecording(samples: readonly ElevationEstimate[]): Promise<boolean> {
  if (!(await isAvailableAsync())) return false;

  const date = new Date().toISOString().replace(/[:.]/g, '-');
  const file = new File(Paths.cache, `arm-elevation-${date}.csv`);
  file.create();
  await file.write(formatRecordingCsv(samples));

  await shareAsync(file.uri, {
    mimeType: 'text/csv',
    UTI: 'public.comma-separated-values-text',
  });
  return true;
}
