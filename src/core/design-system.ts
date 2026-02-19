/**
 * devOS Design System
 * Complete design tokens, themes, and styling configuration
 */

import type { Theme, ThemeMode } from '@/types';

// ============================================
// COLOR PALETTE
// ============================================

export const colors = {
  // Accent Colors - Neon Indigo (Primary)
  indigo: {
    50: '#eef2ff',
    100: '#e0e7ff',
    200: '#c7d2fe',
    300: '#a5b4fc',
    400: '#818cf8',
    500: '#6366f1',
    600: '#4f46e5',
    700: '#4338ca',
    800: '#3730a3',
    900: '#312e81',
    950: '#1e1b4b',
  },
  
  // Electric Teal
  teal: {
    50: '#f0fdfa',
    100: '#ccfbf1',
    200: '#99f6e4',
    300: '#5eead4',
    400: '#2dd4bf',
    500: '#14b8a6',
    600: '#0d9488',
    700: '#0f766e',
    800: '#115e59',
    900: '#134e4a',
    950: '#042f2e',
  },
  
  // Rose
  rose: {
    50: '#fff1f2',
    100: '#ffe4e6',
    200: '#fecdd3',
    300: '#fda4af',
    400: '#fb7185',
    500: '#f43f5e',
    600: '#e11d48',
    700: '#be123c',
    800: '#9f1239',
    900: '#881337',
    950: '#4c0519',
  },
  
  // Amber
  amber: {
    50: '#fffbeb',
    100: '#fef3c7',
    200: '#fde68a',
    300: '#fcd34d',
    400: '#fbbf24',
    500: '#f59e0b',
    600: '#d97706',
    700: '#b45309',
    800: '#92400e',
    900: '#78350f',
    950: '#451a03',
  },
  
  // Violet
  violet: {
    50: '#f5f3ff',
    100: '#ede9fe',
    200: '#ddd6fe',
    300: '#c4b5fd',
    400: '#a78bfa',
    500: '#8b5cf6',
    600: '#7c3aed',
    700: '#6d28d9',
    800: '#5b21b6',
    900: '#4c1d95',
    950: '#2e1065',
  },
  
  // Emerald
  emerald: {
    50: '#ecfdf5',
    100: '#d1fae5',
    200: '#a7f3d0',
    300: '#6ee7b7',
    400: '#34d399',
    500: '#10b981',
    600: '#059669',
    700: '#047857',
    800: '#065f46',
    900: '#064e3b',
    950: '#022c22',
  },
  
  // Neutral Grays
  gray: {
    50: '#f8fafc',
    100: '#f1f5f9',
    200: '#e2e8f0',
    300: '#cbd5e1',
    400: '#94a3b8',
    500: '#64748b',
    600: '#475569',
    700: '#334155',
    800: '#1e293b',
    900: '#0f172a',
    950: '#020617',
  },
  
  // Dark backgrounds
  dark: {
    50: '#f8fafc',
    100: '#f1f5f9',
    200: '#e2e8f0',
    300: '#cbd5e1',
    400: '#94a3b8',
    500: '#64748b',
    600: '#475569',
    700: '#334155',
    800: '#1e293b',
    900: '#0f172a',
    950: '#020617',
  },
};

// ============================================
// THEME DEFINITIONS
// ============================================

export const themes: Record<ThemeMode, Theme> = {
  dark: {
    id: 'dark',
    name: 'Dark',
    colors: {
      background: {
        primary: '#0B0D10',
        secondary: '#11141A',
        tertiary: '#1a1d26',
        glass: 'rgba(17, 20, 26, 0.72)',
      },
      accent: {
        primary: '#7B6CFF',
        secondary: '#6366f1',
        tertiary: '#a5b4fc',
      },
      text: {
        primary: '#F2F4F8',
        secondary: '#A6AEBC',
        muted: '#64748b',
        inverse: '#0B0D10',
      },
      border: {
        default: 'rgba(255, 255, 255, 0.08)',
        subtle: 'rgba(255, 255, 255, 0.04)',
        strong: 'rgba(255, 255, 255, 0.15)',
      },
      status: {
        success: '#10b981',
        warning: '#fbbf24',
        error: '#f43f5e',
        info: '#3b82f6',
      },
    },
    shadows: {
      sm: '0 2px 8px rgba(0, 0, 0, 0.2)',
      md: '0 8px 24px rgba(0, 0, 0, 0.35)',
      lg: '0 24px 70px rgba(0, 0, 0, 0.55)',
      xl: '0 32px 96px rgba(0, 0, 0, 0.65)',
      glass: '0 24px 70px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.05)',
    },
  },
  
  light: {
    id: 'light',
    name: 'Light',
    colors: {
      background: {
        primary: '#f8fafc',
        secondary: '#ffffff',
        tertiary: '#f1f5f9',
        glass: 'rgba(255, 255, 255, 0.85)',
      },
      accent: {
        primary: '#6366f1',
        secondary: '#4f46e5',
        tertiary: '#818cf8',
      },
      text: {
        primary: '#0f172a',
        secondary: '#475569',
        muted: '#94a3b8',
        inverse: '#f8fafc',
      },
      border: {
        default: 'rgba(0, 0, 0, 0.08)',
        subtle: 'rgba(0, 0, 0, 0.04)',
        strong: 'rgba(0, 0, 0, 0.15)',
      },
      status: {
        success: '#10b981',
        warning: '#f59e0b',
        error: '#ef4444',
        info: '#3b82f6',
      },
    },
    shadows: {
      sm: '0 2px 8px rgba(0, 0, 0, 0.06)',
      md: '0 8px 24px rgba(0, 0, 0, 0.1)',
      lg: '0 24px 70px rgba(0, 0, 0, 0.15)',
      xl: '0 32px 96px rgba(0, 0, 0, 0.2)',
      glass: '0 24px 70px rgba(0, 0, 0, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.8)',
    },
  },
  
  midnight: {
    id: 'midnight',
    name: 'Midnight',
    colors: {
      background: {
        primary: '#020617',
        secondary: '#0f172a',
        tertiary: '#1e293b',
        glass: 'rgba(15, 23, 42, 0.8)',
      },
      accent: {
        primary: '#60a5fa',
        secondary: '#3b82f6',
        tertiary: '#93c5fd',
      },
      text: {
        primary: '#f8fafc',
        secondary: '#94a3b8',
        muted: '#64748b',
        inverse: '#020617',
      },
      border: {
        default: 'rgba(255, 255, 255, 0.06)',
        subtle: 'rgba(255, 255, 255, 0.03)',
        strong: 'rgba(255, 255, 255, 0.12)',
      },
      status: {
        success: '#34d399',
        warning: '#fbbf24',
        error: '#f87171',
        info: '#60a5fa',
      },
    },
    shadows: {
      sm: '0 2px 8px rgba(0, 0, 0, 0.4)',
      md: '0 8px 24px rgba(0, 0, 0, 0.5)',
      lg: '0 24px 70px rgba(0, 0, 0, 0.6)',
      xl: '0 32px 96px rgba(0, 0, 0, 0.7)',
      glass: '0 24px 70px rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.03)',
    },
  },
  
  sunset: {
    id: 'sunset',
    name: 'Sunset',
    colors: {
      background: {
        primary: '#1a0f1a',
        secondary: '#2d1f2d',
        tertiary: '#3d2a3d',
        glass: 'rgba(45, 31, 45, 0.75)',
      },
      accent: {
        primary: '#f472b6',
        secondary: '#ec4899',
        tertiary: '#fbcfe8',
      },
      text: {
        primary: '#fdf2f8',
        secondary: '#e9d5ff',
        muted: '#c4b5fd',
        inverse: '#1a0f1a',
      },
      border: {
        default: 'rgba(255, 255, 255, 0.08)',
        subtle: 'rgba(255, 255, 255, 0.04)',
        strong: 'rgba(255, 255, 255, 0.15)',
      },
      status: {
        success: '#34d399',
        warning: '#fbbf24',
        error: '#f43f5e',
        info: '#a78bfa',
      },
    },
    shadows: {
      sm: '0 2px 8px rgba(0, 0, 0, 0.3)',
      md: '0 8px 24px rgba(0, 0, 0, 0.4)',
      lg: '0 24px 70px rgba(0, 0, 0, 0.5)',
      xl: '0 32px 96px rgba(0, 0, 0, 0.6)',
      glass: '0 24px 70px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.05)',
    },
  },
  
  hacker: {
    id: 'hacker',
    name: 'Hacker',
    colors: {
      background: {
        primary: '#000000',
        secondary: '#0a0a0a',
        tertiary: '#141414',
        glass: 'rgba(10, 10, 10, 0.9)',
      },
      accent: {
        primary: '#00ff00',
        secondary: '#00cc00',
        tertiary: '#66ff66',
      },
      text: {
        primary: '#00ff00',
        secondary: '#00cc00',
        muted: '#008800',
        inverse: '#000000',
      },
      border: {
        default: 'rgba(0, 255, 0, 0.2)',
        subtle: 'rgba(0, 255, 0, 0.1)',
        strong: 'rgba(0, 255, 0, 0.4)',
      },
      status: {
        success: '#00ff00',
        warning: '#ffff00',
        error: '#ff0000',
        info: '#00ffff',
      },
    },
    shadows: {
      sm: '0 2px 8px rgba(0, 255, 0, 0.1)',
      md: '0 8px 24px rgba(0, 255, 0, 0.15)',
      lg: '0 24px 70px rgba(0, 255, 0, 0.2)',
      xl: '0 32px 96px rgba(0, 255, 0, 0.25)',
      glass: '0 24px 70px rgba(0, 255, 0, 0.15), inset 0 1px 0 rgba(0, 255, 0, 0.1)',
    },
  },
  
  dracula: {
    id: 'dracula',
    name: 'Dracula',
    colors: {
      background: {
        primary: '#282a36',
        secondary: '#44475a',
        tertiary: '#6272a4',
        glass: 'rgba(68, 71, 90, 0.8)',
      },
      accent: {
        primary: '#bd93f9',
        secondary: '#ff79c6',
        tertiary: '#8be9fd',
      },
      text: {
        primary: '#f8f8f2',
        secondary: '#bfbfbf',
        muted: '#6272a4',
        inverse: '#282a36',
      },
      border: {
        default: 'rgba(255, 255, 255, 0.1)',
        subtle: 'rgba(255, 255, 255, 0.05)',
        strong: 'rgba(255, 255, 255, 0.2)',
      },
      status: {
        success: '#50fa7b',
        warning: '#ffb86c',
        error: '#ff5555',
        info: '#8be9fd',
      },
    },
    shadows: {
      sm: '0 2px 8px rgba(0, 0, 0, 0.3)',
      md: '0 8px 24px rgba(0, 0, 0, 0.4)',
      lg: '0 24px 70px rgba(0, 0, 0, 0.5)',
      xl: '0 32px 96px rgba(0, 0, 0, 0.6)',
      glass: '0 24px 70px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.05)',
    },
  },
  
  nord: {
    id: 'nord',
    name: 'Nord',
    colors: {
      background: {
        primary: '#2e3440',
        secondary: '#3b4252',
        tertiary: '#434c5e',
        glass: 'rgba(59, 66, 82, 0.8)',
      },
      accent: {
        primary: '#88c0d0',
        secondary: '#81a1c1',
        tertiary: '#5e81ac',
      },
      text: {
        primary: '#eceff4',
        secondary: '#d8dee9',
        muted: '#4c566a',
        inverse: '#2e3440',
      },
      border: {
        default: 'rgba(255, 255, 255, 0.08)',
        subtle: 'rgba(255, 255, 255, 0.04)',
        strong: 'rgba(255, 255, 255, 0.15)',
      },
      status: {
        success: '#a3be8c',
        warning: '#ebcb8b',
        error: '#bf616a',
        info: '#81a1c1',
      },
    },
    shadows: {
      sm: '0 2px 8px rgba(0, 0, 0, 0.25)',
      md: '0 8px 24px rgba(0, 0, 0, 0.35)',
      lg: '0 24px 70px rgba(0, 0, 0, 0.45)',
      xl: '0 32px 96px rgba(0, 0, 0, 0.55)',
      glass: '0 24px 70px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.05)',
    },
  },
  
  'rose-pine': {
    id: 'rose-pine',
    name: 'Rose Pine',
    colors: {
      background: {
        primary: '#191724',
        secondary: '#1f1d2e',
        tertiary: '#26233a',
        glass: 'rgba(31, 29, 46, 0.8)',
      },
      accent: {
        primary: '#ebbcba',
        secondary: '#f6c177',
        tertiary: '#9ccfd8',
      },
      text: {
        primary: '#e0def4',
        secondary: '#908caa',
        muted: '#6e6a86',
        inverse: '#191724',
      },
      border: {
        default: 'rgba(255, 255, 255, 0.06)',
        subtle: 'rgba(255, 255, 255, 0.03)',
        strong: 'rgba(255, 255, 255, 0.12)',
      },
      status: {
        success: '#31748f',
        warning: '#f6c177',
        error: '#eb6f92',
        info: '#9ccfd8',
      },
    },
    shadows: {
      sm: '0 2px 8px rgba(0, 0, 0, 0.3)',
      md: '0 8px 24px rgba(0, 0, 0, 0.4)',
      lg: '0 24px 70px rgba(0, 0, 0, 0.5)',
      xl: '0 32px 96px rgba(0, 0, 0, 0.6)',
      glass: '0 24px 70px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.03)',
    },
  },
};

// ============================================
// SPACING SCALE
// ============================================

export const spacing = {
  0: '0px',
  0.5: '2px',
  1: '4px',
  1.5: '6px',
  2: '8px',
  2.5: '10px',
  3: '12px',
  3.5: '14px',
  4: '16px',
  5: '20px',
  6: '24px',
  7: '28px',
  8: '32px',
  9: '36px',
  10: '40px',
  11: '44px',
  12: '48px',
  14: '56px',
  16: '64px',
  20: '80px',
  24: '96px',
  28: '112px',
  32: '128px',
  36: '144px',
  40: '160px',
  44: '176px',
  48: '192px',
  52: '208px',
  56: '224px',
  60: '240px',
  64: '256px',
  72: '288px',
  80: '320px',
  96: '384px',
};

// ============================================
// BORDER RADIUS
// ============================================

export const radius = {
  none: '0px',
  sm: '4px',
  DEFAULT: '8px',
  md: '12px',
  lg: '16px',
  xl: '24px',
  '2xl': '32px',
  full: '9999px',
  // OS-specific
  window: '18px',
  dock: '22px',
  icon: '14px',
  button: '999px',
};

// ============================================
// TYPOGRAPHY
// ============================================

export const typography = {
  fonts: {
    sans: 'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    mono: 'JetBrains Mono, Fira Code, Consolas, monospace',
    display: 'Inter, system-ui, sans-serif',
  },
  sizes: {
    xs: '11px',
    sm: '12px',
    base: '13px',
    lg: '14px',
    xl: '16px',
    '2xl': '18px',
    '3xl': '20px',
    '4xl': '24px',
    '5xl': '30px',
    '6xl': '36px',
  },
  weights: {
    light: 300,
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },
  lineHeights: {
    tight: 1.2,
    normal: 1.45,
    relaxed: 1.6,
    loose: 2,
  },
  letterSpacing: {
    tight: '-0.02em',
    normal: '0',
    wide: '0.01em',
    wider: '0.02em',
  },
};

// ============================================
// ANIMATION
// ============================================

export const animation = {
  // Easing functions
  easing: {
    'os-out': 'cubic-bezier(0.22, 0.61, 0.35, 1)',
    'os-in': 'cubic-bezier(0.32, 0, 0.67, 0)',
    'bounce-soft': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
    'spring': 'cubic-bezier(0.175, 0.885, 0.32, 1.275)',
    'smooth': 'cubic-bezier(0.4, 0, 0.2, 1)',
  },
  
  // Durations
  duration: {
    instant: '50ms',
    fast: '100ms',
    normal: '150ms',
    medium: '200ms',
    slow: '280ms',
    slower: '400ms',
    slowest: '600ms',
  },
  
  // Spring configurations for Framer Motion
  spring: {
    default: { type: 'spring', stiffness: 400, damping: 30 },
    gentle: { type: 'spring', stiffness: 300, damping: 35 },
    bouncy: { type: 'spring', stiffness: 500, damping: 25 },
    stiff: { type: 'spring', stiffness: 600, damping: 40 },
    slow: { type: 'spring', stiffness: 200, damping: 30 },
  },
  
  // Common variants
  variants: {
    fadeIn: {
      hidden: { opacity: 0 },
      visible: { opacity: 1 },
    },
    slideUp: {
      hidden: { opacity: 0, y: 10 },
      visible: { opacity: 1, y: 0 },
    },
    slideDown: {
      hidden: { opacity: 0, y: -10 },
      visible: { opacity: 1, y: 0 },
    },
    scale: {
      hidden: { opacity: 0, scale: 0.96 },
      visible: { opacity: 1, scale: 1 },
    },
    windowOpen: {
      hidden: { opacity: 0, scale: 0.96, y: 10 },
      visible: { opacity: 1, scale: 1, y: 0 },
    },
    windowClose: {
      visible: { opacity: 1, scale: 1, y: 0 },
      hidden: { opacity: 0, scale: 0.98, y: 6 },
    },
    dockIcon: {
      rest: { y: 0, scale: 1 },
      hover: { y: -6, scale: 1.08 },
      tap: { scale: 0.96 },
    },
  },
};

// ============================================
// Z-INDEX SCALE
// ============================================

export const zIndex = {
  background: 0,
  wallpaper: 1,
  desktop: 10,
  window: 100,
  windowFocused: 200,
  dock: 500,
  menuBar: 600,
  spotlight: 700,
  contextMenu: 800,
  notification: 900,
  modal: 1000,
  tooltip: 1100,
};

// ============================================
// GLASS MORPHISM
// ============================================

export const glass = {
  background: (opacity = 0.72) => `rgba(17, 20, 26, ${opacity})`,
  border: '1px solid rgba(255, 255, 255, 0.08)',
  blur: 'blur(20px) saturate(180%)',
  backdropFilter: 'blur(20px) saturate(180%)',
  webkitBackdropFilter: 'blur(20px) saturate(180%)',
};

// ============================================
// UTILITY FUNCTIONS
// ============================================

export const getTheme = (mode: ThemeMode): Theme => themes[mode];

export const getCSSVariables = (theme: Theme): Record<string, string> => {
  return {
    '--os-bg-primary': theme.colors.background.primary,
    '--os-bg-secondary': theme.colors.background.secondary,
    '--os-bg-tertiary': theme.colors.background.tertiary,
    '--os-bg-glass': theme.colors.background.glass,
    '--os-accent-primary': theme.colors.accent.primary,
    '--os-accent-secondary': theme.colors.accent.secondary,
    '--os-accent-tertiary': theme.colors.accent.tertiary,
    '--os-text-primary': theme.colors.text.primary,
    '--os-text-secondary': theme.colors.text.secondary,
    '--os-text-muted': theme.colors.text.muted,
    '--os-text-inverse': theme.colors.text.inverse,
    '--os-border-default': theme.colors.border.default,
    '--os-border-subtle': theme.colors.border.subtle,
    '--os-border-strong': theme.colors.border.strong,
    '--os-status-success': theme.colors.status.success,
    '--os-status-warning': theme.colors.status.warning,
    '--os-status-error': theme.colors.status.error,
    '--os-status-info': theme.colors.status.info,
    '--os-shadow-sm': theme.shadows.sm,
    '--os-shadow-md': theme.shadows.md,
    '--os-shadow-lg': theme.shadows.lg,
    '--os-shadow-xl': theme.shadows.xl,
    '--os-shadow-glass': theme.shadows.glass,
  };
};

export const applyThemeToElement = (element: HTMLElement, theme: Theme): void => {
  const variables = getCSSVariables(theme);
  Object.entries(variables).forEach(([key, value]) => {
    element.style.setProperty(key, value);
  });
};
