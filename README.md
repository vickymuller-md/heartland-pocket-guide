# Rural HF Pocket Guide

**Release candidate v0.3.0-rc.1, pending clinical review.** This offline educational implementation-support resource adds a site rehearsal, referral exercises and monitoring cost checks for the proposed HEARTLAND implementation toolkit v3.5.0-rc.1. The archive links below identify earlier work. See [candidate notes](RELEASE_NOTES_v0.3.0-rc.1.md).

**Published site:** https://guide.heartlandprotocol.org
**Author:** Vicky Muller Ferreira, MD
**License:** dual — code MIT ([`LICENSE`](LICENSE)); clinical content CC BY-NC 4.0
([`LICENSE-CONTENT.md`](LICENSE-CONTENT.md))
**Published guide archive:** Zenodo [10.5281/zenodo.23076500](https://doi.org/10.5281/zenodo.23076500)
(v0.2.2; all versions: [10.5281/zenodo.19634992](https://doi.org/10.5281/zenodo.19634992))
The v0.2.2 archive identifies source commit `3afd6e5`; later citation-only updates do not replace that immutable source.
**Related DOIs:** HEARTLAND Implementation Toolkit V3.4.1 —
[10.5281/zenodo.23076249](https://doi.org/10.5281/zenodo.23076249)
| Cureus article — [10.7759/cureus.104817](https://doi.org/10.7759/cureus.104817)
| OSF [10.17605/OSF.IO/YUSGH](https://doi.org/10.17605/OSF.IO/YUSGH)

## What this is

A static PWA for professionals studying rural heart failure workflows. The guide needs no account. Once installed and cached, it works offline. Use synthetic scenarios only.

Reference-only: there are no patient-data inputs. For interactive tools (risk calculator,
titration workflows, reports) see the sibling application at <https://heartlandprotocol.org>.

## Contents

Ten reference pages include the current working revisions and preserved V3.4.1 cards. The gallery identifies two revised V3.4.1 cards separately from preserved historical figures; it does not authorize prototype distribution to patients.

1. Home — quick navigation
2. GDMT quick reference — HFrEF quadruple therapy + HFpEF priority ladder
3. Red flags alert card — six triggers with required actions
4. Telephone titration — 5-step checklist + decision algorithm
5. Monitoring costs and codes — CY2026 examples, CY2027 changes, local verification and funding gaps
6. HEARTLAND risk score — 10 variables, tier thresholds, care pathways
7. Implementation tiers — eight operational dimensions, shift coverage and accepted partner roles
8. Pocket card gallery — 10 current links (two versioned PNG cards and eight preserved JPG figures)
9. About — sources, DOIs, citation, license
10. Local readiness — a referral rehearsal, 12 synthetic scenarios and a proposed feasibility assessment

### Exercise materials

Download the [training pack](public/resources/heartland-local-readiness-training.md), [site and pilot guide](public/resources/heartland-site-and-pilot.md) and [printable worksheets](public/resources/heartland-site-worksheets.pdf). Keep the files together so their relative links work. The offline set also includes the [overview](public/resources/heartland-overview.pdf), [protocol draft](public/resources/heartland-protocol.pdf), [resource profiles](public/resources/heartland-resource-profiles.html) and [workload workbook](public/resources/heartland-workload.xlsx). These seven files belong to the v3.5.0-rc.1 review candidate. Use synthetic exercises only. Links to external sources still need connectivity. Completed exercises confer no clinical privileges or study authorization.

## Stack

- Astro 7 (static) + TypeScript strict; Node.js 22.12 or later
- Tailwind CSS v4 (via `@tailwindcss/vite`)
- `@vite-pwa/astro` (workbox service worker)
- Vanilla CSS tokens mirrored from `heartland-app` (warm cream / navy / coral)

Compatibility note: `@vite-pwa/astro` 1.2.0 still declares an Astro peer range ending at 5.
The package override selects the patched Astro 7.3.5 for this project; this is not a claim
of upstream support. A clean install, static build, generated-worker contract and isolated
Chromium offline navigation were checked for this combination. Re-run these checks when
either integration changes; do not remove offline behavior to make an upgrade pass.

## Local development

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs dist/
npm run preview  # serves dist/ on localhost:4321
```

## Environment variables

| Name | Purpose |
|-|-|
| `PUBLIC_GA_MEASUREMENT_ID` | Google Analytics 4 measurement ID (optional). When unset, GA is not loaded. |

## Content provenance

The following app sources supply the clinical and operational content:

- `heartland-app/lib/gdmt/constants.ts`
- `heartland-app/lib/remote-monitoring/constants.ts`
- `heartland-app/lib/risk-score/constants.ts`
- `heartland-app/reference/clinical_content.md`
- `heartland-app/lib/implementation/constants.ts`
- `heartland-app/public/resources/` for the seven reviewed files used by the offline exercises
- Versioned figures under `Protocol Figures/` (retain historical originals)

These are copied, not imported, to keep the two builds decoupled. If the upstream protocol
is updated, re-sync the affected `src/data/` files and explicitly map versioned figures under `public/figures/`.

## Deployment

Target host: Vercel, domain `guide.heartlandprotocol.org`. No server-side code — the full
site renders to static HTML + assets. The service worker precaches local reference pages and resources.

## How to cite

The citation below and the preserved `.zenodo.json` metadata identify the v0.2.2 source archive. Do not reuse its DOI or publication date for the candidate. See [RELEASE_NOTES_v0.2.2.md](RELEASE_NOTES_v0.2.2.md) for the operational clarifications. Historical versions remain preserved in Zenodo.

> Muller Ferreira V. Rural HF Pocket Guide (Version 0.2.2) [software]. Zenodo; 2026.
> doi:10.5281/zenodo.23076500. Available at https://guide.heartlandprotocol.org.

## Software preservation

Software Heritage snapshot (archived 2026-08-25): [`swh:1:snp:6f3d4e96dcde1ebeffa2b7e05865facf6c87a6e5`](https://archive.softwareheritage.org/swh:1:snp:6f3d4e96dcde1ebeffa2b7e05865facf6c87a6e5/)

This persistent SWHID identifies the repository snapshot captured on that date; archival does not imply endorsement or validation.

## Disclaimer

This tool is designed for healthcare professionals as an educational implementation-support resource.
It does not provide medical diagnoses, treatment recommendations for individual patients, or
replace clinical judgment. Not intended for direct patient care. For professional use only.

The HEARTLAND Risk Stratification Framework is a proposed tool under development. It has not
been validated against clinical outcomes data. Formal validation through registry data is a
defined research objective.
