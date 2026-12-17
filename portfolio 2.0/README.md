# Tahmid Tanvir Rizvi — Editorial Hero Portfolio

Monochromatic editorial hero section built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, and Lucide icons.

## Structure

```text
src/
├── assets/
│   ├── hero-portrait.png      # Main central portrait cutout
│   └── card-portrait.jpg      # Bottom-left dark portrait card
├── components/
│   ├── TopBar.tsx             # Floating nav pill + live clock & Contact CTA
│   ├── HeroLeftColumn.tsx     # Display headline, intro bio, and dual stat cards
│   ├── HeroCenterPortrait.tsx # Central portrait, monogram bar, and discipline row
│   ├── HeroRightColumn.tsx    # Status pill, availability, and craft preview card
│   ├── BottomFooterStrip.tsx  # Full-width black footer strip
│   └── EditorialDrawer.tsx    # Interactive contact & expertise overlay
├── data/
│   └── portfolio.ts           # Portfolio details, skills, expertise, and links
├── App.tsx
├── index.css
└── main.tsx
```

## Run Locally

```bash
pnpm run dev
```

Then open `http://localhost:5173/` in your browser.
