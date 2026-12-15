# Documentation

- [API and events](API.md)
- [Materials, motion and source references](MATERIALS.md)
- [Accessibility and reduced motion](../ACCESSIBILITY.md)
- [Verification and release](../RELEASE.md)
- [Contributing](../CONTRIBUTING.md)
- [Security and reporting](../SECURITY.md)

Eight top-level component folders each carry their own JavaScript, native demo, README, MIT notice and package. The umbrella re-exports them. The explicit Pages build allowlists browser files and writes a deployment SHA. All artwork is drawn with Canvas and generated in the source; no asset network calls are needed. Short input-triggered animation frames stop at rest and are canceled on disconnection; reduced motion presents the settled frame immediately. Screenshots and attribution live in GitHub docs, separate from exported packages.
## State, material response, and delivery

```mermaid
flowchart LR
    A["Native browser control"] --> B["Commit the accepted value"]
    B --> C["Dispatch a fresh event to the host"]
    B --> D["Update visible state text"]
    B --> E["Render layered material response"]
    E --> F{"Reduced motion enabled?"}
    F -->|Yes| G["Show the settled frame"]
    F -->|No| H["Run a bounded motion sequence and settle"]
```

The drawing is not the public state. For example, Shuttle Pass adds the lane count when the native button action commits, while the Canvas shows the shuttle moving and the lane settling. Frame Lock uses the same pressed state with or without a visible recoil. When the engine cancels a draw during unmount, an external consumer should not treat that as a reversal of an already reported value.

The gallery loads the collection. Each direct demo loads one local registration module. An application that receives one standalone npm-format archive installs only that instrument. An umbrella subpath has the same import isolation but does not reduce the installed archive. Verify the selected package independently of the tag and Pages build; the [release guide](../RELEASE.md) explains how those channels stay pinned.

The browser examples can be explored without a backend or a sign-in. Start with [the native-input verification guide](../ACCESSIBILITY.md) and use [the API](API.md) rather than private Canvas coordinates or CSS selectors when integrating with a framework.
