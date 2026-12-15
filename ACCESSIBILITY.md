# Accessibility

Use native slider arrows, Home or End for warp tension, reed compaction and cure progress. Use Space on the strand checkboxes and your browser's native select keys for braid patterns. Shuttle, Clear, orientation buttons and Frame Lock respond to Space or Enter. Labels, focus indicators and state text do not rely on color or the Canvas images. The lock is a pressed-state button; motion is not a substitute for its state.

Reduced motion renders the same outcome immediately. Exact-SHA Chromium checks cover desktop, 390 px, native keyboard, mobile touch buttons, isolated routes, outcomes and progress frames. It is not an exhaustive accessibility certification.

## Reproduce an interaction without relying on the artwork

| Control | What to try | What to verify |
| --- | --- | --- |
| Warp Tension, Reed Beat, Lacquer Cure | Tab to the slider and use Home, End or arrow keys | The native value and the visible text change; the artwork is not required to read the value |
| Shuttle Pass | Focus **Pass the shuttle**, activate once, then inspect the lane count | One pass adds one lane. Clearing the weave resets the count |
| Braid Routing | Focus **Interlace pattern** and choose an option using your browser's keyboard keys | The named selection changes even when the over-under artwork cannot be seen |
| Frame Lock | Press Space once, then again | The pressed state follows the lock and unlock actions, not the animation duration |
| Strand Bundle | Toggle **Dark binding** on or off | The checkbox state, matching display, and event value change together |
| Edge Turn | Activate the clockwise or counterclockwise button | The orientation wraps after four quarter turns |

Repeat the sequence with reduced motion enabled. Use a touch device or a 390 px test viewport to check control size and avoid relying on hover. For a focus issue, identify the starting control and which key moves focus to an unexpected place. For a visual issue, give the exact URL and viewport and state whether the underlying value is still visible.

The drawings are illustrative; visible text and native semantics describe selected values but do not provide full nonvisual descriptions of every original pattern. The automated checks do not establish all screen reader or physical-device behavior.
