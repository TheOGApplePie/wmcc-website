# Local fundraising prototype

Run `npm ci` if dependencies are missing, then `npm run dev` in the website repository. Use the same browser profile and origin for both pages.

- [Public preview](http://localhost:3000/dev/fundraising) shows published campaigns only.
- [Management](http://localhost:3000/dev/fundraising/admin) lists saved campaigns. Choose Edit, change the amount and watch the preview. Save changes, then open Preview. Drafts remain visible in the editor. Cancel discards the working copy.

The starting $425,000 CAD is fictional. The original poster contains donation instructions and a QR code. Do not send money while testing. No donation or registration integrations are called by the campaign components.

## Local boundaries

Both pages call Next.js `notFound()` outside development. The website uses App Router, Tailwind and Node tests. The separate dashboard uses App Router, DaisyUI and a Supabase-backed authentication proxy on all dashboard pages. To run without Supabase, the editor uses the dashboard's palette and card conventions in the website. No dashboard changes or new write endpoints are required.

The browser stores validated JSON under `wmcc:fundraising:demo:v1`. Open tabs receive storage changes. Different ports, browsers and devices do not share data. This is a single-user demo. Timestamp checks catch stale drafts but simultaneous writes are not transactional. To reset, remove that key from localhost's Local Storage in developer tools and refresh. Add future sample campaigns to the seed array with unique IDs and slugs, then reset local storage. Select a public campaign with `?campaign=masjid-phase-1`.

## Artwork and limits

Keep the supplied `public/masjid_campaign.jpg` with the website. The original 887 × 1774 JPEG is unchanged and is required for the minaret template. It already has a blank thermometer and amount line. The SVG clips a gradient to the rounded inset and masks out the ten printed gold divisions. CSS animates only the fill. Browsers without CSS starting-style support may display the first value immediately. The total uses the printed dollar sign and responsive HTML digits.

Printed dates, headings, property price, donation details and badge positions are fixed. Short gold lines join the badges to proportional thresholds, and a check marks reached amounts. The original 30%, 60% and 100% rods differ slightly from the mathematical positions. Large changes to thresholds can produce long connecting lines. Edited labels cover only the original amount line and approximate its type and cream background. Use three increasing thresholds ending at the goal for this poster. Choose Standard for other counts. Changing a milestone amount resets its label to the CAD amount. Invalid edits retain the last valid preview.

## Verification

Run `npm run lint`, `npx tsc --noEmit --incremental false` and `node --test tests/*.test.cjs`. The browser case is opt-in. With Chrome installed and the development server on localhost port 3000, run the following in a second terminal.

```sh
npm install --prefix /tmp/wmcc-check playwright-core
WMCC_BROWSER_TEST=1 NODE_PATH=/tmp/wmcc-check/node_modules node --test tests/*.test.cjs
```

The test uses an isolated browser context with external requests blocked. Set `WMCC_SCREENSHOTS=1` to capture /tmp/wm-desktop.png and /tmp/wm-mobile.png. Compare the image at 42.5% to the original JPEG. Also check the editor at zero, exactly each threshold and above goal. Confirm the value changes immediately and the fill settles after 1.5 seconds.

## Files

- `src/lib/fundraising/model.ts` defines validation, progress, thresholds and CAD formatting.
- `src/lib/fundraising/local.ts` defines the repository, fixture and local persistence.
- `src/components/fundraising/FundraisingCampaignBanner.tsx` selects the template and defines Standard.
- `src/components/fundraising/MinaretThermometer.tsx` and `MinaretThermometer.module.css` render and animate the poster.
- `src/app/dev/fundraising/page.tsx` and `admin/page.tsx` guard the two routes. `Prototype.tsx` loads the list and public view. `Editor.tsx` manages unsaved edits.
- `tests/fundraising.test.cjs` and `tests/fundraising-browser.test.cjs` cover the model, repository, templates and browser behaviour.
- `docs/fundraising-prototype.md` contains this guide.

## After approval

Replace the browser repository with server-side reads of published campaigns and authenticated dashboard writes. Keep monetary amounts as integer cents or fixed-precision decimals, validate milestones and campaign changes together in a transaction, check the caller's existing permissions, and record revisions. Separate verified totals from sample data. Agree on the authoritative source of donations and obtain layered artwork before supporting editable dates or arbitrary badge positions.
