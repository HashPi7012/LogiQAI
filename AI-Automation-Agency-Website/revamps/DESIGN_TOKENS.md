# LOGIQAI — Design Tokens Reference

> **Single source of truth** for the LOGIQAI visual identity.  
> These tokens will be implemented as CSS custom properties in `index.css` and as a TypeScript constants file (`src/design-tokens.ts`).

---

## 🎨 Color Palette

### Backgrounds
| Token | Value | Usage |
|-------|-------|-------|
| `--bg-obsidian` | `#050505` | Page background |
| `--bg-surface` | `#0a0a0a` | Section alternate background |
| `--bg-elevated` | `#111111` | Cards, elevated containers |
| `--bg-overlay` | `rgba(0, 0, 0, 0.60)` | Modal overlays |

### Primary (Electric Indigo)
| Token | Value | Usage |
|-------|-------|-------|
| `--primary-500` | `#6366f1` | Primary buttons, active states |
| `--primary-400` | `#818cf8` | Hover states, secondary emphasis |
| `--primary-300` | `#a5b4fc` | Light accents, tags |
| `--primary-glow` | `rgba(99, 102, 241, 0.15)` | Button shadows, ambient glow |
| `--primary-glow-intense` | `rgba(99, 102, 241, 0.35)` | Hover glow, active states |

### Accent (Cyan / Teal)
| Token | Value | Usage |
|-------|-------|-------|
| `--accent-500` | `#22d3ee` | Accent highlights, secondary CTA |
| `--accent-400` | `#67e8f9` | Hover accents |
| `--accent-glow` | `rgba(34, 211, 238, 0.15)` | Accent shadows |

### Text
| Token | Value | Usage |
|-------|-------|-------|
| `--text-primary` | `#ffffff` | Headings, primary content |
| `--text-secondary` | `#a1a1aa` | Body text (zinc-400) |
| `--text-muted` | `#71717a` | Captions, helper text (zinc-500) |
| `--text-faint` | `#52525b` | Disabled, decorative text (zinc-600) |

### Status / Semantic
| Token | Value | Usage |
|-------|-------|-------|
| `--success` | `#34d399` | Positive indicators |
| `--warning` | `#fbbf24` | Caution indicators |
| `--error` | `#f87171` | Error states, "Not For" items |

### Glass / Surface
| Token | Value | Usage |
|-------|-------|-------|
| `--glass-bg` | `rgba(15, 15, 15, 0.70)` | Glass card fill |
| `--glass-bg-hover` | `rgba(20, 20, 20, 0.85)` | Glass card hover fill |
| `--glass-border` | `rgba(255, 255, 255, 0.08)` | Default glass border |
| `--glass-border-hover` | `rgba(255, 255, 255, 0.15)` | Hover glass border |
| `--glass-border-active` | `rgba(99, 102, 241, 0.30)` | Active/focused glass border |

---

## 🔤 Typography

### Font Families
| Token | Value | Usage |
|-------|-------|-------|
| `--font-heading` | `'Outfit', sans-serif` | All headings (h1–h6) |
| `--font-body` | `'Inter', system-ui, sans-serif` | Body text, UI elements |
| `--font-mono` | `'JetBrains Mono', monospace` | Code, stats, calculator numbers |

### Font Scale
| Token | Size | Weight | Line Height | Usage |
|-------|------|--------|-------------|-------|
| `--text-hero` | `clamp(40px, 8vw, 72px)` | 700 | 1.05 | Hero headline |
| `--text-display` | `clamp(32px, 5vw, 56px)` | 700 | 1.1 | Section headings |
| `--text-title` | `24px` | 700 | 1.3 | Card titles |
| `--text-subtitle` | `20px` | 600 | 1.4 | Sub-headings |
| `--text-body-lg` | `18px` | 400 | 1.7 | Lead paragraphs |
| `--text-body` | `16px` | 400 | 1.6 | Body text |
| `--text-sm` | `14px` | 500 | 1.5 | Labels, captions |
| `--text-xs` | `12px` | 600 | 1.4 | Tags, badges, overlines |

### Letter Spacing
| Token | Value | Usage |
|-------|-------|-------|
| `--tracking-tight` | `-0.02em` | Headings |
| `--tracking-normal` | `0em` | Body text |
| `--tracking-wide` | `0.05em` | Overlines, labels |
| `--tracking-widest` | `0.1em` | Section tags (e.g., "THE ROADMAP") |

---

## 📐 Spacing Scale

| Token | Value | Usage |
|-------|-------|-------|
| `--space-1` | `4px` | Tight gaps |
| `--space-2` | `8px` | Icon-to-text gaps |
| `--space-3` | `12px` | Compact padding |
| `--space-4` | `16px` | Standard padding |
| `--space-6` | `24px` | Card padding, section gaps |
| `--space-8` | `32px` | Section internal spacing |
| `--space-10` | `40px` | Between section title and content |
| `--space-12` | `48px` | Between cards in grids |
| `--space-16` | `64px` | Section top/bottom padding |
| `--space-24` | `96px` | Major section separators |
| `--space-32` | `128px` | Hero section vertical padding |

---

## 🪟 Borders & Radius

| Token | Value | Usage |
|-------|-------|-------|
| `--radius-sm` | `8px` | Small elements (tags, badges) |
| `--radius-md` | `12px` | Buttons, inputs |
| `--radius-lg` | `16px` | Cards |
| `--radius-xl` | `24px` | Large cards, modal |
| `--radius-full` | `9999px` | Pills, navbar capsule |

---

## 🌑 Shadows & Glows

| Token | Value | Usage |
|-------|-------|-------|
| `--shadow-card` | `0 8px 32px rgba(0, 0, 0, 0.8)` | Glass card default |
| `--shadow-card-hover` | `0 12px 48px rgba(0, 0, 0, 0.9)` | Glass card on hover |
| `--glow-primary` | `0 0 20px var(--primary-glow)` | Primary button rest |
| `--glow-primary-hover` | `0 0 40px var(--primary-glow-intense)` | Primary button hover |
| `--glow-accent` | `0 0 20px var(--accent-glow)` | Accent element glow |
| `--glow-logo` | `0 0 15px rgba(99, 102, 241, 0.5)` | Logo mark ambient glow |

---

## 🎬 Animation & Timing

### Durations
| Token | Value | Usage |
|-------|-------|-------|
| `--duration-fast` | `150ms` | Micro-interactions (hover color) |
| `--duration-normal` | `300ms` | Standard transitions |
| `--duration-slow` | `500ms` | Entry animations |
| `--duration-reveal` | `800ms` | Scroll reveal animations |
| `--duration-hero` | `1200ms` | Hero entrance sequence |

### Easing
| Token | Value | Usage |
|-------|-------|-------|
| `--ease-out` | `cubic-bezier(0.21, 0.47, 0.32, 0.98)` | Scroll reveals, exits |
| `--ease-spring` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | Bouncy interactions |
| `--ease-smooth` | `cubic-bezier(0.4, 0, 0.2, 1)` | General transitions |

### Specific Animations
| Name | Details |
|------|---------|
| Text Scramble | 600ms decode from random characters, staggered per character |
| Count Up | 1500ms number counter with easing, triggered on viewport entry |
| Card Tilt | Max 5° rotation on hover, following mouse position |
| Shimmer Sweep | 2s infinite linear gradient sweep across CTA button surface |
| Marquee | 25s continuous linear scroll, seamless loop |
| Aurora Pulse | 10-15s scale/opacity cycle on background blobs |

---

## 📱 Breakpoints

| Token | Value | Usage |
|-------|-------|-------|
| `--bp-sm` | `640px` | Small mobile → large mobile |
| `--bp-md` | `768px` | Mobile → tablet |
| `--bp-lg` | `1024px` | Tablet → desktop |
| `--bp-xl` | `1280px` | Desktop → wide desktop |
| `--bp-2xl` | `1536px` | Wide desktop max-width |

---

## 🗂 Z-Index Layers

| Token | Value | Usage |
|-------|-------|-------|
| `--z-background` | `0` | Background elements, aurora blobs |
| `--z-content` | `10` | Main page content |
| `--z-sticky` | `50` | Sticky elements |
| `--z-noise` | `100` | Noise texture overlay |
| `--z-navbar` | `1000` | Fixed navbar |
| `--z-modal` | `2000` | Contact modal + backdrop |
| `--z-cursor` | `9999` | Custom cursor (if implemented) |

---

## 🖼 Brand Assets Checklist

| Asset | Format | Location | Status |
|-------|--------|----------|--------|
| Logo (full) | PNG | `/public/logiqai-logo.png` | ⬜ |
| Logo mark (icon only) | SVG | `/public/logiqai-mark.svg` | ⬜ |
| Favicon | ICO / PNG | `/public/favicon.ico` | ⬜ |
| OG Image | PNG (1200×630) | `/public/og-image.png` | ⬜ |

---

*This document is the design contract. Every component should reference these tokens — no ad-hoc color values or magic numbers.*
