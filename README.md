# Cobra BD 🐍

Offline bilingual (EN/বাংলা) field guide to the three cobras of Bangladesh —
spectacled cobra (*Naja naja*), monocled cobra (*Naja kaouthia*) and king
cobra (*Ophiophagus hannah*) — with snakebite first aid that could save a life.
100% static, zero network requests, works from `file://` or GitHub Pages.

Factory run #669 (2026-12-18, 10:00 slot, Asia/Dhaka).

## Problem

Bangladesh is one of the world's most snakebite-affected countries, yet the
first response is still too often a tourniquet, a cut wound, or a trip to a
traditional healer — delays that kill. Cobra BD puts identification, honest
facts and WHO/DGHS first aid in one offline page that works on a cheap phone
with no connection, in English and Bangla.

## Features

1. **Guide** — 6 source-labelled fact cards (3 cobra species, ~89 snake
   species of which 27 venomous, bite/death estimates labelled as estimates,
   monsoon peak, Schedule 1 protection, antivenom-only treatment).
2. **Species** — the 3 cobras with length, hood mark, range and notes;
   search in English, বাংলা or scientific name.
3. **Identify** — pick the hood mark you saw (spectacle / monocle / none)
   plus an optional length estimate; ranked matches with a clear
   "never approach" warning.
4. **First Aid** — 6 do/don't pairs from WHO + Bangladesh DGHS guidance:
   immobilise, remove constricting items, wash gently, hospital fast,
   call 999; never tourniquet, cut, suck, or visit an ojha first.
5. **Myths** — 6 dangerous beliefs debunked (tourniquet, sucking, snake
   stone, dry bites, "cobras chase people", killing cobras).
6. **Sightings** — localStorage log with validation (future/impossible
   dates rejected), JSON export, typed-DELETE erase. Nothing leaves the device.
7. **Quiz** — 8 questions drawn from the guide, best score persisted.
8. **EN/বাংলা toggle** — persisted, with Bengali digits in Bangla mode.

## Stack

Vanilla HTML/CSS/JS, no frameworks, no build step. Pure logic + data in
`js/core.js` (Node-testable), rendering in `js/app.js`.

## Prerequisites

Any modern browser. Node.js only for running the tests.

## Install / run

```bash
git clone https://github.com/fahad3235/cobra-bd.git
cd cobra-bd
# open index.html in a browser, or serve it:
python3 -m http.server 8000
```

## Environment

No environment variables, no API keys, no secrets. No network requests at
runtime; all state is `localStorage` on the user's device.

## Testing

```bash
node tests/run-tests.js   # 25 unit tests (data, search, identify, validation, quiz)
node tests/smoke.mjs      # 28 headless-Chrome checks @1280px + @390px (needs ms-playwright chromium_headless_shell)
```

See `TEST_RESULTS.md` for the recorded run.

## Deployment

Static site — GitHub Pages from `main` root, or any static host.

## Limitations

- Educational only, **not medical advice**. After any snakebite, go to a
  hospital immediately (call 999 in Bangladesh).
- Identification from hood marks is a learning aid, never a medical ID —
  never approach a snake to check.
- Bite/death figures are published estimates with wide uncertainty, shown
  as estimates.
- No hospital/antivenom-stock directory (data changes; a stale list would
  be dangerous), no prices, no phone numbers beyond the national 999.

## Sources

Banglapedia "Cobra"; Rahman et al., *PLOS Neglected Tropical Diseases*
(2010) national snakebite survey; DGHS National Snakebite Strategy &
Learner's Guide for Management of Snakebite; WHO snakebite guidance;
Wildlife (Conservation and Security) Act 2012, Schedule 1; 2023 ecological
distribution review; 2025 species-diversity review via The Daily Star.

## Status

PUBLISHED_AND_VERIFIED (see TEST_RESULTS.md). MIT-style educational use;
facts remain credited to their sources above.
