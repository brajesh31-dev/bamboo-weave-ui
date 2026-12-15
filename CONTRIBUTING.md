# Contributing to Bamboo Weave UI

Bamboo Weave is eight browser controls built around an invented workshop. Good changes make one task easier or more reliable without turning it into a different instrument. The native value remains the contract; the reeds, carrier and wedge visualize it. Read the [API](docs/API.md), [design and motion](docs/DESIGN_SYSTEM.md), and [materials and source references](docs/MATERIALS.md) before changing the interaction.

## Reproduce on the intended entry point

Start in the [live workshop](https://brajesh31-dev.github.io/bamboo-weave-ui/), then try the individual demo. If its standalone route works but the gallery fails, inspect the umbrella import, markup and CSS before editing the component. If the bug occurs only after package installation, name the exact package and version and whether it was the umbrella, an umbrella subpath, or a separate install.

Report a real input sequence. For Frame Lock, include whether focus reached the pressed-state button, whether the public event reported the new state, and whether the final wedge matched that state. For Shuttle Pass, report how many lanes appeared before and after one pass. A single still frame cannot distinguish a staged motion bug from a state bug.

## Develop and test

Use Node 22 or newer; the hosted checks currently use Node 24. From the checkout:

~~~sh
npm ci --ignore-scripts
npm test
npm run test:packages
npm run build
CHROME_PATH=/path/to/chromium npm run test:browser
~~~

Set the actual Chrome/Chromium location or omit it if an available browser is found. The tests operate the generated Pages paths. See [INSTALL.md](INSTALL.md) for a local HTTP preview and [docs/VERIFICATION.md](docs/VERIFICATION.md) for what each result establishes. Never include registry credentials, generated release archives or `node_modules` in a PR.

## Preserve the contracts

- Retain the existing custom-element names and standalone exports. A standalone install should register one tag in a clean document. Keep the umbrella's behavior compatible.
- Keep value and event semantics independent from frame timing. A user-triggered effective change emits a fresh snapshot. Programmatic writes are silent and settle immediately.
- Verify keyboard and touch plus reduced motion. In Frame Lock, `open` is a compatibility property whose true value means locked; don't silently reverse its meaning. In Strand Bundle, preserve the documented 1/2/4 bitmask.
- For an approved visual change, test before, lead, contact and settled states where the effect has those stages. Retain the original artwork and reference attributions unless there is an explicit rights-reviewed replacement. Do not embed museum imagery or claim to reproduce a historical craft.

## Send a focused PR

One changed file per meaningful commit, without waiting between commits. Describe what changed, why, and the exact checks performed. Include relevant state/event evidence with a visual example. Check the contact path in [SECURITY.md](SECURITY.md) for vulnerabilities and [SUPPORT.md](SUPPORT.md) for ordinary issues. Read the [Code of Conduct](CODE_OF_CONDUCT.md) before posting.

The maintainer handles [release verification](RELEASE.md) separately. A merged documentation change does not replace v1.0.0 artifacts or authorize a new release.
