// FlowRate Design System - Spacing

export const Spacing = {
  // Base spacing unit (4px)
  xs: 4,
  sm: 8,
  md: 12,
  base: 16,
  lg: 20,
  xl: 24,
  '2xl': 32,
  '3xl': 40,
  '4xl': 48,
  '5xl': 64,
  '6xl': 80,
} as const;

// Border Radius
export const BorderRadius = {
  none: 0,
  sm: 4,
  base: 8,
  md: 12,
  lg: 16,
  xl: 20,
  '2xl': 24,
  full: 9999,
} as const;

// Dimensions
export const Dimensions = {
  conversionWheel: {
    diameter: 280,
    thickness: 40,
  },
  currencyCard: {
    height: 120,
    minHeight: 100,
  },
  listItem: {
    height: 80,
  },
  icon: {
    sm: 16,
    base: 24,
    md: 32,
    lg: 40,
    xl: 48,
  },
  flag: {
    width: 40,
    height: 30,
  },
} as const;

// Elevation (Shadow depths)
export const Elevation = {
  none: 0,
  sm: 2,
  base: 4,
  md: 8,
  lg: 12,
  xl: 16,
  '2xl': 24,
} as const;

// Z-Index layers
export const ZIndex = {
  background: -1,
  base: 0,
  dropdown: 1000,
  sticky: 1100,
  overlay: 1200,
  modal: 1300,
  popover: 1400,
  toast: 1500,
  tooltip: 1600,
} as const;
