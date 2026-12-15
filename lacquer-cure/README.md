# Lacquer Cure

Compare illustrated wet and set surface finishes while the underlying plait remains. The progress is not chemical curing guidance or a materials forecast.

[Open the standalone live demo](https://brajesh31-dev.github.io/bamboo-weave-ui/lacquer-cure/) · [Workshop](https://brajesh31-dev.github.io/bamboo-weave-ui/) · [Stable v1.0.0 downloads](https://github.com/brajesh31-dev/bamboo-weave-ui/releases/tag/v1.0.0)

## Try the real control

Open **Cure progress**, starting at 25%. Use Home and End to compare the highlight on either end of the range. The visible value and event are available whether you watch the reflection change or ask the browser to reduce motion.

## Install just this instrument

After configuring only this scope for GitHub Packages and authenticating as described in [installation](../INSTALL.md):

~~~sh
npm install @brajesh31-dev/bamboo-weave-ui-lacquer-cure@1.0.0
~~~

Import that package in the browser, or serve a verified copy of the individual source module with your page. A same-folder HTML file can use:

~~~html
<script type="module" src="./lacquer-cure.js"></script>
<bamboo-weave-lacquer-cure></bamboo-weave-lacquer-cure>
~~~

The standalone entry registers only this tag; it does not require the umbrella. Serving the module over HTTP avoids local-file import restrictions. [Installation](../INSTALL.md) covers checksummed archives and registry credentials.

## State and integration

Use the `value` initial attribute and numeric `element.value` property for a whole percentage from 0 to 100. The event detail is `{value}`. A property update sets the displayed result without pretending to complete a real curing process.

`bamboo-weave-change` bubbles and crosses the shadow root. Start listening in the browser after the element is defined. Canvas and private shadow selectors are not public integration hooks. Use [the public API](../docs/API.md), [accessibility](../ACCESSIBILITY.md), and [browser verification](../docs/VERIFICATION.md) to check your host integration.
