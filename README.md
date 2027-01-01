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
| Projects and milestones | [WorkSection.tsx](src/components/landing/WorkSection.tsx) |
| Education timeline | [EducationSection.tsx](src/components/landing/EducationSection.tsx) |
| Photo journal | [JournalSection.tsx](src/components/landing/JournalSection.tsx) and `src/assets/astrid/` |
| Instagram posts and social links | [portfolio.ts](src/components/landing/portfolio.ts) |
| Footer text | [FooterSection.tsx](src/components/landing/FooterSection.tsx) |
| Browser title and sharing metadata | [__root.tsx](src/routes/__root.tsx) and `public/social-preview.webp` |
