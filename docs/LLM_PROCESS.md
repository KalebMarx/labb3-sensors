# LLM Process — Lab B3

## Session log

### Session 1 — 2026-12-08 — Basic sensor display

- **Time spent** — [Add your approximate time.]
- **Task and tool** — Asked Codex, “can you help me setup session 1?” The session followed the plan for the Expo and iPhone setup.
- **What Codex produced** — Codex helped set up a basic Expo app that shows live X, Y, and Z values from the phone’s accelerometer and gyroscope, along with their timestamps. Starting the sensor check begins the updates. Stopping it leaves the latest readings visible. The display makes it possible to see which axes respond during an arm raise and lower before choosing the axes for elevation calculations. Codex also added an observation table to `SPEC.md`.
- **What I kept or changed, and why** — [Describe your own decision.]
- **What I checked and observed** — [Add what you tried on the iPhone and what you saw.]
- **Where the AI helped or fell short** — [Add an example from your experience.]

### Session 2 — 2026-12-09 — Live elevation graph

- **Time spent** — [Add your approximate time.]
- **Task and tool** — I asked Codex whether the raw sensor values had to be shown. Since I’m aiming for a pass and chose the live graph option, I asked Codex to remove the raw-value panels and add the graph.
- **What Codex produced** — The screen now shows the two elevation estimates in degrees and plots them against elapsed time. The ViewModel collects the timestamped angle samples while recording. The graph stays visible after Stop and clears when a new recording starts.
- **What I kept or changed, and why** — I kept the two angle readouts and removed the raw panels from the screen because the graph and angle readouts are what I need for the lab. The app still uses the raw sensor readings internally to calculate both estimates.
- **What I checked and observed** — [Add what you observed on your iPhone during recording and after Stop.]
- **Where the AI helped or fell short** — [Add anything you had to clarify or change after trying the graph.]

## Who wrote what

| Component | Who wrote it | Contribution |
| --- | --- | --- |
| Expo setup, `App.tsx`, and `sensors/usePhoneSensorCheck.ts` | Codex | Set up the project and built the raw sensor display. [Add your contribution or review.] |
| `App.tsx`, `components/ElevationGraph.tsx`, and `viewmodels/useMeasurementViewModel.ts` | Codex | I chose to remove the raw panels and use a live graph. Codex updated the screen, built the graph, and added sample collection to the ViewModel. |

## Representative prompts

1. **Prompt** — “can you help me setup session 1?”
   - **Why I asked and what I did with the response** — [Add your reason and follow-up.]
2. **Prompt** — “Are the raw values supposed to be shown?”
   - **Why I asked and what I did with the response** — I wanted to know which readings the lab required on screen. After confirming that the raw panels were optional, I asked Codex to remove them and add the live graph.

## AI mistakes or limitations

[Record a specific example, how you noticed it, and what you did about it.]
