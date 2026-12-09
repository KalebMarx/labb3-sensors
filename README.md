# Lab B3 — Arm Elevation

## Record arm elevation

Use a Node.js version supported by Expo SDK 58, such as Node 24.3 or later in the Node 24 release line.

```powershell
npm ci
npm start
```

Put the computer and iPhone on the same Wi-Fi and scan the QR code with the iPhone camera to open the project in Expo Go. If prompted, sign in to the same Expo account in the CLI and Expo Go.

Tap **Start recording**. Hold the phone against the front of your upper arm, with the screen facing forward and the top edge toward your shoulder. Pause with your arm down, lift it sideways to horizontal, pause again, then lower it. The graph plots both elevation estimates against elapsed time. Tap **Stop recording** to keep the completed graph on screen. Starting again clears the previous graph.

## Current structure

- `index.ts` registers the app with Expo.
- `App.tsx` renders the recording controls and the latest angle estimates.
- `components/ElevationGraph.tsx` plots both estimates in degrees against seconds since the first sample.
- `viewmodels/useMeasurementViewModel.ts` coordinates Start and Stop, keeps timestamped samples, and passes them to the screen.
- `sensors/phoneImuSource.ts` subscribes to the phone's accelerometer and gyroscope through Expo.
- `models/elevation.ts` calculates the accelerometer-only EWMA and the complementary filter estimates.
- `SPEC.md` tracks requirements, setup decisions, and the Session 1 device checks.

Run `npm run typecheck` to check the TypeScript code.
