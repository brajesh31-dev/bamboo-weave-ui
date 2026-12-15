# Verification

Use the tested local entry points before judging a screenshot or a package. CI uses Node 24, while the manifest supports Node 22 or newer. The Node tests and browser script have different evidence responsibilities.

| Check | Evidence |
| --- | --- |
| `npm test` | Root layout, aliases, manifest exports, and component registration contracts |
| `npm run test:packages` | Umbrella and eight separate packages install offline and register the intended elements |
| `npm run build` and `npm run test:browser` | Gallery and all direct routes, state progression, desktop and 390 px viewport behavior, motion frames and settled state, touch, keyboard, and the host example |
| `node scripts/check-docs.mjs` | Internal Markdown targets and heading anchors resolve |
| npm audit, CodeQL, secret and malware checks | Exact dependency and security workflow results, reviewed separately from native alerts |
| Pages build, deployed routes and version.json | Current live output matches the intended main commit |
| Tagged checksums and release jobs | Existing immutable assets and verified registry versions, not a new npmjs.com claim |

The browser script runs Chromium in controlled desktop and phone-width contexts. It is not an exhaustive screen-reader, Safari, Firefox or physical hardware certification. Check all of those independently if a deployment requires it. Record a failing step, expected state, actual state, device, version, and whether the test uses a standalone package or the gallery.

Short regressions worth preserving: one pass adds a lane; the lock's pressed state follows semantic lock rather than recoil; toggling the dark binding takes the default mask from 3 to 7 and back; reduced motion reaches the same state without intermediate travel. The host example verifies that a form mirror follows the event. See [deployment](DEPLOYMENT.md) and [release scope](../RELEASE.md) before declaring an update shipped.
