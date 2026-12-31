# Astrid Ekaningsih — Portfolio

[Visit the portfolio](https://asstridzv.site/)

The site showcases Astrid’s work through examples of how posts look on Instagram, LinkedIn, X, and Facebook. Signed-in users can prepare posts in the editor and manage saved drafts from the dashboard.

## Run locally

Use Node.js 22.12 or newer and npm.

```sh
git clone https://github.com/asstridzv/myporto.git
cd myporto
npm ci
npm run dev -- --host 127.0.0.1
```

Open the **Local** URL printed by Vite, normally `http://127.0.0.1:8080/`. Scroll to **Live preview** to compare the four platform layouts.

You can preview the landing page without a Supabase connection. The carousel uses bundled images and the **Showcase** section stays hidden if no public posts are available. The browser console may report failed data requests in this mode.

## Connect a development backend

For sign-in, saved drafts, and the live gallery, use a development Supabase project with the portfolio’s schema and storage buckets already configured. Create `.env.local` next to `package.json` and add these two values from the same project:

| Variable | Value |
| --- | --- |
| `VITE_SUPABASE_URL` | Project URL |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Publishable key for the browser |

Restart the dev server after changing `.env.local`. Sign in at `/login` to access `/editor` and `/dashboard`. The gallery displays up to six of the most recently updated public drafts.

Keep `.env.local` out of Git. Vite exposes `VITE_` variables to the browser, so never put a service-role key or a server secret in them.
