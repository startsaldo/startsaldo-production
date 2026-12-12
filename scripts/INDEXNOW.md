# StartSaldo IndexNow

The public ownership key is configured in `indexnow-config.json` and served unchanged from `public/<key>.txt`. It is not a secret or a Bing account credential. No Bing OAuth token or database is needed.

## Automatic production checks

The GitHub workflow runs on successful Production deployment statuses (when Vercel reports them), every six hours, or manually from Actions → StartSaldo IndexNow → Run workflow. It always reads the actual `https://www.startsaldo.ch/sitemap.xml` and production HTML, never a preview or unpublished source. GitHub Actions must be enabled on the connected repository, with this workflow on its default branch. Scheduled jobs may be delayed by GitHub; there is no immediate-delivery guarantee.

The last accepted inventory is kept in the GitHub Actions cache. New URLs, changed server-rendered content/title/description and URLs removed from the sitemap are notified. The first run submits all public URLs. If GitHub evicts the cache, the next run safely resubmits the full inventory. A failed key check, incomplete sitemap, inaccessible/noindex page or rejected submission fails the job and leaves the previous inventory intact. No notification runs on visitor requests.

## Publication and verification

1. Deploy the public key file and this workflow via the existing Vercel/GitHub process. Do not modify `vercel.json`.
2. Confirm `https://www.startsaldo.ch/<key>.txt` returns HTTP 200 and exactly the configured key.
3. Run `node scripts/indexnow.mjs --test-url https://www.startsaldo.ch/buchhaltung-bern` or trigger the workflow for the full inventory.
4. Inspect the action log: HTTP 200 means received; HTTP 202 means received with ownership validation pending. Neither response guarantees indexing or a ranking improvement.

Local validation: `node --test scripts/indexnow.test.mjs`. Read-only live audit: `node scripts/indexnow.mjs --dry-run`. Set `INDEXNOW_STATE_PATH` to an external path for manual runs to avoid writing local inventory into the app repository. All network requests are bounded and the job has a 15-minute limit; failures are retried on the next workflow run rather than indefinitely.

Existing SEO metadata, site content, crawler rules, sitemap generation and QR forwarding remain unchanged.