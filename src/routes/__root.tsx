import { Outlet, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";

import "../styles.css";
import "../portfolio.css";
import "../flowers.css";

const title = "Astrid Ekaningsih — Pharmacy & Google Student Ambassador 2026";
const description = "Explore Astrid Ekaningsih’s pharmacy projects, CORISINDO short story award, 2026 Google Student Ambassador work, brand videos and TikTok livestreams.";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title },
      { name: "description", content: description },
      { name: "author", content: "Astrid Ekaningsih" },
      { name: "theme-color", content: "#fffbf5" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "profile" },
      { property: "og:url", content: "https://asstridzv.site/" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { property: "og:image", content: "https://asstridzv.site/social-preview.webp" },
      { name: "twitter:image", content: "https://asstridzv.site/social-preview.webp" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "google-site-verification", content: "googlea769583200c6706d" },
    ],
    links: [{ rel: "icon", type: "image/svg+xml", href: "/flower.svg" }],
  }),
  shellComponent: RootShell,
  component: Outlet,
  notFoundComponent: () => (
    <div className="flex h-screen w-full flex-col items-center justify-center gap-4 bg-background px-6 text-center">
      <h1 className="text-6xl font-bold text-primary">404</h1>
      <h2 className="text-2xl font-semibold">Page not found</h2>
      <p className="text-muted-foreground">The page you are looking for doesn't exist or has been moved.</p>
      <a href="/" className="mt-4 rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90">
        Back to Home
      </a>
    </div>
  ),
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}
