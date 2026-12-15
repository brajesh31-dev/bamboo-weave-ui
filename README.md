# Bamboo Weave UI

![An illustrated loaded green-lacquer frame with layered plait and floating bamboo ribbon](docs/visuals/hero.svg)

**A weaving workshop you can operate, not just watch.**

Tighten the warp and let the reeds catch up to the jaws. Drive the shuttle and watch a new weft lane remain after the pass. Pull the wedge home, see the contact glint, and leave the frame locked. Bamboo Weave pairs original procedural art with eight real browser controls and no runtime dependency.

[![Browser and package verification](https://github.com/brajesh31-dev/bamboo-weave-ui/actions/workflows/verify.yml/badge.svg)](https://github.com/brajesh31-dev/bamboo-weave-ui/actions/workflows/verify.yml) [![MIT license](https://img.shields.io/badge/License-MIT-729255)](LICENSE)

[**Live studio**](https://brajesh31-dev.github.io/bamboo-weave-ui/) · [Collection](#collection) · [Quickstart](#quickstart) · [Technical documents](docs/README.md) · [Distribution](#distribution) · [v1.0.0 downloads](https://github.com/brajesh31-dev/bamboo-weave-ui/releases/tag/v1.0.0)

## Contents

- [Collection](#collection)
- [Choreography study](#choreography-study)
- [Quickstart](#quickstart)
- [Use a weave selection in a form](#use-a-weave-selection-in-a-form)
- [Distribution](#distribution)
- [Development and verification](#development-and-verification)
- [Project handbook](#project-handbook)

## Collection

| Component | Element | Studio action | Individual installation (GitHub Packages) |
| --- | --- | --- | --- |
| [Warp Tension](https://brajesh31-dev.github.io/bamboo-weave-ui/warp-tension/) · [API](warp-tension/README.md) | `<bamboo-weave-warp-tension>` | Move the frame jaws and watch spaced bamboo strips lift and tighten after their anchors move. | `npm install @brajesh31-dev/bamboo-weave-ui-warp-tension` |
| [Shuttle Pass](https://brajesh31-dev.github.io/bamboo-weave-ui/shuttle-pass/) · [API](shuttle-pass/README.md) | `<bamboo-weave-shuttle-pass>` | Send a polished shuttle through each lane; a new reed line remains after the carrier returns to rest. | `npm install @brajesh31-dev/bamboo-weave-ui-shuttle-pass` |
| [Reed Beat](https://brajesh31-dev.github.io/bamboo-weave-ui/reed-beat/) · [API](reed-beat/README.md) | `<bamboo-weave-reed-beat>` | Set compaction; the slotted reed makes contact first, then the neighboring weft rows pack more closely. | `npm install @brajesh31-dev/bamboo-weave-ui-reed-beat` |
| [Braid Routing](https://brajesh31-dev.github.io/bamboo-weave-ui/braid-routing/) · [API](braid-routing/README.md) | `<bamboo-weave-braid-routing>` | Choose one of three actual over-under patterns and inspect which strand takes the upper route. | `npm install @brajesh31-dev/bamboo-weave-ui-braid-routing` |
| [Frame Lock](https://brajesh31-dev.github.io/bamboo-weave-ui/frame-lock/) · [API](frame-lock/README.md) | `<bamboo-weave-frame-lock>` | Seat a lacquered wedge. The jaw starts open, meets the wedge, rebounds, then remains mechanically seated. | `npm install @brajesh31-dev/bamboo-weave-ui-frame-lock` |
| [Strand Bundle](https://brajesh31-dev.github.io/bamboo-weave-ui/strand-bundle/) · [API](strand-bundle/README.md) | `<bamboo-weave-strand-bundle>` | Select up to three working strands. Each adds a distinct colored path and anchors to its neighboring link. | `npm install @brajesh31-dev/bamboo-weave-ui-strand-bundle` |
| [Edge Turn](https://brajesh31-dev.github.io/bamboo-weave-ui/edge-turn/) · [API](edge-turn/README.md) | `<bamboo-weave-edge-turn>` | Rotate an asymmetrically bound weaving specimen by quarter turns, revealing the orientation of its finishing edge. | `npm install @brajesh31-dev/bamboo-weave-ui-edge-turn` |
| [Lacquer Cure](https://brajesh31-dev.github.io/bamboo-weave-ui/lacquer-cure/) · [API](lacquer-cure/README.md) | `<bamboo-weave-lacquer-cure>` | Move a modeled surface from wet to set; sheen shrinks and the plaited ridges stay visible. | `npm install @brajesh31-dev/bamboo-weave-ui-lacquer-cure` |

## Choreography study

![Chromium states of tightening reeds, shuttle travel and wedge engagement](docs/visuals/contact-study.png)

```mermaid
flowchart LR
    U["Native input"] --> S["Accept value and dispatch the event"]
    S --> O["Accessible readout"]
    S --> M["Layered Canvas response"]
    M --> D{"Reduced motion?"}
    D -->|Yes| R["Show settled material"]
    D -->|No| L["Lead, contact and settle"]
```

In Warp Tension, the anchors lead and the geometry follows. In Shuttle Pass, the carrier moves first and the newly woven row stays. Frame Lock adds a contact accent and brief recoil before its settled geometry. The motion is illustrative, not an accurate historical workshop simulation or an external confirmation. See [material notes and sources](docs/MATERIALS.md).

## Quickstart

Try the live Pages URL without a package:

~~~html
<script type="module" src="https://brajesh31-dev.github.io/bamboo-weave-ui/warp-tension/warp-tension.js"></script>
<bamboo-weave-warp-tension></bamboo-weave-warp-tension>
~~~

That URL is a moving preview, not a pinned release. For a local checkout, run `python3 -m http.server 8000 --bind 127.0.0.1` and open the gallery or any of its standalone routes. Use a browser entry point; do not import these element classes during SSR.

~~~js
await import('./strand-bundle/strand-bundle.js');
const proof = document.querySelector('bamboo-weave-strand-bundle');
proof.addEventListener('bamboo-weave-change', (event) => {
  console.log(event.detail.layers);
});
~~~

## Use a weave selection in a form

Strand Bundle reports selected layers as a bitmask: 1 for bamboo, 2 for green silk, and 4 for dark binding. The default value is 3 (bamboo and green silk). The control is not a form field on its own; mirror the bitmask into a named field if your app needs to submit it.

~~~html
<script type="module" src="./strand-bundle/strand-bundle.js"></script>
<form id="weave-specimen">
  <bamboo-weave-strand-bundle></bamboo-weave-strand-bundle>
  <input type="hidden" name="layers" value="3">
</form>
<script type="module">
  const form = document.querySelector("#weave-specimen");
  const bundle = form.querySelector("bamboo-weave-strand-bundle");
  bundle.addEventListener("bamboo-weave-change", ({ detail }) => {
    form.elements.layers.value = String(detail.layers);
  });
</script>
~~~

Toggle **Dark binding** and the named field becomes 7. Turning it off restores 3. The named field follows the event immediately, not the end of the Canvas animation. If you change the control programmatically or reset the parent form, synchronize the named field yourself; setters are silent. Validate submitted choices in the receiving application.

## Distribution

| Channel | Status |
| --- | --- |
| GitHub Pages | [Live gallery and eight separate demos](https://brajesh31-dev.github.io/bamboo-weave-ui/); the site tracks verified main builds |
| Reviewed source / local npm pack | Independently packable; no authentication needed |
| GitHub Releases | [v1.0.0](https://github.com/brajesh31-dev/bamboo-weave-ui/releases/tag/v1.0.0): browser ZIP, umbrella archive, eight separate archives, and SHA256SUMS |
| GitHub Packages | The umbrella and eight scoped packages were [verified at v1.0.0](https://github.com/brajesh31-dev/bamboo-weave-ui/actions/runs/49307205361) |
| Public npm | Separate registry; no public npm release is claimed here |

For GitHub Packages, configure only the `@brajesh31-dev` scope and authenticate with a read-only packages credential. Keep tokens outside the repository:

~~~ini
@brajesh31-dev:registry=https://npm.pkg.github.com
~~~

Install exactly one control with the matching command above (append `@1.0.0` to pin the current release). Alternatively, verify a downloaded tarball against the release checksum and install its local path. From a checkout, `npm pack ./strand-bundle --ignore-scripts` builds that standalone archive. The umbrella root registers all eight; an umbrella subpath loads one control, but still installs the entire umbrella package.

## Development and verification

~~~sh
npm ci --ignore-scripts
npm test
npm run build
npm run test:packages
npm run test:browser
~~~

The browser test uses Chromium and the built Pages routes. Set `CHROME_PATH` if necessary. For keyboard and reduced-motion support see [ACCESSIBILITY](ACCESSIBILITY.md). The [API](docs/API.md) documents initial values, user events and integration limits. Read [RELEASE](RELEASE.md) before publishing.

## Project handbook

| Start with | Then use |
| --- | --- |
| [Quickstart](QUICKSTART.md) and [installation](INSTALL.md) | [Working form example](https://brajesh31-dev.github.io/bamboo-weave-ui/examples/vanilla-js/) and [API](docs/API.md) |
| [Design and motion](docs/DESIGN_SYSTEM.md) and [architecture](docs/README.md) | [Original material context](docs/MATERIALS.md) and [performance](docs/PERFORMANCE.md) |
| [Accessibility](ACCESSIBILITY.md) and [compatibility](COMPATIBILITY.md) | [What the checks prove](docs/VERIFICATION.md) and [project checklist](docs/PROJECT-CHECKLIST.md) |
| [Support](SUPPORT.md), [security](SECURITY.md), and [privacy](PRIVACY.md) | [Limitations](DISCLAIMER.md) and [security boundaries](docs/SECURITY-BOUNDARIES.md) |
| [Contributing](CONTRIBUTING.md) and [conduct](CODE_OF_CONDUCT.md) | [Maintainers](MAINTAINERS.md), [governance](GOVERNANCE.md), and [roadmap](ROADMAP.md) |
| [Pages deployment](docs/DEPLOYMENT.md) and [releases](RELEASE.md) | [Changelog](CHANGELOG.md), [credits](CREDITS.md), and [citation](CITATION.cff) |

Original code and procedural artwork © 2026 [Brajesh Kumar](https://github.com/brajesh31-dev), [MIT](LICENSE). Museum sources are linked for design context only; collection images and inscriptions are not used.
