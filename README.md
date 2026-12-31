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

Restart the dev server after changing `.env.local`. Sign in at `/login` to access `/editor` and `/dashboard`.

Keep `.env.local` out of Git. Vite exposes `VITE_` variables to the browser, so never put a service-role key or a server secret in them.

## Update the portfolio

### Show a post in Showcase

1. Open `/editor`, write your post, optionally add an image or video, then click **Save draft**.
2. Find the draft in `/dashboard`. Select the lock icon to make it public. The card should now say **Published**.
3. Reload the home page in a signed-out window. **Showcase** lists the six most recently updated public drafts. To hide a post again, select the globe icon on its dashboard card.

Publishing here changes visibility on the portfolio. It does not send the post to a social network.

### Change the carousel or Live preview

These sections are independent of **Showcase**. In `/admin`, administrators can:

- Choose **Landing Page Carousel → Add Image** to upload a carousel image.
- Under **Landing Page Feature Cards**, choose **Edit Content** for a platform, update the text, and select **Save Changes**.

### Edit the page copy

| Content | Where to edit |
| --- | --- |
| Opening headline and introduction | [HeroSection.tsx](src/components/landing/HeroSection.tsx) |
| Education timeline | The `steps` list in [HowItWorksSection.tsx](src/components/landing/HowItWorksSection.tsx) |
| Footer text | [FooterSection.tsx](src/components/landing/FooterSection.tsx) |
| Browser title, description, and social sharing metadata | [__root.tsx](src/routes/__root.tsx) |
