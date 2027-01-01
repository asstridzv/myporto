# Astrid Ekaningsih — Portfolio

[Visit the portfolio](https://asstridzv.site/)

Astrid’s public portfolio includes a carousel, previews for Instagram, LinkedIn, X, and Facebook, and an education timeline. All portfolio content and images ship with the site. No account, database, or environment variables are required.

## Run locally

Use Node.js 22.12 or newer and npm.

```sh
git clone https://github.com/asstridzv/myporto.git
cd myporto
npm ci
npm run dev -- --host 127.0.0.1
```

Open the **Local** URL printed by Vite, normally `http://127.0.0.1:8080/`. Run `npm run build` for the production build.

## Update the portfolio

| Content | Where to edit |
| --- | --- |
| Opening headline and introduction | [HeroSection.tsx](src/components/landing/HeroSection.tsx) |
| Carousel | [SocialCarousel.tsx](src/components/landing/SocialCarousel.tsx) and `src/assets/carousel-*.jpg` |
| Social previews | [PreviewCard.tsx](src/components/landing/PreviewCard.tsx) and `src/assets/social-post.jpg` |
| Education timeline | The `steps` list in [HowItWorksSection.tsx](src/components/landing/HowItWorksSection.tsx) |
| Footer text | [FooterSection.tsx](src/components/landing/FooterSection.tsx) |
| Browser title and sharing metadata | [__root.tsx](src/routes/__root.tsx) and `public/social-preview.webp` |
