# FORMA Studio — Design Agency Homepage

A modern, responsive design agency homepage built with Next.js 14, Tailwind CSS, and the App Router.

## 🚀 Live Demo

[Deploy on Vercel](https://vercel.com) — see setup instructions below.

---

## 🛠 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Image Optimization**: Next/Image
- **Fonts**: Google Fonts (Playfair Display + DM Sans)
- **Language**: JavaScript (JSX) — Functional Components only

---

## 📁 Project Structure

```
design-agency/
├── app/
│   ├── globals.css       # Global styles, custom animations, grain texture
│   ├── layout.js         # Root layout with SEO metadata
│   └── page.js           # Main page composing all sections
├── components/
│   ├── Navbar.js         # Sticky nav with dark mode toggle + mobile menu
│   ├── Hero.js           # Full-screen hero with animated marquee ticker
│   ├── Services.js       # 4 service cards with scroll-triggered animations
│   ├── Portfolio.js      # 6-project grid with hover effects
│   ├── Contact.js        # Contact form with validation + success state
│   └── Footer.js         # Minimal footer
├── public/               # Static assets
├── tailwind.config.js
├── next.config.js
└── package.json
```

---

## ✨ Features

### Sections
- **Hero** — Agency name, tagline, dual CTA buttons, animated stats, scrolling marquee ticker
- **Services** — 4 cards (UI/UX, Web Dev, Branding, Digital Marketing) with icons, tags, scroll reveal
- **Portfolio** — 6-project grid with hover overlays and Next/Image optimization
- **Contact** — Full form with client-side validation, loading state, and success message

### Bonuses Implemented
- ✅ Tailwind CSS
- ✅ CSS animations (float, slide-up, fade-in, marquee)
- ✅ Scroll-triggered reveal animations (IntersectionObserver)
- ✅ SEO metadata (`layout.js`)
- ✅ Dark mode toggle (class-based, persisted via state)
- ✅ Next/Image optimization for portfolio thumbnails
- ✅ Responsive mobile design with hamburger menu
- ✅ Grain texture overlay for depth
- ✅ Custom scrollbar

---

## ⚙️ Setup Instructions

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone or download the project
cd design-agency

# Install dependencies
npm install

# Run development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

### Production Build

```bash
npm run build
npm start
```

### Deploy to Vercel

```bash
npx vercel
```

.

---

## 🎨 Design Decisions

- **Color Palette**: Warm cream (`#F5F0E8`) + deep ink (`#0D0D0D`) + clay orange (`#C4673A`) + sage green (`#6B7F5E`) — editorial and refined
- **Typography**: Playfair Display (display/headings) paired with DM Sans (body) — classic meets modern
- **Aesthetic**: Editorial/magazine with organic warmth — avoids generic "AI design" tropes
- **Animations**: CSS-only for performance; IntersectionObserver for scroll-triggered reveals
- **Dark Mode**: Implemented via Tailwind's `class` strategy — toggled in Navbar

---

## 📝 Assumptions

- Contact form submission is simulated (1.5s delay) — in production, connect to an API route or service like Resend/Formspree
- Portfolio images are sourced from Unsplash for demo purposes
- No database or backend required for this task
