# Security boundaries and response

Bamboo Weave renders local control state and generated Canvas artwork. It has no credentials, private data store, account model, event upload, or remote processing endpoint. Users interact with real native inputs, and the embedding application can listen to public events; a host should not infer authorization from an element's reported value.

| Boundary | What to verify |
| --- | --- |
| Native input and declared value | The known value bounds, finite input handling, silent programmatic writes, and accurate output do not depend on Canvas frames. |
| Runtime and embedding | The independent module registers only its own tag; embedded consumers validate submitted data and own their storage and network choices. |
| Source to Pages | The exact verified commit supplies the artifact. Distinguish the live build from an immutable release and restrict write permissions to deployment jobs. |
| Source to npm-format archive and registry | Confirm the version, expected source files and registry integrity. Do not use a stale CDN URL as package-install evidence. |
| Development dependencies | Review the lockfile, run npm audits and treat tool dependencies separately from browser runtime dependencies. |

Handle security reports in GitHub's private advisory workflow. For an integrity mismatch, compare the public digest and manifest before unpacking a suspect file. For a credential issue, avoid recording the affected value in diagnostics and coordinate rotation with the rightful owner. Verify a corrective patch on the relevant entry point and review both workflow results and native findings. An old tag remains a record of the old artifact; do not silently rewrite it. See [SECURITY.md](../SECURITY.md) and [release checks](../RELEASE.md).
