// FlowRate Design System - Colors

export const Colors = {
  // Primary Colors
  primary: {
    blue: '#007AFF',
    purple: '#5856D6',
    teal: '#5AC8FA',
  },

  // Gradient Colors
  gradient: {
    start: '#667eea',
    middle: '#764ba2',
    end: '#f093fb',
  },

  // Background Colors
  background: {
    light: '#FFFFFF',
    dark: '#000000',
    lightSecondary: '#F5F5F7',
    darkSecondary: '#1C1C1E',
  },

  // Card Colors
  card: {
    light: 'rgba(255, 255, 255, 0.95)',
    dark: 'rgba(28, 28, 30, 0.95)',
    glassmorphic: 'rgba(255, 255, 255, 0.1)',
  },

  // Text Colors
  text: {
    primary: {
      light: '#000000',
      dark: '#FFFFFF',
    },
    secondary: {
      light: '#666666',
      dark: '#999999',
    },
    tertiary: {
      light: '#999999',
      dark: '#666666',
    },
  },

  // Rate Change Colors
  rate: {
    increase: '#34C759',
    decrease: '#FF3B30',
    stable: '#8E8E93',
  },

  // Particle Colors
  particle: {
    blue: '#007AFF',
    purple: '#5856D6',
    teal: '#5AC8FA',
    green: '#34C759',
    red: '#FF3B30',
  },

  // Border Colors
  border: {
    light: 'rgba(0, 0, 0, 0.1)',
    dark: 'rgba(255, 255, 255, 0.1)',
  },

  // Shadow Colors
  shadow: {
    light: 'rgba(0, 0, 0, 0.1)',
    dark: 'rgba(0, 0, 0, 0.5)',
  },

  // Premium Colors
  premium: {
    gold: '#FFD700',
    goldLight: '#FFE55C',
    goldDark: '#CCA600',
  },
} as const;

// Helper function to get color based on theme
export const getThemedColor = (
  colorPath: string,
  isDark: boolean
): string => {
  const paths = colorPath.split('.');
  let color: any = Colors;

  for (const path of paths) {
    color = color[path];
  }

  if (typeof color === 'object' && 'light' in color && 'dark' in color) {
    return isDark ? color.dark : color.light;
  }

  return color;
};
