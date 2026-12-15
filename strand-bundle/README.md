# Strand Bundle

Choose among three working strands and see each selected path attach to its neighbors. This is an independent multi-selection control, not one choice out of a group.

[Open the standalone live demo](https://brajesh31-dev.github.io/bamboo-weave-ui/strand-bundle/) · [Workshop](https://brajesh31-dev.github.io/bamboo-weave-ui/) · [Stable v1.0.0 downloads](https://github.com/brajesh31-dev/bamboo-weave-ui/releases/tag/v1.0.0)

## Try the real control

The initial bitmask is 3: bamboo (1) and green silk (2) are selected. Use Space on **Dark binding** (4) to get 7, then toggle it off to return to 3. Use the [form example](../examples/README.md) to see those values reach a real named host input.

## Install just this instrument

After configuring only this scope for GitHub Packages and authenticating as described in [installation](../INSTALL.md):

~~~sh
npm install @brajesh31-dev/bamboo-weave-ui-strand-bundle@1.0.0
~~~

Import that package in the browser, or serve a verified copy of the individual source module with your page. A same-folder HTML file can use:

~~~html
<script type="module" src="./strand-bundle.js"></script>
<bamboo-weave-strand-bundle></bamboo-weave-strand-bundle>
~~~

The standalone entry registers only this tag; it does not require the umbrella. Serving the module over HTTP avoids local-file import restrictions. [Installation](../INSTALL.md) covers checksummed archives and registry credentials.

## State and integration

The primitive `element.value` and the `layers` initialization attribute use the bitmask, from 0 to 7. A user edit emits `{layers}`. If your app sets the property or resets the underlying form, update your mirrored field too; that assignment does not emit a new user event.

`bamboo-weave-change` bubbles and crosses the shadow root. Start listening in the browser after the element is defined. Canvas and private shadow selectors are not public integration hooks. Use [the public API](../docs/API.md), [accessibility](../ACCESSIBILITY.md), and [browser verification](../docs/VERIFICATION.md) to check your host integration.
