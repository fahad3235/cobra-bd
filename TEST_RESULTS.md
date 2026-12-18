# Test results — cobra-bd (run #669, 2026-12-18 10:00 slot)

- Unit: `node tests/run-tests.js` → **25/25 passed** (data counts, EN/BN/scientific search, hood-mark identification incl. king-by-length, sighting validation incl. future + impossible dates, quiz scoring, Bengali digits).
- Smoke: `node tests/smoke.mjs` → **28/28 passed** (headless Chrome via raw CDP, file://, 14 checks @1280px + 14 @390px: title, 7 tabs, 6 fact cards, no horizontal overflow, 3 species, search naja=2, identify monocled first, first-aid 999 + tourniquet warning, empty sighting rejected, sighting added + persisted, 32 quiz options, BN toggle shows গোখরা, 0 page errors, 0 http(s) network requests).
- Repairs: none — both suites green first run.
