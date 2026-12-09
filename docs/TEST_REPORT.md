# Appendix A — Lab B3 Test Report

## Automated tests on iPhone

I ran the three tests on an iPhone 13 in Expo Go. The **Measurement tests** screen showed **3 of 3 passed**. The tests use fixed inputs to check the angle calculations and CSV formatting.

| Requirement | Test case | Expected result | Result |
| --- | --- | --- | --- |
| W-02 | Accelerometer EWMA with arm-down and horizontal readings | The estimate starts at 0°, moves to 18° on the first horizontal sample, and settles within 0.1° of 90°. | Pass |
| W-03 | Complementary filter with a gyro rate of π rad/s for 0.1 s and an accelerometer tilt of 0° | The gyro predicts 18°. The accelerometer correction brings the estimate to 17.64°. | Pass |
| W-05 | CSV export with three timestamped samples | The CSV contains three data rows at 0, 20, and 43 ms, with both angle estimates in each row. | Pass |

## Manual recording and export on iPhone

| Requirement | What I checked | Result |
| --- | --- | --- |
| W-01, W-04 | I started a recording and raised and lowered my arm. | Both angle estimates updated in the live graph. |
| W-04 | I tapped Stop. | The finished graph stayed visible. |
| W-05 | I exported the recording, saved the CSV, and opened it in Numbers on the iPhone. | Numbers opened the exported file. |

## Mutation checks on the development computer

Codex made temporary changes in memory to check that each test could catch a fault. Each change caused the corresponding test to fail.

| Test | Temporary change | Observed result |
| --- | --- | --- |
| Accelerometer EWMA | Set the EWMA weight to 1, removing the smoothing. | Test failed. |
| Complementary filter | Replaced the gyro contribution with zero. | Test failed. |
| CSV formatting | Used the raw timestamps instead of subtracting the first timestamp. | Test failed. |

## Test files

- [measurementCases.ts](../tests/measurementCases.ts) contains the three test cases and their assertions.
- [MeasurementTestScreen.tsx](../tests/MeasurementTestScreen.tsx) runs the cases in Expo Go and displays the results.
- [measurement.test.cjs](../tests/measurement.test.cjs) runs the same cases in the terminal.
