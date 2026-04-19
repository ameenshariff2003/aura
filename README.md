# Élance Events — Ultra Premium Event Management Website

A production-ready luxury event management website built with **React 18 + Vite + Tailwind CSS + Framer Motion**.

## Tech Stack

| Tool            | Version  | Purpose                          |
|-----------------|----------|----------------------------------|
| React           | ^18.3.1  | UI framework                     |
| Vite            | ^5.1.4   | Build tool & dev server          |
| Tailwind CSS    | ^3.4.1   | Utility-first styling            |
| Framer Motion   | ^11.0.0  | Animations & transitions         |
| React Router    | ^6.22.0  | Client-side routing              |

## Project Structure

```
elance-events/
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Scroll-shrink, blur, dark/light toggle
│   │   ├── Hero.jsx            # Full-screen slider, staggered text animations
│   │   ├── About.jsx           # Parallax images, stat counters
│   │   ├── Services.jsx        # 4-card grid with gold fill-up hover
│   │   ├── Verticals.jsx       # Tabbed sections for 3 business verticals
│   │   ├── Gallery.jsx         # Filterable masonry gallery + lightbox
│   │   ├── EventsSlider.jsx    # Infinite marquee scroll (2 rows, opposite dirs)
│   │   ├── Testimonials.jsx    # Client testimonial cards
│   │   ├── Clients.jsx         # Client logo strip + stats
│   │   ├── Contact.jsx         # Contact form + info sidebar
│   │   ├── Footer.jsx          # Dark footer with links
│   │   └── WhatsAppFAB.jsx     # Floating WhatsApp CTA with pulse animation
│   ├── data/
│   │   ├── content.js          # All site content (images, text, links)
│   │   └── animations.js       # Shared Framer Motion variants
│   ├── hooks/
│   │   └── useScrollReveal.js  # Intersection Observer hook via Framer Motion
│   ├── App.jsx                 # Root with theme provider
│   ├── main.jsx                # Entry point
│   └── index.css               # Tailwind directives + custom component classes
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open browser
# http://localhost:5173

# 4. Build for production
npm run build
```

## Key Features

### Design
- **Royal luxury aesthetic** — Cormorant Garamond display font + Jost sans-serif
- **Gold (#C9A84C) accent system** across all components
- **Light / Dark mode** toggle in navbar with smooth transition
- Fully responsive — mobile, tablet, desktop

### Animations (Framer Motion)
- Hero: page reveal curtain wipe + staggered text on slide change
- Navbar: scroll-shrink + blur glass effect
- About: parallax image composition using `useScroll` + `useTransform`
- Services: gold fill-up reveal on hover per card
- Verticals: animated tab underline with `layoutId`
- Gallery: `AnimatePresence` + `LayoutGroup` for filter transitions + lightbox
- Testimonials: stagger children, hover lift + gold top-line reveal
- WhatsApp FAB: spring entrance + pulse ring animation

### Business Verticals
1. **Wedding & Personal Events** — weddings, birthdays, engagements, galas
2. **Corporate Events & Conferences** — summits, launches, award ceremonies
3. **Exhibitions & AV** — trade shows, LED staging, sound & broadcast

### Contact & Social
- Form with validation (Name, Email, Phone, Event Type, Message)
- WhatsApp click-to-chat FAB
- Instagram, LinkedIn, Facebook, WhatsApp social links
- Email mailto + phone tel links

## Customization

### Content
Edit `src/data/content.js` to update:
- Hero slides (images, titles, subtitles)
- Services, verticals, gallery items
- Testimonials, client names
- Contact details, social links

### Colors
Edit `tailwind.config.js` → `theme.extend.colors`:
- `gold` — primary accent (#C9A84C)
- `cream` — light mode backgrounds
- `ink` — dark mode backgrounds

### Fonts
Fonts are loaded via Google Fonts in `index.html`.
Change in `tailwind.config.js` → `fontFamily`.

## Deployment

```bash
# Build
npm run build

# Preview build locally
npm run preview

# Deploy dist/ folder to Vercel / Netlify / any static host
```

## Connect Form Backend

In `src/components/Contact.jsx`, the `handleSubmit` function is ready for integration.
Options: **EmailJS**, **Formspree**, **Netlify Forms**, or your own API endpoint.
