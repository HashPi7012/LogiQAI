# LOGIQAI — Phase 2 Website Transformation

> **Goal:** Transform the current generic "AIFlux" landing page into a premium, high-trust **LOGIQAI** brand experience that hooks B2B visitors and positions LOGIQAI as *the* automation partner.

---

## Phase 0: Brand Foundation & Design Tokens
*Establish the LOGIQAI identity before touching any components.*

| # | Task | Details |
|---|------|---------|
| 0.1 | **Design Tokens File** | Create `src/design-tokens.ts` with all color, typography, spacing, and animation constants |
| 0.2 | **Update `index.css`** | Align CSS custom properties with new LOGIQAI design tokens (Obsidian → Cyan/Teal accent palette) |
| 0.3 | **LOGIQAI Logo Asset** | Save the logo as `/public/logiqai-logo.png` and create an optimized SVG version for the navbar |
| 0.4 | **Favicon** | Generate and set LOGIQAI favicon (from logo mark) in `index.html` |
| 0.5 | **SEO Meta Tags** | Update `index.html`: title → "LOGIQAI — AI Automation Agency", add meta description, replace bolt.new OG image with LOGIQAI branded OG image |
| 0.6 | **Font Audit** | Confirm `Outfit` (headings) + `Inter` (body) pairing. Load both properly in `index.html` (currently only Inter is loaded in HTML `<head>`, Outfit is loaded via CSS) |

---

## Phase 1: Global Branding Sweep
*Replace every instance of "AIFlux" / "AI Automation Agency" with LOGIQAI.*

| # | Task | File(s) |
|---|------|---------|
| 1.1 | **Navbar Brand** | `Navbar.tsx` — Replace `Cpu` icon + "AIFlux" text with LOGIQAI logo image + wordmark. Connect "Get Started" button to the contact modal |
| 1.2 | **Hero Badge** | `Hero.tsx` — Change "AI Automation Agency" pill to "LOGIQAI" or a branded tagline |
| 1.3 | **Footer Brand** | `FinalCTA.tsx` — Change "© 2025 AI Flux" to "© 2026 LOGIQAI" |
| 1.4 | **Contact Modal** | `ContactModal.tsx` — Update "Priority Access" label if needed, ensure brand voice consistency |
| 1.5 | **Page Title** | `index.html` — Already covered in 0.5, verify it renders in browser tab |

---

## Phase 2: Hero Section Overhaul
*First impression. The visitor decides in 3 seconds if they stay.*

| # | Task | Details |
|---|------|---------|
| 2.1 | **Stronger Headline** | Rewrite to something more specific and confident. Current: *"Your operations shouldn't feel like manual labor"*. Consider: *"Your team's logic shouldn't be wasted on repetitive tasks"* or *"We build the systems that let your team think, not type"* |
| 2.2 | **Text Gradient Fix** | Current gradient fades to gray → make it fade to a subtle cyan or keep white-to-white with a shimmer effect |
| 2.3 | **Text Scramble Animation** | Add a character-scramble entrance effect to the headline text on page load (decodes from random chars to the headline) |
| 2.4 | **Interactive Particle/Grid Background** | Replace or enhance the aurora blobs with a subtle interactive dot-grid or circuit-path canvas that responds to mouse movement |
| 2.5 | **Hero Visual Element** | Add a subtle 3D-ish floating graphic or the LOGIQAI logo mark with a soft glow animation, positioned to the side or behind the text |
| 2.6 | **CTA Button Enhancement** | Stronger magnetic/glow effect on hover. Add a subtle shimmer sweep animation across the button surface |

---

## Phase 3: Layout & Section Fixes
*Fix what's broken and differentiate repeated patterns.*

| # | Task | Details |
|---|------|---------|
| 3.1 | **Fix Bento Grid** | `WhoIsFor.tsx` — The 6-item grid on `md:grid-cols-4` leaves an orphaned card on a 3rd row. Redesign to either: (a) 3-col × 2-row even grid, or (b) proper asymmetric bento with all cells accounted for |
| 3.2 | **"For / Not For" Visual Split** | Give "Not For" items a distinctly different treatment (muted/red tint, strikethrough styling, or a separate column) so the contrast is immediately clear |
| 3.3 | **Differentiate "How It Works"** | `HowItWorks.tsx` — Convert from a 4-card grid into a horizontal **connected timeline/flow** with animated connecting lines between steps |
| 3.4 | **"What Happens Next" Refinement** | `WhatHappensNext.tsx` — Keep current card layout but add vertical timeline dots/lines on the left side to create a visual "journey" feel |

---

## Phase 4: New Sections
*Add content that's currently missing for trust and clarity.*

| # | Task | Details |
|---|------|---------|
| 4.1 | **"What We Automate" Section** | New component `WhatWeAutomate.tsx` — Visual grid showing 6-8 concrete use cases (Lead Qualification, Data Entry, Customer Onboarding, Report Generation, Email Workflows, Inventory Sync, Invoice Processing, CRM Updates) with icons and one-liner descriptions |
| 4.2 | **Testimonials / Social Proof** | New component `Testimonials.tsx` — 3-5 testimonial cards in auto-scrolling carousel. Can use anonymized/placeholder quotes initially |
| 4.3 | **Proper Footer** | New component `Footer.tsx` — Multi-column layout with: LOGIQAI logo + brief description, navigation links, social links (LinkedIn, X), contact email, copyright + legal links |

---

## Phase 5: Credibility & Data Enhancements
*Make the numbers and logos feel earned.*

| # | Task | Details |
|---|------|---------|
| 5.1 | **Animated Stat Counters** | `CredibilitySignals.tsx` — Replace static text with animated count-up numbers that trigger on viewport entry (e.g., "8+" counts from 0, "200+" counts from 0) |
| 5.2 | **Platform Logo SVGs** | Replace plain-text marquee ("Zapier", "Make.com", etc.) with actual SVG/icon logos |
| 5.3 | **Reframe Marquee Context** | Add a subtle label above the marquee: "Platforms We Integrate" |

---

## Phase 6: Micro-Interactions & Polish
*The details that make visitors feel "this person is meticulous."*

| # | Task | Details |
|---|------|---------|
| 6.1 | **Custom Range Sliders** | `ROICalculator.tsx` — Style `<input type="range">` with custom CSS for consistent cross-browser appearance |
| 6.2 | **Animated ROI Result** | Add count-up animation to the savings number when slider values change |
| 6.3 | **Connect ROI CTA** | Wire "Secure Your Audit" button inside the calculator to the contact modal |
| 6.4 | **Card Hover Effects** | Subtle tilt-on-hover (3D perspective) and gradient border reveal effects on all glass cards |
| 6.5 | **CTA Glow Intensification** | All `primary-button` instances should have more dramatic glow pulse on hover |
| 6.6 | **Smooth Scroll** | All navbar anchor links use smooth scrolling with proper offset for fixed navbar |
| 6.7 | **Custom Cursor** | Optional: Small dot cursor with trailing glow that reacts to interactive elements |

---

## Phase 7: Responsive & Performance Audit
*Ensure it's flawless on every device.*

| # | Task | Details |
|---|------|---------|
| 7.1 | **Mobile Nav** | Verify hamburger menu works with all updated links and CTA triggers modal |
| 7.2 | **Mobile Hero** | Hero text, particles, and CTA properly sized on small screens |
| 7.3 | **Mobile Bento Grid** | Redesigned grid stacks properly on mobile (single column) |
| 7.4 | **Mobile ROI Calculator** | Sliders are touch-friendly and result number is readable |
| 7.5 | **Mobile Footer** | New footer stacks into single-column layout on mobile |
| 7.6 | **Performance** | Lazy-load below-fold sections, optimize logo images, check Lighthouse score |
| 7.7 | **Accessibility** | Proper focus states, ARIA labels, sufficient color contrast |

---

## Final Page Section Order

```
 1. Navbar          — fixed, glass-morphic
 2. Hero            — headline + CTA + interactive background
 3. Who It's For    — Bento grid (For / Not For)
 4. What We Automate — NEW services grid
 5. ROI Calculator  — interactive savings tool
 6. How It Works    — timeline flow
 7. Credibility     — logo marquee + animated stats
 8. Testimonials    — NEW social proof carousel
 9. Automation Audit — lead magnet details
10. What Happens Next — post-submission journey
11. Final CTA       — closing push
12. Footer          — NEW full branded footer
```

---

## Recommended Implementation Sequence

> **Phase 0 → 1 → 3.1 → 2 → 4 → 3 → 5 → 6 → 7**
>
> Branding first (foundation), fix the broken grid, overhaul the hero, add missing sections, then polish everything.

---

*This plan is a living document. Reference `PHASE2_CHECKLIST.md` for real-time progress tracking.*
