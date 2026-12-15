# Quickstart: choose the working strands

Open [Strand Bundle](https://brajesh31-dev.github.io/bamboo-weave-ui/strand-bundle/). Bamboo and green silk are selected by default; their state is bitmask 3. With the keyboard, focus **Dark binding** and press Space. The control changes to 7. Press Space again to return to 3. This is the same state with normal or reduced motion.

## Add a browser control

For a page next to the eight source folders:

~~~html
<script type="module" src="./strand-bundle/strand-bundle.js"></script>
<bamboo-weave-strand-bundle></bamboo-weave-strand-bundle>
<p id="bundle-value">Selected mask: 3</p>
<script type="module">
  const weave = document.querySelector("bamboo-weave-strand-bundle");
  weave.addEventListener("bamboo-weave-change", ({ detail }) => {
    document.querySelector("#bundle-value").textContent =
      "Selected mask: " + detail.layers;
  });
</script>
~~~

Start from an HTTP-served checkout or use the matching package import explained in [installation](INSTALL.md). Do not wait for the Canvas frame to end before reflecting the result. The event describes a change to the native choice, not completion of an external process.

## Move from an example to a form

The elements aren't form-associated. Put an ordinary named field beside the element and write its public value when a user event arrives. Initialize the field once after definition and update it again when your app resets programmatic state. For a real integration, validate selected bits at the application boundary. See the [live example](https://brajesh31-dev.github.io/bamboo-weave-ui/examples/vanilla-js/) and [tested API](docs/API.md).
