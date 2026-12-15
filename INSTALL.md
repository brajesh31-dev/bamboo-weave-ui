# Install Bamboo Weave UI

Use the [live workshop](https://brajesh31-dev.github.io/bamboo-weave-ui/) to try a control first. The gallery follows verified main; the [v1.0.0 release](https://github.com/brajesh31-dev/bamboo-weave-ui/releases/tag/v1.0.0) is the fixed reference for package versions and checksums.

## Source or standalone browser files

Run the source with any local HTTP server, for example:

~~~sh
python3 -m http.server 8080 --bind 127.0.0.1
~~~

Open the gallery or a component directory. Make a browser module import of the relevant file and mount its documented tag. The modules use `HTMLElement`; don't import them in a server renderer. Serving the source over HTTP matters even when the module and HTML are in the same folder.

## GitHub Packages

Set the following registry for the scope in your client configuration. Use an authorized read-only credential and never commit it.

~~~ini
@brajesh31-dev:registry=https://npm.pkg.github.com
~~~

~~~sh
# Only Strand Bundle:
npm install @brajesh31-dev/bamboo-weave-ui-strand-bundle@1.0.0
# The full eight-control collection:
npm install @brajesh31-dev/bamboo-weave-ui@1.0.0
~~~

Import the standalone name at a browser entry point for one tag. If you installed the main collection and only want to register one tag from it, import its `/strand-bundle` subpath. That still downloads the umbrella archive. Don't mix two versions of one tag on the same document; the registration guard is not a compatibility layer.

## Offline downloads and self-hosting

Download the browser ZIP or exact scoped archive and `SHA256SUMS` from the versioned release. Use the checksum line matching your exact archive. In a destination with its other application dependencies already installed:

~~~sh
grep -F 'brajesh31-dev-bamboo-weave-ui-strand-bundle-1.0.0.tgz' SHA256SUMS | sha256sum --check -
npm install --offline --ignore-scripts ./brajesh31-dev-bamboo-weave-ui-strand-bundle-1.0.0.tgz
~~~

If using the web ZIP directly, extract it, preserve module paths, and serve it. No runtime dependencies or package credentials are required for static hosting. See [deployment](docs/DEPLOYMENT.md) for precise build paths. Public npmjs.com is a different registry; the commands here do not imply publication there.
