# Lease deadline tracker

Sort a fictional property portfolio by notice deadline. Each record needs a unique id, an expires date (YYYY-MM-DD) and integer noticeDays. Pass the reporting date explicitly for reproducible reports.

The sample shows River Park 18 days overdue, Lake View due today and North Plaza with 29 days left. UTC calendar arithmetic avoids daylight saving shifts. Expiration takes precedence after the end date. This example ignores holidays and contract-specific rules.

## Quick start

Run from the repository root with Node.js 22 or later. No dependencies or API keys required.

```sh
node index.mjs sample.json 2027-02-01
node --test test.mjs
```

Independent portfolio example developed with AI assistance and synthetic data.
