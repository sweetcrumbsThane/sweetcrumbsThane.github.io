# SweetCrumbs

Luxury static showcase website for a homemade cake business.

## Requirements
- Node.js 20.3+ (current LTS recommended)
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Astro.

## Production build
```bash
npm run build
npm run preview
```

## Before publishing
1. Edit `src/data/site.ts` with the real WhatsApp number, phone number, Instagram URL, location and story.
2. The current demo photos are remote StockCake images selected for the burgundy-and-gold look. Replace them with your mother’s real cake photographs before publishing; image URLs are listed in `src/data/cakes.ts` and `src/pages/index.astro`.
3. Replace demo testimonials with genuine customer reviews, or remove that section.
4. Update `site` in `astro.config.mjs` to the final domain.
5. Check every contact link and test on a phone.

This is a static showcase. It has no checkout, payment, customer account or database.


## Temporary stock image credits

The temporary images below are from StockCake and are marked free for use / commercial use on their source pages. Please review the current terms and attribution guidance before publishing.

- Gothic chocolate hero: https://stockcake.com/i/gothic-chocolate-decadence_1810147_1264886
- Wedding cake: https://stockcake.com/i/elegant-wedding-cake_614513_222323
- Birthday cake: https://stockcake.com/i/elegant-birthday-cake_1883240_1295165
- Floral cake: https://stockcake.com/i/elegant-floral-cake_1277605_862333
- Chocolate cake: https://stockcake.com/i/decadent-chocolate-indulgence_2327261_1438029
- Golden celebration cake: https://stockcake.com/i/elegant-golden-cake_1327676_821856
- Dessert collection: https://stockcake.com/i/elegant-dessert-collection_1538818_1176910
- Baker decorating cake: https://stockcake.com/i/baker-decorating-cake_1317929_817975

These are temporary illustrative stock visuals, not photographs of SweetCrumbs products or its baker. Replace them with authentic business photos before launch so visitors are not misled.

## Interactive 3D cake showcase

The homepage now includes a procedural Three.js cake model. It rotates slowly by default and can be dragged with a mouse or finger. The model is generated in code, so no external 3D model download is required.

After replacing the project files, run:

```bash
npm install
npm run dev
```

The first install downloads the added `three` and `@types/three` dependencies. The 3D showcase needs WebGL support and is designed to remain responsive on mobile devices.

## Interactive 3D cake showcase

The homepage now includes a procedural Three.js cake model. It rotates slowly by default and can be dragged with a mouse or finger. The model is generated in code, so no external 3D model download is required.

After replacing the project files, run:

```bash
npm install
npm run dev
```

The first install downloads the added `three` and `@types/three` dependencies. The 3D showcase needs WebGL support and is designed to remain responsive on mobile devices.
