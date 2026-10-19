# induru.dev — Developer Portfolio

Production-ready, responsive developer portfolio for **Induru Adeesha** (Computer Science & Engineering Undergraduate, University of Moratuwa). Designed with high-fidelity adherence to modern minimalist Figma layouts, sleek bento grids, and interactive motion.

## 🚀 Tech Stack

- **Framework:** React 19 + TypeScript + Vite 5
- **Styling:** Tailwind CSS + PostCSS
- **Animations:** Framer Motion
- **Icons:** Lucide React + Custom SVG Icons
- **Deployment:** Cloudflare Pages (Static SPA)

## 📁 Project Structure

```
├── public/
│   ├── _redirects              # Cloudflare Pages SPA rewrite rule
│   ├── favicon.svg             # Modern geometric IA monogram
│   ├── induru-potrait.jpeg     # Portrait asset
│   └── projects/               # High-fidelity project architecture diagrams (SVGs)
├── src/
│   ├── components/
│   │   ├── About.tsx           # 2-column narrative & university statistics
│   │   ├── ContactCTA.tsx      # "Got a project in mind?" with floating circle CTA
│   │   ├── ContactModal.tsx    # Accessible contact & inquiry modal
│   │   ├── Experience.tsx      # Leadership & university committee roles
│   │   ├── FloatingDock.tsx    # Glassmorphism navigation dock with tooltips
│   │   ├── Footer.tsx          # Chaos creator banner & full-bleed typography
│   │   ├── Hero.tsx            # Typographic backdrop + centered portrait
│   │   ├── Icons.tsx           # GitHub & LinkedIn SVG brand icons
│   │   ├── Navbar.tsx          # Header with "© Code by Induru"
│   │   ├── ProjectModal.tsx    # Deep-dive architecture & telemetry drawer
│   │   └── Skills.tsx          # Dark bento grid with CS concept capsules
│   ├── data/
│   │   └── portfolioData.ts    # Centralized data model (Profile, Projects, Skills)
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── tailwind.config.js          # Custom theme tokens matching Figma layout
└── vite.config.ts
```

## 🛠️ Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The site will be available at `http://localhost:3000`.

## 📦 Production Build

```bash
# Compile TypeScript and bundle with Vite
npm run build
```

This compiles static assets into `dist/` ready for Cloudflare Pages with zero broken routes and `_redirects` support for SPA routing.

## ☁️ Cloudflare Pages Deployment

1. Connect your GitHub repository to Cloudflare Pages.
2. Configure the build settings:
   - **Framework preset:** `None` or `Vite`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
3. Add custom domain `induru.dev` and subdomains in Cloudflare DNS.
