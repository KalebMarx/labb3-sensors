# Lab B3 — Arm Elevation

## Record arm elevation

Use a Node.js version supported by Expo SDK 58, such as Node 24.3 or later in the Node 24 release line.

```powershell
npm ci
npm start
```

Put the computer and iPhone on the same Wi-Fi and scan the QR code with the iPhone camera to open the project in Expo Go. If prompted, sign in to the same Expo account in the CLI and Expo Go.

Tap **Start recording**. Hold the phone against the front of your upper arm, with the screen facing forward and the top edge toward your shoulder. Pause with your arm down, lift it sideways to horizontal, pause again, then lower it. The graph plots both elevation estimates against elapsed time. Tap **Stop recording** to keep the completed graph on screen. Starting again clears the previous graph.

After stopping, tap **Export CSV** and choose **Save to Files** in the iPhone share sheet. The file contains elapsed milliseconds and both elevation estimates in degrees, with one row per sample. Export each trial before starting the next one.

## Current structure

- `index.ts` registers the app with Expo.
- `App.tsx` renders the recording and export controls and the latest angle estimates.
- `components/ElevationGraph.tsx` plots both estimates in degrees against seconds since the first sample.
- `viewmodels/useMeasurementViewModel.ts` coordinates Start, Stop, and Export. It keeps timestamped samples and passes them to the screen.
- `sensors/phoneImuSource.ts` subscribes to the phone's accelerometer and gyroscope through Expo.
- `models/elevation.ts` calculates the accelerometer-only EWMA and the complementary filter estimates.
- `models/recordingCsv.ts` formats the recording as CSV. `services/shareRecording.ts` writes the file and opens the share sheet.
- `SPEC.md` tracks requirements, setup decisions, and the Session 1 device checks.

## Run the tests

Run `npm test` for a quick terminal check or `npm run typecheck` to check the TypeScript code.

For the lab's device check, stop any running Expo server and run `npm run test:device`. Scan the QR code in Expo Go and record the results shown on the **Measurement tests** screen in the test report. The shared cases in `tests/measurementCases.ts` cover EWMA smoothing, gyro integration and correction, and CSV formatting. Use `npm start` to return to the recording screen and verify the full recording and export flow with real sensor readings.
