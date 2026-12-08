# Lab B3 — Arm Elevation

## Run the sensor check

Use a Node.js version supported by Expo SDK 58, such as Node 24.3 or later in the Node 24 release line.

```powershell
npm ci
npm start
```

Put the computer and iPhone on the same Wi-Fi and scan the QR code with the iPhone camera to open the project in Expo Go. If prompted, sign in to the same Expo account in the CLI and Expo Go.

Tap **Start sensor check**. Hold the phone against your upper arm in one orientation, pause with your arm down, raise it to horizontal, pause again, then lower it. **Stop sensor check** freezes the latest values. Record the axis and orientation observations in `SPEC.md`.

## Current structure

- `index.ts` registers the app with Expo.
- `App.tsx` renders the sensor check and its controls.
- `sensors/usePhoneSensorCheck.ts` manages the Expo sensor subscriptions and passes the latest readings to the screen.
- `SPEC.md` tracks requirements, setup decisions, and the Session 1 device checks.

Run `npm run typecheck` to check the TypeScript code.
