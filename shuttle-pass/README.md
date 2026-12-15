# Shuttle Pass

Advance one weaving lane at a time. The carrier passes through the frame and leaves a reed line behind rather than simply playing a loop.

[Open the standalone live demo](https://brajesh31-dev.github.io/bamboo-weave-ui/shuttle-pass/) · [Workshop](https://brajesh31-dev.github.io/bamboo-weave-ui/) · [Stable v1.0.0 downloads](https://github.com/brajesh31-dev/bamboo-weave-ui/releases/tag/v1.0.0)

## Try the real control

Focus **Pass the shuttle** and press Enter once. The new committed count is one of four lanes; the browser then shows the carrier travel. Fill the remaining lanes, and clear them to start over. Retest in reduced motion: the lane counter and the accepted result should be the same.

## Install just this instrument

After configuring only this scope for GitHub Packages and authenticating as described in [installation](../INSTALL.md):

~~~sh
npm install @brajesh31-dev/bamboo-weave-ui-shuttle-pass@1.0.0
~~~

Import that package in the browser, or serve a verified copy of the individual source module with your page. A same-folder HTML file can use:

~~~html
<script type="module" src="./shuttle-pass.js"></script>
<bamboo-weave-shuttle-pass></bamboo-weave-shuttle-pass>
~~~

The standalone entry registers only this tag; it does not require the umbrella. Serving the module over HTTP avoids local-file import restrictions. [Installation](../INSTALL.md) covers checksummed archives and registry credentials.

## State and integration

Read `element.value` for the accepted lane count from 0 to 4; `count` is the initial attribute. Setting `element.value = 0` is a silent reset. The event detail is `{count}`. Listen to that count rather than parsing the Canvas or waiting for the shuttle to return.

`bamboo-weave-change` bubbles and crosses the shadow root. Start listening in the browser after the element is defined. Canvas and private shadow selectors are not public integration hooks. Use [the public API](../docs/API.md), [accessibility](../ACCESSIBILITY.md), and [browser verification](../docs/VERIFICATION.md) to check your host integration.
