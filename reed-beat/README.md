# Reed Beat

Compare compaction in a drawn reed bed. Its contact and aftermath are distinct visual beats.

[Open the standalone live demo](https://brajesh31-dev.github.io/bamboo-weave-ui/reed-beat/) · [Workshop](https://brajesh31-dev.github.io/bamboo-weave-ui/) · [Stable v1.0.0 downloads](https://github.com/brajesh31-dev/bamboo-weave-ui/releases/tag/v1.0.0)

## Try the real control

The **Reed compaction** slider begins at 34%. Move it with arrows and then use End. The moving reed makes contact first, followed by a visibly denser settle. The percentage changes with the accepted slider value, without waiting for those extra frames.

## Install just this instrument

After configuring only this scope for GitHub Packages and authenticating as described in [installation](../INSTALL.md):

~~~sh
npm install @brajesh31-dev/bamboo-weave-ui-reed-beat@1.0.0
~~~

Import that package in the browser, or serve a verified copy of the individual source module with your page. A same-folder HTML file can use:

~~~html
<script type="module" src="./reed-beat.js"></script>
<bamboo-weave-reed-beat></bamboo-weave-reed-beat>
~~~

The standalone entry registers only this tag; it does not require the umbrella. Serving the module over HTTP avoids local-file import restrictions. [Installation](../INSTALL.md) covers checksummed archives and registry credentials.

## State and integration

Read and write a whole percentage in `element.value`, bounded to 0–100. The `value` attribute is for initialization. User edits emit `{value}`; setters are silent. This is the chosen visual compaction, not a measured pressure or an instruction for a real loom.

`bamboo-weave-change` bubbles and crosses the shadow root. Start listening in the browser after the element is defined. Canvas and private shadow selectors are not public integration hooks. Use [the public API](../docs/API.md), [accessibility](../ACCESSIBILITY.md), and [browser verification](../docs/VERIFICATION.md) to check your host integration.
