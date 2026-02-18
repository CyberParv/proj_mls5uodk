# Bella Cucina

> Authentic Italian Cuisine in the Heart of the City

![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white) ![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black) ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white) ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwind-css&logoColor=white)

---

## About

Experience authentic Italian cuisine at Bella Cucina. Family recipes, fresh ingredients, and warm hospitality since 1985. Reserve your table today.

## Features

- Fully responsive design (mobile, tablet, desktop)
- Smooth animations and transitions
- SEO optimized with meta tags
- Hero section with call-to-action
- Customer testimonials
- Image gallery showcase

## Tech Stack

| Technology | Description |
|-----------|-------------|
| Next.js | React framework with App Router & SSR |
| React | UI component library |
| TypeScript | Type-safe JavaScript |
| Tailwind CSS | Utility-first CSS framework |

## Pages

- **Home** (`/`) — hero, intro, featured-menu, testimonials, gallery-preview, cta-banner
- **Menu** (`/menu`) — page-header, menu-list
- **About** (`/about`) — page-header, story, values, team
- **Reservations** (`/reservations`) — page-header, reservation-form, feature-block
- **Gallery** (`/gallery`) — page-header, gallery
- **Contact** (`/contact`) — page-header, contact-info, contact-form, map

## Project Structure

```
├── next.config.js
├── package.json
├── src/
│   ├── app/
│   │   ├── about/
│   │   │   └── page.tsx
│   │   ├── contact/
│   │   │   └── page.tsx
│   │   ├── error.tsx
│   │   ├── gallery/
│   │   │   └── page.tsx
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── menu/
│   │   │   └── page.tsx
│   │   ├── page.tsx
│   │   ├── reservations/
│   │   │   └── page.tsx
│   │   └── reviews/
│   │       └── page.tsx
│   ├── components/
│   │   ├── Footer.tsx
│   │   ├── GalleryGrid.tsx
│   │   ├── Header.tsx
│   │   ├── Hero.tsx
│   │   ├── MenuCard.tsx
│   │   ├── ReservationForm.tsx
│   │   └── ReviewCard.tsx
│   └── types/
│       └── index.ts
├── tailwind.config.ts
└── tsconfig.json
```

## Color Palette

| Role | Color | Hex |
|------|-------|-----|
| Primary | ![#8B2635](https://via.placeholder.com/15/8B2635/000000?text=+) | `#8B2635` |
| Secondary | ![#2C5530](https://via.placeholder.com/15/2C5530/000000?text=+) | `#2C5530` |
| Accent | ![#D4A853](https://via.placeholder.com/15/D4A853/000000?text=+) | `#D4A853` |
| Background | ![#FDF8F3](https://via.placeholder.com/15/FDF8F3/000000?text=+) | `#FDF8F3` |

## Typography

- **Headings:** Playfair Display
- **Body:** Lato

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or later
- npm, yarn, or pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/CyberParv/proj_mls5uodk.git

# Navigate to the project
cd proj_mls5uodk

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

## Deployment

The easiest way to deploy is with [Vercel](https://vercel.com):

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/CyberParv/proj_mls5uodk)

Alternatively, you can build for production:

```bash
npm run build
npm run start
```

## License

This project is open source and available under the [MIT License](LICENSE).

---

<p align="center">
  Built with ❤️ by <a href="https://github.com/CyberParv">Codex Studio</a>
</p>
