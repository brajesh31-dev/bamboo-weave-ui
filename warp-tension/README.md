# Warp Tension

Move the frame jaws and adjust the spacing of the original reed strips. This is a browser visualization, not a calibrated mechanical measurement.

[Open the standalone live demo](https://brajesh31-dev.github.io/bamboo-weave-ui/warp-tension/) · [Workshop](https://brajesh31-dev.github.io/bamboo-weave-ui/) · [Stable v1.0.0 downloads](https://github.com/brajesh31-dev/bamboo-weave-ui/releases/tag/v1.0.0)

## Try the real control

The native **Warp tension** slider starts at 42%. Press End on the slider to reach 100% and watch the jaws lead the settling strips. Press Home to return to 0%. At reduced motion, the same percentage appears immediately without the staged following motion.

## Install just this instrument

After configuring only this scope for GitHub Packages and authenticating as described in [installation](../INSTALL.md):

~~~sh
npm install @brajesh31-dev/bamboo-weave-ui-warp-tension@1.0.0
~~~

Import that package in the browser, or serve a verified copy of the individual source module with your page. A same-folder HTML file can use:

~~~html
<script type="module" src="./warp-tension.js"></script>
<bamboo-weave-warp-tension></bamboo-weave-warp-tension>
~~~

The standalone entry registers only this tag; it does not require the umbrella. Serving the module over HTTP avoids local-file import restrictions. [Installation](../INSTALL.md) covers checksummed archives and registry credentials.

## State and integration

Set `element.value = 55` to display 55%. The public value is a whole percent between 0 and 100. The optional `value` attribute sets the initial percentage. User changes emit `{value}`; assigning the property does not emit.

`bamboo-weave-change` bubbles and crosses the shadow root. Start listening in the browser after the element is defined. Canvas and private shadow selectors are not public integration hooks. Use [the public API](../docs/API.md), [accessibility](../ACCESSIBILITY.md), and [browser verification](../docs/VERIFICATION.md) to check your host integration.
