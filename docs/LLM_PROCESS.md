# LLM Process — Lab B3

## Session log

### Session 1 — 2026-12-08 — Basic sensor display - 30 min

I setup a simple sensor display with raw values just to test if it worked.


### Session 2 — 2026-12-09 — Live elevation graph - 30 min

I used codex to translate the raw values into angles and remove the old panel with raw values to improve the user experience

### Session 3 — 2026-12-09 — CSV export and device tests - 90 min

Implemented CSV Export with Codex and finished process reports



## Who wrote what

| Component | Who wrote it | Contribution |
| --- | --- | --- |
| Expo setup, `App.tsx`, and the initial `sensors/usePhoneSensorCheck.ts` | Codex | Set up the first raw sensor display. I reviewed the structure and asked how to split it into MVVM layers. |
| `models/elevation.ts`, `components/ElevationGraph.tsx`, and `viewmodels/useMeasurementViewModel.ts` | Codex | I asked for a readable angle helper and ViewModel and chose the live graph as the basic extra. |
| `models/recordingCsv.ts`, `services/shareRecording.ts`, and `tests/measurementCases.ts` | Codex | Codex implemented export and the test cases. I ran the tests on the iPhone and opened the exported file in Numbers. |
| `docs/TEST_REPORT.md` | Shared | I supplied the iPhone results, and Codex put them into Appendix A. |

## Representative prompts

All my prompts started with "How can I implement x" to get an understanding, after that I simply told Codex "Implement it"

## AI mistakes or limitations

Only thing I can think of was that it kept the raw values after adding the angles.