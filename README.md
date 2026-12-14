# Bamboo Weave UI

![An illustrated loaded green-lacquer frame with layered plait and floating bamboo ribbon](docs/visuals/hero.svg)

**A weaving workshop you can operate, not just watch.**

Tighten the warp and let the reeds catch up to the jaws. Drive the shuttle and watch a new weft lane remain after the pass. Pull the wedge home, see the contact glint, and leave the frame locked. Bamboo Weave pairs original procedural art with eight real browser controls and no runtime dependency.

[**Live studio**](https://brajesh31-dev.github.io/bamboo-weave-ui/) · [Collection](#collection) · [Quickstart](#quickstart) · [Technical documents](docs/README.md) · [Distribution](#distribution)

## Collection

| Component | Element | Studio action | Install command, after publication |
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

In Warp Tension, the anchors lead and the geometry follows. In Shuttle Pass, the carrier moves first and the newly woven row stays. Frame Lock adds a contact accent and brief recoil before its settled geometry. The motion is illustrative, not an accurate historical workshop simulation or an external confirmation. See [material notes and sources](docs/MATERIALS.md).

## Quickstart

Play with the development Pages URL without a package:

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

## Distribution

| Channel | Status |
| --- | --- |
| GitHub Pages | Workflow prepared; publication and live test pending |
| Reviewed source / local npm pack | Independently packable; no authentication needed |
| GitHub Releases | No release yet; do not treat locals as published |
| GitHub Packages | Workflow staged; no registry package claimed |
| Public npm | Not published; verify separately |

Run `npm pack ./strand-bundle --ignore-scripts` from the root to get a standalone tarball, then install that local path in a browser app. The umbrella `@brajesh31-dev/bamboo-weave-ui` registers all eight or exposes one subpath per control.

## Development and verification

~~~sh
npm ci --ignore-scripts
npm test
npm run build
npm run test:packages
npm run test:browser
~~~

The browser test uses Chromium and the built Pages routes. Set `CHROME_PATH` if necessary. For keyboard and reduced-motion support see [ACCESSIBILITY](ACCESSIBILITY.md). The [API](docs/API.md) documents initial values, user events and integration limits. Read [RELEASE](RELEASE.md) before publishing.

Original code and procedural artwork © 2026 [Brajesh Kumar](https://github.com/brajesh31-dev), [MIT](LICENSE). Museum sources are linked for design context only; collection images and inscriptions are not used.
