# JournalConnect — Your Academic Reading Companion

Stay Curious. Stay Updated. Stay Ahead.

## Run locally

The standalone alternative is intentionally dependency-free HTML, CSS and ES modules: no package installation, account, analytics, or backend is needed. The central registry originated from the Lovable TypeScript implementation. Run Node 24 or Python 3 from this directory.

```
python -m http.server 8765
```

Open http://localhost:8765. Do not open index.html directly via file://; ES modules and the service worker require HTTP/HTTPS. In production, serve this repository root over HTTPS from any static host.

## Files

- index.html — accessible shell and app metadata.
- styles.css — responsive desktop, tablet and mobile bookshelf; light/dark themes.
- app.js — UI, collection and custom journal editing, sharing, install prompts, on-device AI availability.
- core.js — pure journal filtering, local-time Monday week logic, reading status, history, recommendations and sorting.
- registry.ts — original typed registry, imported from the existing Lovable workspace.
- registry.js — deployment-ready journal data.
- qr.js — local QR encoder, version 4-L (up to 78 UTF-8 bytes).
- manifest.webmanifest, sw.js and icon files — PWA.

## Adding and updating journals

In the app, Settings > Add new journal or the library Add journal button accepts a name, specialty and official HTTPS homepage/latest/current URLs. Custom journals can be edited and removed. This data stays in local storage. For permanent catalog changes, edit registry.ts and regenerate registry.js using Node:

```
node --input-type=module -e "import {BASE_JOURNALS,CATEGORIES} from './registry.ts'; import fs from 'node:fs'; fs.writeFileSync('registry.js','export const journals='+JSON.stringify(BASE_JOURNALS,null,2)+';\nexport const categories='+JSON.stringify(CATEGORIES)+';');"
```

Update the cache version in sw.js after substantial changes. QR sharing uses the actual HTTPS address on the deployed host, and marks localhost as local-only.

## Privacy and reading history

Opening any journal listing records one unique visited journal for the current local Monday–Sunday week. Mark reviewed separately. Previous weeks are retained. Export a JSON backup in Settings. Clearing storage or using a different device does not retain data. No account/synchronization or backend. Offline usage covers only the app shell, directory and local history; the user needs connectivity to open publisher websites. Publisher terms and paywalls apply.

## Link review

The catalog records verification statuses for latest/current issue destinations. Confirmed means publisher navigation, indexed publisher listing or successful automated request; pending means an automated attempt was blocked or direct listing not established. Do not treat pending as proven working. A homepage fallback is available in each journal's More Options dialog. Verify pending destinations manually and periodically recheck them. The artwork is original, not official cover scans.

## AI

Recommendations and weekly plan use deterministic local rules. On supported browsers the optional built-in LanguageModel API can generate a plan, after explicit action to download a model if needed. Unsupported devices retain the rule-based plan. No article content or medical advice is generated.

## Tests

Run node --test tests.mjs. Desktop UI smoke checks: catalogue rendered, 24 journals, search JAMA -> two matches, favourite toggle, separate visited/reviewed counts, QR dialog. Device-level PWA install/offline and phone/tablet testing remain recommended before broad academic rollout.

## GitHub Pages publication

Publish the main branch from its root in repository Settings > Pages. The manifest and service worker use relative paths to support repository-subpath deployment. No build or dependency installation is needed. The share dialog encodes the current HTTPS page address.

