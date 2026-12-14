# Calendar Cutover
Turn one local wall time into a shift handoff another location can act on. The app stops a handoff for a nonexistent time and makes the sender choose which occurrence they mean when a time repeats.

## Try it
Open index.html in a current browser. No dependencies, network request, account, storage, or build command. On a hosted copy, use HTTPS for one-click Clipboard support; the select-and-copy fallback is available offline.

1. **Try repeated time:** November 1, 2026 at 01:30 in Toronto is both 05:30 UTC and 06:30 UTC. Choose an occurrence; the handoff displays its UTC instant and both local dates, times and offsets.
2. **Try missing time:** March 8, 2026 at 02:30 in Toronto does not occur. No handoff is available.
3. Change an input after resolving: the old handoff is cleared until the new inputs are checked.

## Checks
Run `node test.cjs` with a modern Node runtime and IANA time-zone data. Cases include 30-minute transitions, a skipped day, invalid dates and cross-date handoffs.

The engine samples nearby UTC offsets using Intl and then checks every candidate by formatting it back as the original wall time. It does not silently normalize inputs. This is a bounded prototype for single minute-precision dates in 2000–2099, not an exhaustive validation of historical or future timezone law. Browsers use their current timezone data; verify legal changes or unsupported zones with your organization before relying on the result. No recurring, all-day or seconds-precision semantics; no calendar or messaging integration.

## Build and attribution
New JavaScript, CSS, HTML and project copy written after the Syntax Hacks 2026 official opening. OpenAI ChatGPT assisted with design, implementation, test fixtures and documentation. Uses standard Intl and platform browser APIs, system fonts, no third-party packages or templates.
