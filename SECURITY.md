# Security Policy

## Local-First Architecture

**Hogwarts Professor's Folio** is an offline-first desktop and web companion. It creates no user accounts, uses no telemetry or cloud servers, and persists user lessons, roster names, and preferences locally (`localStorage` in web mode and `folio-data.json` / `folio-data.backup.json` beside the app in Windows `.exe` / Vite dev mode).

No user secrets or credentials are included in this repository.

## Reporting a Vulnerability

If you discover a security issue (for example, an Electron IPC bypass, unsafe `.folio-pack.json` / backup parsing bug, or XSS vector when rendering imported lessons):

1. **Do not** open a public GitHub issue with exploit details.
2. Report it privately using GitHub's **Security → Advisories → Report a vulnerability** workflow on this repository.
3. Include clear reproduction steps, affected version/commit, and expected vs. actual behavior.

## Supported Versions

Only the latest release built from `main` is actively maintained.
