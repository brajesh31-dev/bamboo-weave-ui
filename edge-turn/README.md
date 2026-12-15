# Edge Turn

Rotate the asymmetric bound edge so the active orientation can be read even though the specimen uses similar colors around its perimeter.

[Open the standalone live demo](https://brajesh31-dev.github.io/bamboo-weave-ui/edge-turn/) · [Workshop](https://brajesh31-dev.github.io/bamboo-weave-ui/) · [Stable v1.0.0 downloads](https://github.com/brajesh31-dev/bamboo-weave-ui/releases/tag/v1.0.0)

## Try the real control

Use the clockwise button four times. The orientation reads 90°, 180°, 270°, then 0°. Use the opposite button once to verify wrap in the other direction. In reduced motion the same orientation and count are reported without requiring the turn to be visible.

## Install just this instrument

After configuring only this scope for GitHub Packages and authenticating as described in [installation](../INSTALL.md):

~~~sh
npm install @brajesh31-dev/bamboo-weave-ui-edge-turn@1.0.0
~~~

Import that package in the browser, or serve a verified copy of the individual source module with your page. A same-folder HTML file can use:

~~~html
<script type="module" src="./edge-turn.js"></script>
<bamboo-weave-edge-turn></bamboo-weave-edge-turn>
~~~

The standalone entry registers only this tag; it does not require the umbrella. Serving the module over HTTP avoids local-file import restrictions. [Installation](../INSTALL.md) covers checksummed archives and registry credentials.

## State and integration

`element.value` is the whole quarter-turn step 0–3, and the initial `count` attribute uses that same convention. The event sends `{count}`, not degrees; multiply by 90 when your host needs degrees. Assigning a value is silent.

`bamboo-weave-change` bubbles and crosses the shadow root. Start listening in the browser after the element is defined. Canvas and private shadow selectors are not public integration hooks. Use [the public API](../docs/API.md), [accessibility](../ACCESSIBILITY.md), and [browser verification](../docs/VERIFICATION.md) to check your host integration.
