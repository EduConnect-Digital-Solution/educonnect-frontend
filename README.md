# EduConnect public website

React 19 + Vite 8 application with React Router and Tailwind CSS 4. The homepage follows the EduConnect Frontend Lab design, using the existing Inter typography.

## Run locally

Use Node.js 22.12 or newer, then:

```sh
npm ci
npm run dev
```

```sh
npm run lint
npm test
npm run test:routes
npm run build
npm run preview
```

`npm run build` writes the deployable application to `dist/`. Vercel's SPA rewrite is declared in `vercel.json` and the Netlify equivalent lives in `netlify.toml`. Do not add `public/_redirects`: Cloudflare Workers static assets validate redirect rules server-side on deploy, so the SPA fallback is handled by `wrangler.jsonc` instead.

## Routes and implementation

| Route | Purpose |
| --- | --- |
| `/` | Public homepage, feature tabs, FAQs, and Web3Forms enquiry |
| `/pricing` | Plans, feature comparison, mobile plan selector, and pricing FAQs |
| `/contact` | Existing contact enquiry and meeting calendar |
| `/legal-documents` | Privacy Policy by default |
| `/legal-documents/privacy-policy` | Privacy Policy |
| `/legal-documents/terms-of-service` | Terms of Service |
| `/legal-documents/information-security` | Information Security Policy |

Public components live in `src/components/marketing`, content in `src/content/marketing`, and styles in `src/styles`. `src/index.css` contains Tailwind setup and the shared brand color.

## Branding and retained content

All active blue logo references, including the favicon, use the same primary asset: `public/brand/educonnect-logo.png`. Replace that file to update the primary logo consistently. The white/gold variant in `src/assets/branding/educonnect-logo-white.png` is used on the dark glass header capsule and the footer.

Legal and pricing source documents live in `src/Mds`. The cookie policy and pricing Markdown are retained as source material even where a current route does not consume them. Do not remove or silently rewrite legal content.

## Existing external services

- Homepage and contact enquiries share the existing Web3Forms submission endpoint and payload.
- Public Log in and Get Started links retain the school application's login and registration URLs.
- The existing NeetoCal meeting embed loads only on the contact page.
- Footer social links retain their existing destinations and open in a new tab.

## Deployment configuration

Set `VITE_SITE_URL` to the public canonical origin (defaults to `https://educonnect.com.ng`). Indexing requires both `VITE_ALLOW_INDEXING=true` and a production deployment. Vercel supplies `VERCEL_ENV`; other hosts must explicitly set `VITE_DEPLOY_ENV=production`. Defaults and previews stay `noindex`. Unknown routes stay `noindex` even on production. Canonical and social metadata use the retained primary logo and update across public routes. Static HTML contains homepage metadata; this Vite SPA does not provide server-rendered metadata for every route.

Keep the review branch behind Vercel Deployment Protection. Repository code cannot enable project protection; verify it in Vercel before deploying. Production domain and environment changes require separate approval.

### Cloudflare Workers

The site is also a static-assets Cloudflare Worker. `wrangler.jsonc` points Wrangler at `dist/` and serves `index.html` for client-side routes (`/pricing`, `/contact`, `/legal-documents/...`). Keep `_redirects` out of `public/` for Workers deploys; `netlify.toml` holds the equivalent Netlify SPA rewrite.

```bash
npm ci
npx wrangler login   # once per machine, or set CLOUDFLARE_API_TOKEN / CLOUDFLARE_ACCOUNT_ID
npm run deploy       # builds and deploys to Cloudflare
npm run cf:preview   # runs the built site locally with Wrangler
```

For a Cloudflare deployment to be indexable, set `VITE_DEPLOY_ENV=production` and `VITE_ALLOW_INDEXING=true` alongside `VITE_SITE_URL`. Without `VITE_DEPLOY_ENV=production` the site stays `noindex` even on the custom domain. Attach the custom domain from the Worker's settings in the Cloudflare dashboard.

## Header and page chrome

The shared public header is a fixed floating capsule. On the homepage it starts as a dark glass capsule over the hero and turns into a solid white capsule once the hero scrolls away; every other public page starts solid. The homepage uses a split hero with floating product cards, a trust strip, a five-tab feature showcase (Fees & payments first), a 2–4 week setup timeline, six FAQs and a pricing/contact CTA band. Pricing, Contact, Legal and Not Found pages share the same capsule header, footer, buttons and page-hero styling, with a mobile document switcher and collapsible "On this page" list on legal pages.

## Maintenance

The former landing-page components, unused UI scaffolding, broken auth/API helpers, and unreferenced old assets have been removed. Use the current public layout rather than restoring a second Header/Footer implementation. Keep responsive and reduced-motion rules when editing styles.

See `docs/homepage-lab-migration.md` for the migration history and `docs/branch-cleanup.md` for cleanup evidence and verification.
