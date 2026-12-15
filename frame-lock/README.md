# Frame Lock

Seat or release a drawn lacquer wedge. It offers a pressed-state control with visible mechanical storytelling, not an external lock or confirmation system.

[Open the standalone live demo](https://brajesh31-dev.github.io/bamboo-weave-ui/frame-lock/) · [Workshop](https://brajesh31-dev.github.io/bamboo-weave-ui/) · [Stable v1.0.0 downloads](https://github.com/brajesh31-dev/bamboo-weave-ui/releases/tag/v1.0.0)

## Try the real control

Focus **Lock weaving frame**, press Space and read the visible locked state. The wedge goes in before the brief recoil and remains seated. Press again to release. In reduced motion, check the same pressed state and event without requiring the rebound.

## Install just this instrument

After configuring only this scope for GitHub Packages and authenticating as described in [installation](../INSTALL.md):

~~~sh
npm install @brajesh31-dev/bamboo-weave-ui-frame-lock@1.0.0
~~~

Import that package in the browser, or serve a verified copy of the individual source module with your page. A same-folder HTML file can use:

~~~html
<script type="module" src="./frame-lock.js"></script>
<bamboo-weave-frame-lock></bamboo-weave-frame-lock>
~~~

The standalone entry registers only this tag; it does not require the umbrella. Serving the module over HTTP avoids local-file import restrictions. [Installation](../INSTALL.md) covers checksummed archives and registry credentials.

## State and integration

The preferred property is `element.locked`; `element.open` is a legacy compatibility alias and **true means locked**. `element.value` also represents the Boolean state. An `open` attribute at connection initializes the locked illustration. User activation emits `{open}`; programmatic setting is silent.

`bamboo-weave-change` bubbles and crosses the shadow root. Start listening in the browser after the element is defined. Canvas and private shadow selectors are not public integration hooks. Use [the public API](../docs/API.md), [accessibility](../ACCESSIBILITY.md), and [browser verification](../docs/VERIFICATION.md) to check your host integration.
