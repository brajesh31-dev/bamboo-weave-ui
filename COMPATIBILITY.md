# Compatibility

Bamboo Weave uses browser-native custom elements, Shadow DOM, inline styles, Canvas 2D, and media queries. The library ships no runtime framework. Use a browser-side import and don't execute element definitions at server-render time.

| Surface | Behavior and current evidence |
| --- | --- |
| Chromium desktop | Hosted tests operate the direct routes and gallery, check registrations, keyboard actions and animation stages. |
| Chromium at 390 px | Emulated touch verifies direct routes and staged controls; reduced-motion mode reaches the same accepted value. |
| Keyboard and native forms | The instruments expose native controls. They are not form-associated elements, so include a separate named host field where necessary. |
| Reduced motion | The settled frame is presented without waiting for a decorative motion sequence. Events and state remain independent of animation timing. |
| Other engines, physical devices and assistive technology | Confirm with project-specific smoke tests; current Chromium results are not a full browser or accessibility matrix. |
| Build environment | Node 22 or newer; hosted checks currently use Node 24. |

An individual package is isolated; an umbrella subpath only isolates registration, not archive size. Importing the same tag from several versions is not supported just because the platform can guard duplicate definitions. This is particularly important for forms wired to documented event aliases such as Frame Lock's `open` value.

See [ACCESSIBILITY.md](ACCESSIBILITY.md), [API contracts](docs/API.md), and [browser evidence](docs/VERIFICATION.md).
