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
| W-01 | Start and stop a measurement using the phone's accelerometer and gyroscope. | Recording and Stop verified on iPhone |
| W-02 | Estimate elevation from accelerometer tilt and smooth it with EWMA. | iPhone logic test passed |
| W-03 | Estimate elevation with a complementary filter using accelerometer tilt and gyro rate. | iPhone logic test passed |
| W-04 | Show both estimates live and leave the graph visible after Stop. | Live and finished graph verified on iPhone |
| W-05 | Export both angles with timestamps in CSV. | iPhone logic test passed and exported file opened in Numbers |
| W-06 | Capture and plot slow (~10 s) and fast (~1 s) trials from 0° to 90° and back. | Planned |
| W-07 | If pursuing Option A, connect to one external sensor, select the source, and record and export using either source. | Optional higher-level extension |
| W-08 | Submit the reflection, test report and test files, README, SPEC, and AI process log. | In progress |

## Session 1 — phone sensor check (W-01)

The initial screen showed the latest raw X/Y/Z values and sensor timestamps at a requested preview interval of 150 ms. The current screen shows the two elevation estimates and their graph.

The sensor check was used to explore how accelerometer and gyroscope readings change during an arm raise. The mounting orientation assumed by the app is described below.

## Live angle estimates (W-01 to W-03)

`App.tsx` displays the angles. `viewmodels/useMeasurementViewModel.ts` coordinates the phone source and estimator. `sensors/phoneImuSource.ts` requests updates every 20 ms, and `models/elevation.ts` calculates the angles using the actual gyro timestamps.

The estimator assumes the top edge of the iPhone points toward the shoulder, with the screen facing forward and the arm lifting sideways. It uses accelerometer X/Y for tilt and gyro Z for rotation. The iPhone tests used fixed inputs to verify EWMA smoothing and the gyro prediction with accelerometer correction.

## Live graph (W-04)

The ViewModel keeps each timestamped angle sample and refreshes the screen about ten times per second while recording. `components/ElevationGraph.tsx` plots both estimates from the first sample onward. Stop shows the complete set of samples, and Start clears it for the next measurement.

## CSV export (W-05)

After Stop, Export CSV passes the same completed samples shown in the graph to `models/recordingCsv.ts`. The first sample is at `0` ms, and each row contains elapsed milliseconds and both angles in degrees. `services/shareRecording.ts` writes a temporary CSV and opens the share sheet. The CSV format test passed in Expo Go and the exported file opened in Numbers on the iPhone. The device check results are in [Appendix A](docs/TEST_REPORT.md).

## Session update log

| Date | What changed | Next check |
| --- | --- | --- |
| 2026-12-08 | Codex helped plan the structure, scaffold the Expo app, and build the raw sensor check. | Run it on the iPhone and fill in the observations above before choosing the estimator axes. |
| 2026-12-09 | Codex helped implement and explain the two angle estimates, the ViewModel, the live graph, and CSV export. The three logic tests passed on iPhone. Recording, the graph after Stop, and opening an exported CSV in Numbers were checked on the iPhone. | Finish the presentation plots and assemble the submission. |
