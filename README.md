# Mohamed Bouliani - Premium Portfolio

A world-class, premium portfolio website built with Next.js 15, featuring cutting-edge animations, interactions, and accessibility standards.

## ✨ Premium Features

### 🎨 Visual Enhancements
- **Sophisticated Preloader** - Elegant loading animation with GSAP
- **Custom Cursor** - Magnetic cursor with hover effects (desktop only)
- **Floating Particles** - Ambient particle effects in hero section
- **Parallax Effects** - Smooth parallax scrolling on hero image
- **Glassmorphism Navigation** - Modern glass-effect navbar with blur
- **Scroll Progress Indicator** - Visual progress bar at top of page

### 🚀 Animations & Interactions
- **GSAP ScrollTrigger** - Professional scroll-based animations
- **Advanced Portfolio Hover Effects** - Image zoom, overlay, and lift effects
- **Micro-interactions** - Subtle hover states and transitions
- **Smooth Mobile Menu** - Animated mobile navigation with stagger effects
- **Dynamic Button Animations** - Enhanced CTA buttons with gradients

### 🔍 SEO & Performance
- **Open Graph Tags** - Optimized for social media sharing
- **Twitter Cards** - Enhanced Twitter preview
- **Meta Keywords** - Strategic keyword optimization
- **Semantic HTML** - Proper heading hierarchy and structure
- **Robots.txt** - Search engine friendly configuration

### ♿ Accessibility
- **ARIA Labels** - Screen reader friendly navigation
- **Focus States** - Clear keyboard navigation indicators
- **Skip to Content** - Keyboard shortcut for main content
- **Semantic Roles** - Proper HTML5 semantic elements
- **WCAG Compliant** - High contrast ratios and readable text

### 🎯 Design System
- **Premium Color Palette** - Carefully crafted dark theme
- **Custom Typography** - Inter & Sora font pairing
- **Gradient Accents** - Modern gradient usage throughout
- **Responsive Grid** - Mobile-first responsive design
- **Consistent Spacing** - Unified spacing system

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Animations**: GSAP + ScrollTrigger
- **Smooth Scroll**: Lenis
- **Database**: Prisma ORM
- **Fonts**: Inter & Sora (Google Fonts)
- **Icons**: Font Awesome

## 🚀 Getting Started

First, install dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 📦 Build for Production

```bash
npm run build
npm start
```

## 🎨 Customization

### Colors
Edit CSS variables in `src/app/globals.css`:

```css
:root {
  --bg: #0A0A0F;
  --accent: #6C63FF;
  --gold: #FBBF24;
  --emerald: #34D399;
  --rose: #FB7185;
}
```

### Content
All content is managed via the admin dashboard at `/admin` using Prisma database.

## 📝 Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Home page
│   └── globals.css         # Global styles
├── components/
│   ├── Hero.tsx            # Hero section with particles
│   ├── Portfolio.tsx       # Portfolio grid with hover effects
│   ├── Services.tsx        # Services section
│   ├── Navigation.tsx      # Glassmorphism navbar
│   └── ui/
│       ├── Preloader.tsx   # Loading animation
│       ├── CustomCursor.tsx # Custom cursor
│       └── ScrollProgress.tsx # Progress indicator
└── lib/
    └── prisma.ts           # Database client
```

## 🌐 Deployment

The easiest way to deploy is using [Vercel](https://vercel.com):

```bash
vercel deploy
```

## 📄 License

This project is private and proprietary.

## 👤 Author

**Mohamed Bouliani**
- Creative Director & Multidisciplinary Designer
- Oued Zem, Morocco

---

Built with ❤️ using Next.js and modern web technologies.