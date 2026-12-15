# Bamboo Weave project checklist

Bamboo Weave is a static, browser-only library with eight top-level instruments. Use the full master and expanded checklist as **Keep / Improve / Add / Not applicable**, using one meaningful project file to cover related rows rather than making duplicates.

| Area | Decision and actual evidence |
| --- | --- |
| Identity, license, ownership | Keep the MIT grant and original artwork and reference links. Expand [README](../README.md) and add [authors](../AUTHORS.md), [citation](../CITATION.cff), [credits](../CREDITS.md), [contributors](../CONTRIBUTORS.md), [maintainers](../MAINTAINERS.md), and [decisions](../GOVERNANCE.md). Do not infer additional rights or wish a contributor into the history. |
| Community and review | Install a project-specific [conduct policy](../CODE_OF_CONDUCT.md), [support](../SUPPORT.md), [contribution guide](../CONTRIBUTING.md), [review ownership](../.github/CODEOWNERS), [PR checklist](../.github/PULL_REQUEST_TEMPLATE.md), and [issue forms](../.github/ISSUE_TEMPLATE/). Keep dependency reporting; there is no separate sponsorship, discussion-bot, or automatically enforced label program. |
| Docs and illustrated studio | Expand [quickstart](../QUICKSTART.md), [install](../INSTALL.md), [compatibility](../COMPATIBILITY.md), [architecture](README.md), [state contract](API.md), [motion and design](DESIGN_SYSTEM.md), [accessibility](../ACCESSIBILITY.md), [performance](PERFORMANCE.md), [limitations](../DISCLAIMER.md), and [roadmap](../ROADMAP.md). Use actual original art and unchanged materials citations, with no historical reconstruction claim. |
| Install, examples and build | Keep eight independent folders and the umbrella. Add the [tested form example](../examples/README.md), [custom element manifest](../custom-elements.json), [link audit](../scripts/check-docs.mjs), and an explicit [Pages build list](../tools/build.mjs). Add consistent runtime/editing config without alternate package managers, component frameworks, or container builds. |
| SEO and discoverability | Keep the original hero and contact-study. Add an original weave mark, canonical gallery metadata, the gallery and example URLs in [sitemap.xml](../sitemap.xml), and update both docs index spellings. No social post, analytics, app manifest or service worker required. |
| Quality and evidence | Retain existing [source tests](../tests/contracts.test.mjs), desktop/phone/Canvas [browser checks](../tools/browser-test.mjs), and [offline installs](../tools/verify-packages.mjs). Add integration and docs checks. [Verification](VERIFICATION.md) describes what coverage is observed and what is not. |
| Security and privacy | Review [privacy](../PRIVACY.md), [security](../SECURITY.md), and [trust boundaries](SECURITY-BOUNDARIES.md). Verify dependency audit, CodeQL, secret history and malware; review native alerts independently. No claims of an external compliance or full accessibility audit. |
| Deployment and stable distribution | [Deployment](DEPLOYMENT.md), [release](../RELEASE.md) and [changelog](../CHANGELOG.md) separate exact main Pages from release and registry versions. Reuse the approved v1.0.0; no new tag is implied by a maintenance pass. This library has no server, database, device control, ML, or manufacturing dependency. |

## Closure checklist

1. Check the local docs links and all three kinds of evidence separately: programming state, visual response, and installed/package behavior.
2. Run browser checks across all eight isolated routes, both motion settings, and the form example. Confirm that the standalone example doesn't register unrelated controls and that its native choice has the same accepted state without motion.
3. Confirm exact CI, Pages, CodeQL, history secret scan and tracked-source malware scan. Check native alerts plus issue/PR queues and authorized branch state.
4. Compare the live SHA marker and representative deployed bytes independently. Confirm the preserved release tag and archived checksums and look up the authenticated version evidence rather than creating a duplicate publish.
5. Record if a conditional item remains blocked or was not tested. Mark the repo complete only after applicable checks succeed. Do not claim physical-device, universal accessibility, or unsupported publication channels.
