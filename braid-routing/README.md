# Braid Routing

Switch the visible over-under path among three simplified weave patterns. The workshop metaphor is not a reconstruction of particular museum objects or techniques.

[Open the standalone live demo](https://brajesh31-dev.github.io/bamboo-weave-ui/braid-routing/) · [Workshop](https://brajesh31-dev.github.io/bamboo-weave-ui/) · [Stable v1.0.0 downloads](https://github.com/brajesh31-dev/bamboo-weave-ui/releases/tag/v1.0.0)

## Try the real control

Focus **Interlace pattern**, then use the select's native keyboard controls to choose Plain, Basket, or Twill. Inspect the crossing differences and the selected text. On a narrow device use the same select by touch; the selection remains usable without seeing the drawing.

## Install just this instrument

After configuring only this scope for GitHub Packages and authenticating as described in [installation](../INSTALL.md):

~~~sh
npm install @brajesh31-dev/bamboo-weave-ui-braid-routing@1.0.0
~~~

Import that package in the browser, or serve a verified copy of the individual source module with your page. A same-folder HTML file can use:

~~~html
<script type="module" src="./braid-routing.js"></script>
<bamboo-weave-braid-routing></bamboo-weave-braid-routing>
~~~

The standalone entry registers only this tag; it does not require the umbrella. Serving the module over HTTP avoids local-file import restrictions. [Installation](../INSTALL.md) covers checksummed archives and registry credentials.

## State and integration

The accepted values are `plain`, `basket`, and `twill`; initialization uses the `value` attribute even though the event body is `{material}`. Example: `element.value = 'twill'` changes the selection silently. Read the existing `value` instead of deriving the pattern from pixels.

`bamboo-weave-change` bubbles and crosses the shadow root. Start listening in the browser after the element is defined. Canvas and private shadow selectors are not public integration hooks. Use [the public API](../docs/API.md), [accessibility](../ACCESSIBILITY.md), and [browser verification](../docs/VERIFICATION.md) to check your host integration.
