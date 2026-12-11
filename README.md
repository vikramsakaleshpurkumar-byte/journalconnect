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

The catalog records verification statuses for latest/current issue destinations. Confirmed means publisher navigation, indexed publisher listing or successful automated request; pending means an automated attempt was blocked or direct listing not established. Do not treat pending as proven working. A homepage fallback is available in each journal's More Options dialog. Verify pending destinations manually and periodically recheck them. Journal imagery is linked from public publisher, official social, and institutional sources for visual identification. It may show representative past issues; source links are provided in each journal’s More Options dialog. Third-party artwork and marks remain their owners’ property; no reuse license is claimed. Images are request-loaded without referrer and not mirrored or cached by the app. If a host blocks or withdraws an image, a text-only fallback appears. A network connection may be needed to show journal cover images.

## AI

Recommendations and weekly plan use deterministic local rules. On supported browsers the optional built-in LanguageModel API can generate a plan, after explicit action to download a model if needed. Unsupported devices retain the rule-based plan. No article content or medical advice is generated.

## Tests

Run node --test tests.mjs. Desktop UI smoke checks: catalogue rendered, 24 journals, search JAMA -> two matches, favourite toggle, separate visited/reviewed counts, QR dialog. Device-level PWA install/offline and phone/tablet testing remain recommended before broad academic rollout.

## GitHub Pages publication

Publish the main branch from its root in repository Settings > Pages. The manifest and service worker use relative paths to support repository-subpath deployment. No build or dependency installation is needed. The share dialog encodes the current HTTPS page address.


### Cover image sources

The cover registry links publicly available publisher and institutional artwork and preserves the original image proportions. Representative covers may differ from the current issue, while the journal link still opens latest articles. Image availability depends on the external host.

- nejm: https://library.ucc.edu.gh/find-materials/databases (alternate image: https://store.nejm.org/media/wysiwyg/ucc-nejm-products-print-wide-72.png)
- lancet: https://x.com/TheLancet/status/1710060546454638969 (alternate image: https://ars.els-cdn.com/content/image/X01406736.jpg)
- bmj: https://www.bmj.com/content/385/bmj.q1451 (alternate image: https://images.squarespace-cdn.com/content/v1/58b6c9bcbebafb6097d51307/1714555555845-GQ877GSKS29PPXX4ABW7/EliotWyatt_BMJ_Cover_Ultra_Processed.png)
- jama: https://x.com/JAMA_current
- annals: https://duotrope.com/magazine/annals-of-internal-medicine-6409 (alternate image: https://is1-ssl.mzstatic.com/image/thumb/Purple122/v4/cb/41/45/cb414500-efbb-ce14-39ae-8ad80348eac9/AppIcon-0-0-1x_U007emarketing-0-0-0-10-0-0-sRGB-0-0-0-GLES2_U002c0-512MB-85-220-0-0.png/512x512bb.jpg)
- mayo: https://www.elsevier.com/subject/medicine/mayo-clinic-family-of-journals (alternate image: https://ars.els-cdn.com/content/image/X00256196.jpg)
- nejm-evidence: https://x.com/NEJMEvidence/status/2036439533336846825 (alternate image: https://store.nejm.org/media/wysiwyg/evidence-products-print-wide-v3_2.png)
- pediatrics: https://www.aap.org/Pediatrics-1
- adc: https://adc.bmj.com/content/early/2025/12/23/archdischild-2025-329204 (alternate image: https://cf-images.eu-west-1.prod.boltdns.net/v1/static/2696240571001/ba536459-f1a9-43cd-a56b-7211cdfea69c/78c1595c-f0a9-41df-99cd-ac4858a01bff/1280x720/match/image.jpg)
- acta: https://x.com/ActaPaediatrica
- jama-peds: https://munkschool.utoronto.ca/research/child-poverty-trends-race-and-ethnicity-us-2022-2025 (alternate image: https://cdn.jamanetwork.com/images/logos/Pediatrics.png)
- jpeds: https://www.elsmediakits.com/specialty-audiences/perinatology-pediatrics-and-child-health/journal-pediatrics/ympd/2026 (alternate image: https://ars.els-cdn.com/content/image/X00223476.jpg)
- lancet-child: https://www.thelancet.com/journals/lanchi/home (alternate image: https://pbs.twimg.com/media/GiDFjgpXcAAVM2Z.jpg)
- ped-res: https://www.nature.com/pr/ (alternate image: https://media.springernature.com/w440/springer-static/cover-hires/journal/41390/89/6)
- nature: https://www.nature.com/nature/subscribe (alternate image: https://www.natureasia.com/cover-asset/nature/651/8107)
- science: https://www.science.org/toc/science/394/6829 (alternate image: https://pbs.twimg.com/media/HDOrDODW4AAqy_U.jpg)
- cell: https://x.com/CellCellPress (alternate image: https://ars.els-cdn.com/content/image/X00928674.jpg)
- pnas: https://icb.szbl.ac.cn/ResearchDynamics/list.aspx
- nat-med: https://www.nature.com/nm/ (alternate image: https://media.springernature.com/w464/springer-static/cover-hires/journal/41591/32/3)
- nat-gen: https://www.nature.com/ng/ (alternate image: https://media.springernature.com/w440/springer-static/cover-hires/journal/41588/57/3)
- stm: https://www.science.org/toc/stm/18/879 (alternate image: https://pbs.twimg.com/media/HCBn2TCWcAAxEFY.jpg)
- lancet-gh: https://www.thelancet.com/journals/langlo/home
- ijmr: https://x.com/ICMRDELHI/status/1987920174020956539
- cochrane: https://czechrepublic.cochrane.org/news/cochrane-library-key-resource-evidence-based-medicine