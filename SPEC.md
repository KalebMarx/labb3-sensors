# Lab B3 — Arm Elevation

## AI instructions

- Read this spec before changing the project. Keep each change small and link it to a requirement.
- Explain sensor axes, timestamps, and filter behaviour so we can defend the decisions at the oral exam.
- Leave test results, requirement sign-off, the process log, and the reflection to the students. At the end of each session, prompt us to record what we verified and update this spec.

## Project choices

- Platform: React Native and TypeScript with Expo. First target: iPhone 13 in Expo Go.
- Basic extra: live graph of both estimates that remains available after stopping.
- Grade target: Pass. Use the phone's sensors and the live graph.

## Requirements

| ID | Requirement | Status |
| --- | --- | --- |
| W-01 | Start and stop a measurement using the phone's accelerometer and gyroscope. | Implemented, pending device verification |
| W-02 | Estimate elevation from accelerometer tilt and smooth it with EWMA. | Implemented, pending device verification |
| W-03 | Estimate elevation with a complementary filter using accelerometer tilt and gyro rate. | Implemented, pending device verification |
| W-04 | Show both estimates live and leave the graph visible after Stop. | Implemented, pending device verification |
| W-05 | Export both angles with timestamps in CSV. | Planned |
| W-06 | Capture and plot slow (~10 s) and fast (~1 s) trials from 0° to 90° and back. | Planned |
| W-07 | If pursuing Option A, connect to one external sensor, select the source, and record and export using either source. | Pending scope and hardware confirmation |
| W-08 | Submit the reflection, test report and test files, README, SPEC, and AI process log. | In progress |

## Session 1 — phone sensor check (W-01)

The initial screen showed the latest raw X/Y/Z values and sensor timestamps at a requested preview interval of 150 ms. The current screen shows the two elevation estimates and their graph.

Use the same arm and phone orientation throughout. Hold still for a moment at each end of the movement. While raising and lowering, observe which gyroscope axis responds and whether its sign reverses.

| Observation | Device notes |
| --- | --- |
| Arm and phone orientation, including which way the screen and top edge face | |
| Accelerometer X/Y/Z at arm down | |
| Accelerometer X/Y/Z at arm horizontal | |
| Gyro axis and sign while raising and while lowering | |
| Both timestamps advance while live and stay fixed when stopped | |

## Live angle estimates (W-01 to W-03)

`App.tsx` displays the angles. `viewmodels/useMeasurementViewModel.ts` coordinates the phone source and estimator. `sensors/phoneImuSource.ts` requests updates every 20 ms, and `models/elevation.ts` calculates the angles using the actual gyro timestamps.

The estimator assumes the top edge of the iPhone points toward the shoulder, with the screen facing forward and the arm lifting sideways. It uses accelerometer X/Y for tilt and gyro Z for rotation. Verify that both angles start near 0°, approach 90° when held horizontal, and return near 0° after lowering. Check that Stop freezes the angles and that a fresh Start resets the filters.

## Live graph (W-04)

The ViewModel keeps each timestamped angle sample and refreshes the screen about ten times per second while recording. `components/ElevationGraph.tsx` plots both estimates from the first sample onward. Stop shows the complete set of samples, and Start clears it for the next measurement.

## Session update log

| Date | What changed | Next check |
| --- | --- | --- |
| 2026-12-08 | Codex helped plan the structure, scaffold the Expo app, and build the raw sensor check. | Run it on the iPhone and fill in the observations above before choosing the estimator axes. |
