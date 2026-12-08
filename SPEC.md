# Lab B3 — Arm Elevation

## AI instructions

- Read this spec before changing the project. Keep each change small and link it to a requirement.
- Explain sensor axes, timestamps, and filter behaviour so we can defend the decisions at the oral exam.
- Leave test results, requirement sign-off, the process log, and the reflection to the students. At the end of each session, prompt us to record what we verified and update this spec.

## Project choices

- Platform: React Native and TypeScript with Expo. First target: iPhone 13 in Expo Go.
- Basic extra: live graph of both estimates that remains available after stopping.
- Higher-level extension: Option A (Bluetooth) if targeting full marks. Confirm the grade target, external sensor model, and access to an iOS development build before starting the extension.

## Requirements

| ID | Requirement | Status |
| --- | --- | --- |
| W-01 | Start and stop a measurement using the phone's accelerometer and gyroscope. | Raw sensor check ready for device verification |
| W-02 | Estimate elevation from accelerometer tilt and smooth it with EWMA. | Planned |
| W-03 | Estimate elevation with a complementary filter using accelerometer tilt and gyro rate. | Planned |
| W-04 | Show both estimates live and leave the graph visible after Stop. | Planned |
| W-05 | Export both angles with timestamps in CSV. | Planned |
| W-06 | Capture and plot slow (~10 s) and fast (~1 s) trials from 0° to 90° and back. | Planned |
| W-07 | If pursuing Option A, connect to one external sensor, select the source, and record and export using either source. | Pending scope and hardware confirmation |
| W-08 | Submit the reflection, test report and test files, README, SPEC, and AI process log. | In progress |

## Session 1 — phone sensor check (W-01)

`App.tsx` shows the latest raw X/Y/Z values and sensor timestamps. `sensors/usePhoneSensorCheck.ts` checks sensor availability, subscribes on Start, and removes both subscriptions on Stop. The requested preview interval is 150 ms for readability. Choose and verify a recording interval separately before the fast trial.

Use the same arm and phone orientation throughout. Hold still for a moment at each end of the movement. While raising and lowering, observe which gyroscope axis responds and whether its sign reverses.

| Observation | Device notes |
| --- | --- |
| Arm and phone orientation, including which way the screen and top edge face | |
| Accelerometer X/Y/Z at arm down | |
| Accelerometer X/Y/Z at arm horizontal | |
| Gyro axis and sign while raising and while lowering | |
| Both timestamps advance while live and stay fixed when stopped | |

## Session update log

| Date | What changed | Next check |
| --- | --- | --- |
| 2026-12-08 | Codex helped plan the structure, scaffold the Expo app, and build the raw sensor check. | Run it on the iPhone and fill in the observations above before choosing the estimator axes. |
