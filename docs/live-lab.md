# Live Design Lab

[Explore the reference site](https://tubatek-design-system.pages.dev/) on Cloudflare Pages. No sign-in is required. The Lab uses synthetic examples and hash navigation. Try [Forms](https://tubatek-design-system.pages.dev/#forms), [Data grid](https://tubatek-design-system.pages.dev/#grid) and [Accessibility](https://tubatek-design-system.pages.dev/#access).

English is the default even with a Vietnamese browser locale. A saved language selection takes precedence. The access examples intentionally show other languages and writing directions. Customer names retain their original spelling. The screenshots linked from sprint notes were refreshed from the English Lab and illustrate the current interface. Earlier captures remain in Git history.

## Local verification

```sh
npm ci --ignore-scripts
npx playwright install chromium
npm run build
node scripts/lab-preview.mjs
```

The check launches a local preview on port 4196, compares responses with the public file set, and opens all 24 routes. Add `--capture` to refresh the 17 documentation images using real controls. Review the diff before committing.

## Pages deployment

The verification workflow stores a separate `design-lab` artifact after a successful main build. Publish only `dist/lab`. The parent directory also contains package archives and test fixtures. The Pages project uses Direct Upload. CI verification does not require Cloudflare credentials.

### Approve a deployment

After a successful push build on main, [Deploy Design Lab](https://github.com/tubatek/design-system/actions/workflows/design-lab.yml) checks the commit and artifact. Open the latest run, select **Review deployments**, check **design-lab**, then **Approve and deploy**. Reject or leave a run pending to skip publishing. Pull requests, failed builds and manual package release dispatches cannot deploy the Lab.

The environment allows only main, requires the founder reviewer and disables administrator bypass. Keep the environment in place. Configure the account ID as `CLOUDFLARE_ACCOUNT_ID` and the scoped Pages Edit token as the environment secret `CLOUDFLARE_API_TOKEN`. Rotate it before expiry. Only the upload step receives this secret.

A newer candidate can cancel an older deployment job. The job checks main again before upload and uses the tested artifact from its triggering run. The artifact expires after seven days. Rerun the main build if it expires. The live check compares bytes and exercises English routes. A failed live check requires investigation and does not automatically revert the site.

### Manual recovery

From a verified main checkout with the matching build and an authorized Wrangler session, run the following commands.

```sh
npx wrangler@4.177.0 pages deploy dist/lab --project-name=tubatek-design-system --branch=main
node scripts/lab-preview.mjs --live
```

Use `--live --capture` for verified online screenshots. For rollback, restore the last known good deployment in Pages and repeat the live check against its corresponding artifact. Lab deployment is independent of package publication.
