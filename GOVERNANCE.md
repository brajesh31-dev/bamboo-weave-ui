# Decisions and review

Bamboo Weave is a focused, maintainer-led Web Component library. An improvement proposal should name the affected control, the task it improves, and how someone can observe success. Changes to attribution, exports, or the meaning of existing state require an explicit review rather than a silent rewrite.

| Decision | Evidence to bring |
| --- | --- |
| Documentation or bug fix | Exact route or package, reproduction, and a test or demonstrable correction |
| State or accessibility change | Native semantics, focus and public event evidence in normal and reduced motion |
| Artwork or choreography change | Rights, reason for the change, and observed transition stages and final state |
| Independent package change | Correct tag registration, clear package scope, and an isolated install |
| Hosted publication | Exact commit and checks, unmodified previous tags, and independently verified channel evidence |

Do not remove the current attribution, close issues simply to empty a queue, or overwrite stable assets to repair a later build. Keep internal controls compatible where possible and explain any future migration. Follow [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) and use the private [security reporting](SECURITY.md) path when appropriate.
