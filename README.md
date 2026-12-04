# DiffDesk

An offline, zero-dependency browser tool for comparing two CSV exports by a stable key. Built from scratch during the GenHacks 2026 build window. Registration and submission are tracked separately.

## Try it
Open `index.html` in a browser and click **Load sample**. You should see one added, removed, changed and unchanged record. Paste your own comma-separated text or name a different key column to compare other reports. Use only data you are permitted to handle. The page makes no requests and does not persist data; pasted values and visible results live in the tab until cleared.

Changing column order does not affect comparisons. Schema changes are reported independently of differences in shared columns. Keys are exact and case-sensitive; duplicate keys, missing keys and malformed records prevent misleading totals. The result lists up to 200 changed records (counts cover all records).

## Tests
Run `node verify.cjs` from this directory. No package installation required.

## AI assistance
GitHub Copilot Student in an isolated no-repository chat suggested an acceptance-test matrix and demo sequence, including quoted fields, reordered headers, duplicate IDs and empty-cell transitions. ChatGPT authored the prototype and tests and ran verification. No event demo, release, public deployment or submission is implied.
