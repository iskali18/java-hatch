# JavaHatch - Coffee Education Site

A beginner-friendly coffee education website that helps people understand café drinks and order with confidence.

## Features

- **Visual ratio graphics** - See exactly what's in each drink
- **Progressive learning** - Beginner → Explorer → Adventurous levels
- **Card-based browsing** - Easy exploration of drinks
- **Customization guides** - Learn about sweetness, milk options, and more
- **Comparison pages** - Understand key differences between similar drinks
- **No database** - File-based markdown content system

## Tech Stack

- Next.js 15 with App Router
- TypeScript
- Tailwind CSS + Typography plugin
- Markdown content with gray-matter
- remark for markdown processing
- Static site export (ready for Vercel/Netlify)

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 3. Build for Production

```bash
npm run build
```

## Project Structure

```
javahatch/
├── app/                          # Next.js App Router pages
│   ├── layout.tsx               # Root layout with header/footer
│   ├── page.tsx                 # Homepage
│   ├── coffee-journey/          # Main browsing page
│   ├── start-here/              # Onboarding page
│   ├── drinks/[slug]/           # Individual drink pages
│   ├── compare/[slug]/          # Comparison pages
│   ├── make-it-yours/           # Customization guides
│   │   ├── sweetness/
│   │   └── milk/
│   ├── discovery/               # Discovery hub
│   └── about/                   # About page
│
├── components/                   # Reusable React components
│   ├── SiteHeader.tsx
│   ├── SiteFooter.tsx
│   ├── LevelBadge.tsx
│   ├── DrinkCard.tsx
│   ├── QuickFacts.tsx
│   ├── TryNextLinks.tsx
│   └── CalloutBox.tsx
│
├── content/                      # Markdown content
│   ├── drinks/                  # Individual drink files
│   │   ├── latte.md
│   │   ├── cappuccino.md
│   │   ├── mocha.md
│   │   ├── flat-white.md
│   │   └── cold-brew.md
│   ├── compare/                 # Comparison pages
│   │   ├── latte-vs-cappuccino.md
│   │   └── cold-brew-vs-iced-coffee.md
│   ├── make-it-yours/           # Customization guides
│   │   ├── sweetness.md
│   │   └── milk.md
│   └── pages/                   # Other content pages
│       └── start-here.md
│
├── lib/                          # Utilities
│   └── content.ts               # Markdown loading functions
│
├── public/
│   └── images/
│       ├── ratios/              # SVG ratio graphics
│       │   ├── latte-ratio-diagram.svg
│       │   ├── cappuccino-ratio-diagram.svg
│       │   ├── mocha-ratio-diagram.svg
│       │   ├── flat-white-ratio-diagram.svg
│       │   └── cold-brew-ratio-diagram.svg
│       └── drinks/              # Drink photos (add your own)
│
└── tailwind.config.js           # Coffee-themed color palette
```

## Content Structure

### Drink Frontmatter

```yaml
---
title: Latte
slug: latte
level: beginner|explorer|adventurous
strength: mild|medium|strong
texture: creamy|balanced|bold
served: hot|iced|both
hero_image: /images/drinks/latte.jpg
ratio_image: /images/ratios/latte-ratio-diagram.svg
summary_one_liner: Brief description
seo_description: SEO meta description
try_next: [cappuccino, flat-white]
regional_notes: Optional regional info
---
```

### Comparison Frontmatter

```yaml
---
title: Latte vs Cappuccino
slug: latte-vs-cappuccino
seo_description: SEO meta description
left_drink_slug: latte
right_drink_slug: cappuccino
---
```

## Visual Ratio System

The "JavaHatch Line" is a signature design element:
- 2px divider line between drink layers
- Color: `#C6A46A` (Roasted Gold)
- Flat, no gradient or glow

Color palette for ratio graphics:
- **Espresso:** `#4A2E22`
- **Milk:** `#F2E6D8`
- **Foam:** `#FBF7F0`
- **Chocolate:** `#7A4A3A`
- **Water:** `#D6A86E`

## Adding New Content

### Add a New Drink

1. Create markdown file in `content/drinks/[drink-name].md`
2. Include all required frontmatter fields
3. Create ratio SVG in `public/images/ratios/`
4. Add drink photo to `public/images/drinks/` (optional)

The site will automatically:
- Generate the drink page at `/drinks/[slug]`
- Add it to the Coffee Journey page based on level
- Include it in the homepage if it's popular

### Add a Comparison

1. Create markdown in `content/compare/[comparison-name].md`
2. Specify `left_drink_slug` and `right_drink_slug`
3. Page generates automatically at `/compare/[slug]`

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import repository in Vercel
3. Deploy (auto-detected as Next.js)

### Netlify

1. Build command: `npm run build`
2. Publish directory: `out`

### Other Hosts

Build static files:
```bash
npm run build
```

Deploy the `out` folder to any static host.

## Customization

### Change Colors

Edit `tailwind.config.js`:

```js
colors: {
  espresso: '#4A2E22',      // Dark brown
  'roasted-gold': '#C6A46A', // Warm gold
  cream: '#F2E6D8',          // Light beige
  // ... more colors
}
```

### Modify Content

All content is in markdown files in the `content` directory. Edit these files to update text without touching code.

### Add Components

Create new React components in the `components` directory and import them where needed.

## Development Tips

- Run `npm run dev` and visit http://localhost:3000
- Changes to markdown files auto-reload
- Changes to components require page refresh
- Check console for errors

## MVP Includes

✅ 12 pages total:
- Homepage
- Start Here (onboarding)
- Coffee Journey (main browsing)
- 5 drink pages (latte, cappuccino, mocha, flat-white, cold-brew)
- 2 comparison pages
- 2 customization pages (sweetness, milk)
- Discovery hub
- About page

✅ Components:
- Site header & footer
- Level badges
- Drink cards
- Quick facts
- Try next links
- Callout boxes

✅ 5 ratio graphics (SVG)

## Future Expansion

Ideas for additional content:
- More drink pages (macchiato, cortado, americano, etc.)
- More comparisons
- Brewing methods guide
- Regional coffee traditions
- Finishing touches customization page
- Downloadable cheat sheet PDF

## License

This is a project template. Customize as needed for your use case.

## Questions?

Check the code comments or refer to the Next.js documentation for framework questions.
