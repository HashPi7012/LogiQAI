// LOGIQAI Design Tokens
// Single source of truth for the visual identity.
// Reference: /revamps/DESIGN_TOKENS.md

export const colors = {
  // Backgrounds
  bg: {
    obsidian: '#050505',
    surface: '#0a0a0a',
    elevated: '#111111',
    overlay: 'rgba(0, 0, 0, 0.60)',
  },

  // Primary (Electric Indigo)
  primary: {
    500: '#6366f1',
    400: '#818cf8',
    300: '#a5b4fc',
    glow: 'rgba(99, 102, 241, 0.15)',
    glowIntense: 'rgba(99, 102, 241, 0.35)',
  },

  // Accent (Cyan / Teal)
  accent: {
    500: '#22d3ee',
    400: '#67e8f9',
    glow: 'rgba(34, 211, 238, 0.15)',
  },

  // Text
  text: {
    primary: '#ffffff',
    secondary: '#a1a1aa',
    muted: '#71717a',
    faint: '#52525b',
  },

  // Status
  status: {
    success: '#34d399',
    warning: '#fbbf24',
    error: '#f87171',
  },

  // Glass surfaces
  glass: {
    bg: 'rgba(15, 15, 15, 0.70)',
    bgHover: 'rgba(20, 20, 20, 0.85)',
    border: 'rgba(255, 255, 255, 0.08)',
    borderHover: 'rgba(255, 255, 255, 0.15)',
    borderActive: 'rgba(99, 102, 241, 0.30)',
  },
} as const;

export const typography = {
  fonts: {
    heading: "'Outfit', sans-serif",
    body: "'Inter', system-ui, sans-serif",
    mono: "'JetBrains Mono', monospace",
  },
  sizes: {
    hero: 'clamp(40px, 8vw, 72px)',
    display: 'clamp(32px, 5vw, 56px)',
    title: '24px',
    subtitle: '20px',
    bodyLg: '18px',
    body: '16px',
    sm: '14px',
    xs: '12px',
  },
} as const;

export const spacing = {
  1: '4px',
  2: '8px',
  3: '12px',
  4: '16px',
  6: '24px',
  8: '32px',
  10: '40px',
  12: '48px',
  16: '64px',
  24: '96px',
  32: '128px',
} as const;

export const radius = {
  sm: '8px',
  md: '12px',
  lg: '16px',
  xl: '24px',
  full: '9999px',
} as const;

export const shadows = {
  card: '0 8px 32px rgba(0, 0, 0, 0.8)',
  cardHover: '0 12px 48px rgba(0, 0, 0, 0.9)',
  glowPrimary: '0 0 20px rgba(99, 102, 241, 0.15)',
  glowPrimaryHover: '0 0 40px rgba(99, 102, 241, 0.35)',
  glowAccent: '0 0 20px rgba(34, 211, 238, 0.15)',
  glowLogo: '0 0 15px rgba(99, 102, 241, 0.5)',
} as const;

export const animation = {
  duration: {
    fast: '150ms',
    normal: '300ms',
    slow: '500ms',
    reveal: '800ms',
    hero: '1200ms',
  },
  easing: {
    out: [0.21, 0.47, 0.32, 0.98] as const,
    spring: [0.34, 1.56, 0.64, 1] as const,
    smooth: [0.4, 0, 0.2, 1] as const,
  },
} as const;

export const zIndex = {
  background: 0,
  content: 10,
  sticky: 50,
  noise: 100,
  navbar: 1000,
  modal: 2000,
  cursor: 9999,
} as const;
