# Astrid Ekaningsih — Portfolio

[Visit the portfolio](https://asstridzv.site/)

Astrid’s portfolio tells the story of her pharmacy packaging project, Google Student Ambassador activities and education. The photo journal links to [@asstridzv](https://www.instagram.com/asstridzv/). All images and fonts are served locally. No account, database, or environment variables are required.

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
| Draggable flowers throughout the portfolio | [FlowerStickers.tsx](src/components/landing/FlowerStickers.tsx) |
| Cherry trees and roots, cursor-driven breeze and falling petals | [SakuraTrees.tsx](src/components/landing/SakuraTrees.tsx), [FlowerEffects.tsx](src/components/landing/FlowerEffects.tsx) and [flowers.css](src/flowers.css) |
| Floral corners on video and journal cards | [sakura-corner.svg](src/assets/astrid/sakura-corner.svg) |
| Pressed flowers, award ribbon and contact bouquet | [SectionFlowers.tsx](src/components/landing/SectionFlowers.tsx) |
| Flower trail, click effects and the pause button | [FlowerEffects.tsx](src/components/landing/FlowerEffects.tsx) and [flowers.css](src/flowers.css) |
| Projects and milestones | [WorkSection.tsx](src/components/landing/WorkSection.tsx) |
| Videos and TikTok LIVE | [VideosSection.tsx](src/components/landing/VideosSection.tsx) and local WebP covers in `src/assets/astrid/` |
| Awards, experience and participation certificates | [AchievementsSection.tsx](src/components/landing/AchievementsSection.tsx), with links to the original LinkedIn posts |
| Education timeline | [EducationSection.tsx](src/components/landing/EducationSection.tsx) |
| Photo journal | [JournalSection.tsx](src/components/landing/JournalSection.tsx) and `src/assets/astrid/` |
| Instagram, LinkedIn, TikTok and Discord invite | [portfolio.ts](src/components/landing/portfolio.ts) |
| Footer text | [FooterSection.tsx](src/components/landing/FooterSection.tsx) |
| Browser title and sharing metadata | [__root.tsx](src/routes/__root.tsx) and `public/social-preview.webp` |
