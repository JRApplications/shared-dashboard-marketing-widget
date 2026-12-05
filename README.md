# Shared Wix dashboard widgets

This project is deployed as a Cloudflare Pages site. Each widget can have a stable path on the Pages domain, so it can be opened directly or embedded by another project.

## Marketing footer card

The marketing card carousel is available at:

```text
https://<your-pages-domain>/marketingFooterCard
```

Embed it in another page with an iframe:

```html
<iframe
  src="https://<your-pages-domain>/marketingFooterCard"
  title="Wix marketing offers"
  width="100%"
  height="220"
  style="border: 0"
></iframe>
```

Cloudflare's single-page-app fallback serves the app shell for widget paths on direct visits and refreshes. Avoid adding a catch-all `public/_redirects` rule, which conflicts with that fallback. Add further widget paths in `src/App.tsx` and render their components there.

## Local development

```sh
npm install
npm run dev
```

Then visit `http://localhost:5173/marketingFooterCard`.
