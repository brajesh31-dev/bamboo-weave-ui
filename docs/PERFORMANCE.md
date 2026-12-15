# Rendering and performance

The controls render their scenes locally using Canvas 2D. Short, input-triggered motion sequences stop at rest; components cancel their outstanding draw on disconnect. Reduced motion draws the settled result without a prolonged sequence. There is no runtime WebGL engine, media fetch, service-side rendering, or background audio process.

## Compare configured behavior

Start with one isolated route, then run the same sequence in the full gallery with the same viewport. Use Warp Tension to compare continuous input and Frame Lock or Shuttle Pass to compare a discrete beat. Inspect both accepted state and the frame progression. A ready gallery taking longer than the direct route is not by itself proof that the control is slow; more controls and more Canvas allocations are present.

Repeat an edit during a running sequence, and then let the interface settle. Note motion preference, browser, viewport, hardware and whether the import used an umbrella or separate package. Do not infer low-power device results from the Chromium CI runner.

| Goal | Evidence |
| --- | --- |
| Faster path to interactive | Compare the same viewport and static build in a cold and warm load; record module and page load separately. |
| Smooth active drawing | Review frame progression during the same real gesture, and separate a single startup frame from recurrent slow frames. |
| No idle draw leak | Check after a settled edit and after repeated mount/unmount in the host application. |
| Thin browser package | Compare the installed independent archive and umbrella artifact. An umbrella subpath narrows registration, not the archive bytes. |

Use [browser verification](VERIFICATION.md) for a reproducible check and the performance issue form for concrete regressions. No universal device speed, memory budget, or FPS target is asserted.
