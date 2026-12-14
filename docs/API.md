# API and integration

Load one module in a browser client (or use the umbrella). Each component emits `bamboo-weave-change` on an effective user state change. Events bubble and cross the shadow root. Programmatic setters are silent and present the final state immediately. Read or write properties after `customElements.whenDefined` in framework integrations.

| Component | Initial state | Value and event.detail |
| --- | --- | --- |
| [Warp Tension](../warp-tension/README.md) | `{"value": 42}` | 0–100 integer percent, emits {value}. |
| [Shuttle Pass](../shuttle-pass/README.md) | `{"count": 0}` | 0–4 lanes; emits {count}. |
| [Reed Beat](../reed-beat/README.md) | `{"value": 34}` | 0–100 integer percent; emits {value}. |
| [Braid Routing](../braid-routing/README.md) | `{"material": "plain"}` | value plain, basket, or twill. Emits {material}. |
| [Frame Lock](../frame-lock/README.md) | `{"open": false}` | Boolean locked (open is a compatibility alias); true means locked. Emits {open}. |
| [Strand Bundle](../strand-bundle/README.md) | `{"layers": 3}` | Bitmask 1 bamboo, 2 green silk, 4 dark binding. Emits {layers}. |
| [Edge Turn](../edge-turn/README.md) | `{"count": 0}` | 0–3 quarter turns with wrap. Emits {count}. |
| [Lacquer Cure](../lacquer-cure/README.md) | `{"value": 25}` | 0–100 integer progress; emits {value}. This is a visual control, not curing guidance. |

For single-key controls write `element.value` (aliases: Frame Lock also exposes `locked`). Initial attributes use each schema key, except Braid Routing reads `value` and Frame Lock uses the presence of `open`. Controls read initial attributes on connection and do not observe mutations. Numeric inputs clamp and round; Events update your state synchronously; animations are not a promise that an external operation succeeded.

These elements are browser-only and are not form-associated. For an application form mirror values into named fields, handle reset yourself and validate submitted values normally. The shadow structure and Canvas paths are not public APIs.
