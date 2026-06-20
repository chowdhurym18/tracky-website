# Tracky — Website

The marketing and legal website for **Tracky**, a calm habit-building companion for
iPhone. Built with Next.js 15 (App Router), TypeScript, Tailwind CSS v4, Framer
Motion, and Lucide icons.

> Tracky's philosophy: every promise you keep is a vote for who you're becoming.
> Tracky grows from kept commitments — never from raw metrics — evolving alongside
> you from a single **Seed** to a flourishing **Grove**.

## Pages

- `/` — Home (Hero, Features, How It Works, Growth Journey, Why Tracky, FAQ, CTA)
- `/support` — Support, contact, and FAQ
- `/privacy` — Privacy Policy
- `/terms` — Terms of Service

## Run locally

Requires **Node.js 18.18+** (Node 20 LTS recommended).

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Other scripts:

```bash
npm run build   # production build (type-check + lint)
npm run start   # serve the production build
npm run lint    # ESLint
```

## Deploy to Vercel

1. Push this repository to GitHub/GitLab/Bitbucket.
2. Go to [vercel.com/new](https://vercel.com/new) and **Import** the repo.
3. Framework preset is auto-detected as **Next.js** — no configuration needed.
4. Click **Deploy**. Add your custom domain under **Settings → Domains**.

Or from the CLI:

```bash
npx vercel        # preview deploy
npx vercel --prod # production deploy
```

## Configuration

All launch-time constants live in [`src/lib/config.ts`](src/lib/config.ts):

- `SITE.url` — the canonical site URL (update when your domain is final).
- `SITE.supportEmail` — support contact (`trackysupport@gmail.com`).
- `SITE.appStoreUrl` — the App Store link.
- `SITE.appStoreLive` — `false` shows a "Coming soon" badge; `true` activates the link.

### Updating the App Store button after launch

Once the app is approved on the App Store:

1. Open [`src/lib/config.ts`](src/lib/config.ts).
2. Set `appStoreUrl` to your real listing URL, e.g.
   `https://apps.apple.com/app/idXXXXXXXXX`.
3. Set `appStoreLive: true`.

Every "Download on the App Store" button across the site updates automatically.
