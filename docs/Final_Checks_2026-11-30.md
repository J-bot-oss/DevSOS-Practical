# Final source and backup checks

Executed **30 November 2026** on the local working copy, based on documentation checkpoint `160fa63` with the existing four HTML/JavaScript changes. Those runtime changes remain excluded from the final documentation commit. No test result identifies the stakeholder's or learners' actual session version.

| Executed check | Actual result |
| --- | --- |
| SHA-256 comparison of original v6 and owner-supplied retrieved local copy | PASS: hashes and file sizes match each other and the original v6 receipt. Exact hashes, file sizes, filesystem timestamps, comparison timestamps and paths are private. |
| Both ZIP CRC checks and v6 member hashes against original receipt | PASS. This confirms retrieved v6 integrity, not latest-pack completeness or direct cloud provenance. |
| `node --check website/guides.js` | PASS, exit 0. |
| `node --check website/tests/check.cjs` | PASS, exit 0. |
| `git diff --check` before documentation edits | PASS, exit 0. Final staged whitespace/privacy review is separate. |
| Persistent suite via existing evidence-only harness, Chrome | 44 PASS, exit 0; Chrome 158.0.8127.37. |
| Same persistent suite/harness, Edge | 44 PASS, exit 0; Edge 158.0.4370.45. |
| Additional responsive/root-text matrix | 36 PASS, zero FAIL: three pages, 375/768/1366 CSS px, 100%/200% root text in both browsers; 900px height/device scale 1. |

The evidence-only harness copies the unchanged persistent suite and inserts additional layout checks in memory; its commands, logs, source hashes, browser metadata and genuine website captures are private. Tests use isolated profiles and loopback servers outside the sandbox that blocked earlier runs. Edge retained its temporary test profile at cleanup; no normal user profile used. No new product failure found within executed coverage. A screenshot capture is not a complete visual audit.

Google Drive upload/retrieval provenance is owner-reported; the assistant independently checked the two supplied local files without accessing Drive. No private storage path, cloud link or raw evidence is published here. No new off-device disaster restore or recipient access is claimed. v6 is an earlier snapshot and does not contain subsequent documentation; refreshing the latest pack remains necessary.

Q04 repair/platform limits, Q06 native zoom/full visual coverage and Q08 provenance limits remain. Root-text injection is not native toolbar zoom. No external-link/network/storage re-audit, physical-device, screen-reader or real installation/recovery trial was performed. Original failed tests and separate passing retests remain preserved. Cost declaration, Q10 and Q11 qualifications are unchanged; backup/test success does not mean submitted or closed.
