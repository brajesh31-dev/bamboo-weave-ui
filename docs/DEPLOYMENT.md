# Deploy the Bamboo Weave gallery

The gallery is static and built for the project-relative [GitHub Pages URL](https://brajesh31-dev.github.io/bamboo-weave-ui/). Browser-ready output is generated from the source directories. It does not require a service endpoint, CDN dependency at runtime, or a hosting database.

## Build and serve

~~~sh
npm ci --ignore-scripts
npm run build
python3 -m http.server 8080 --bind 127.0.0.1 --directory dist
~~~

Open the root and at least one instrument's nested route. Check that links and relative module imports still work after using the deployment prefix. Do not move only the HTML file or commit generated `dist`. An earlier static response in a browser cache is not evidence that the current candidate deployed.

## Verify the published deployment

The Pages workflow builds and tests the eight independent modules, deploys the static output, and checks the live routes and [version marker](https://brajesh31-dev.github.io/bamboo-weave-ui/version.json). Compare the recorded full SHA to main and inspect the actual Pages jobs. An npm package version and the current Pages source SHA are different claims. A page can show new documentation while the tagged v1.0.0 browser ZIP remains unchanged.

If a deploy breaks, identify the source commit and the expected static paths. Use a new corrective commit or safe revert; do not move a release tag to roll back Pages. See [RELEASE.md](../RELEASE.md) for tagged package and archive verification.
