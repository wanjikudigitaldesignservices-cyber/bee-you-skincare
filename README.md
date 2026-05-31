# BEE YOU

A complete mobile-first e-commerce storefront for a honey-based skincare brand. Built with Next.js App Router, Tailwind CSS, Zustand, Lucide React, GitHub Actions, and Vercel deployment config.

## File Structure

```txt
.
├── .github/workflows/deploy.yml
├── deploy.sh
├── next.config.ts
├── package.json
├── vercel.json
└── src
    ├── app
    │   ├── globals.css
    │   ├── layout.tsx
    │   └── page.tsx
    ├── components
    │   ├── bee-bot.tsx
    │   ├── cart-drawer.tsx
    │   ├── mobile-bottom-nav.tsx
    │   ├── product-card.tsx
    │   ├── storefront-client.tsx
    │   └── success-toast.tsx
    ├── data
    │   └── products.ts
    ├── lib
    │   └── cart.ts
    └── store
        └── cart-store.ts
```

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Included Features

- Mobile-first storefront with sticky mobile bottom navigation.
- Swipeable product carousel on mobile and responsive product grid on larger screens.
- Hardcoded BEE YOU catalog with Unsplash skincare imagery.
- Zustand shopping cart with add, remove, quantity controls, and checkout.
- Mock 16% VAT calculations using `0.1600` and displayed to exactly four decimals.
- Checkout form for name, phone, and delivery address with simulated success toast.
- Floating BeeBot chat widget with hardcoded product recommendations.
- `vercel.json`, GitHub Actions deployment workflow, and `deploy.sh` automation.

## Deploy With Script

Prerequisites:

```bash
gh auth login
vercel login
```

Run:

```bash
chmod +x deploy.sh
./deploy.sh bee-you-skincare
```

Optional environment variables:

```bash
GITHUB_REPO="your-org/bee-you-skincare" \
GITHUB_VISIBILITY="private" \
VERCEL_PROJECT="bee-you-skincare" \
VERCEL_SCOPE="your-vercel-team" \
./deploy.sh bee-you-skincare
```

## GitHub Actions Secrets

Set these repository secrets if you want CI deployment from `.github/workflows/deploy.yml`:

```txt
VERCEL_TOKEN
VERCEL_ORG_ID
VERCEL_PROJECT_ID
```

You can get `VERCEL_ORG_ID` and `VERCEL_PROJECT_ID` after linking the project:

```bash
vercel link
cat .vercel/project.json
```
