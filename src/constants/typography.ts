// FlowRate Design System - Typography

export const Typography = {
  // Font Families
  family: {
    display: 'SF Pro Display',
    text: 'SF Pro Text',
    mono: 'SF Mono',
  },

  // Font Sizes
  size: {
    display: 56,
    title: 34,
    headline: 28,
    body: 17,
    subheadline: 15,
    footnote: 13,
    caption1: 12,
    caption2: 11,
  },

  // Font Weights
  weight: {
    ultraLight: '100',
    thin: '200',
    light: '300',
    regular: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
    heavy: '800',
    black: '900',
  },

  // Line Heights
  lineHeight: {
    display: 64,
    title: 41,
    headline: 34,
    body: 22,
    subheadline: 20,
    footnote: 18,
    caption: 16,
  },

  // Letter Spacing
  letterSpacing: {
    tight: -0.5,
    normal: 0,
    wide: 0.5,
    wider: 1,
  },
} as const;

// Text Style Presets
export const textStyles = {
  display: {
    fontFamily: Typography.family.display,
    fontSize: Typography.size.display,
    fontWeight: Typography.weight.bold,
    lineHeight: Typography.lineHeight.display,
    letterSpacing: Typography.letterSpacing.tight,
  },
  title: {
    fontFamily: Typography.family.display,
    fontSize: Typography.size.title,
    fontWeight: Typography.weight.semibold,
    lineHeight: Typography.lineHeight.title,
    letterSpacing: Typography.letterSpacing.tight,
  },
  headline: {
    fontFamily: Typography.family.text,
    fontSize: Typography.size.headline,
    fontWeight: Typography.weight.semibold,
    lineHeight: Typography.lineHeight.headline,
    letterSpacing: Typography.letterSpacing.normal,
  },
  body: {
    fontFamily: Typography.family.text,
    fontSize: Typography.size.body,
    fontWeight: Typography.weight.regular,
    lineHeight: Typography.lineHeight.body,
    letterSpacing: Typography.letterSpacing.normal,
  },
  subheadline: {
    fontFamily: Typography.family.text,
    fontSize: Typography.size.subheadline,
    fontWeight: Typography.weight.regular,
    lineHeight: Typography.lineHeight.subheadline,
    letterSpacing: Typography.letterSpacing.normal,
  },
  footnote: {
    fontFamily: Typography.family.text,
    fontSize: Typography.size.footnote,
    fontWeight: Typography.weight.regular,
    lineHeight: Typography.lineHeight.footnote,
    letterSpacing: Typography.letterSpacing.normal,
  },
  caption: {
    fontFamily: Typography.family.text,
    fontSize: Typography.size.caption1,
    fontWeight: Typography.weight.regular,
    lineHeight: Typography.lineHeight.caption,
    letterSpacing: Typography.letterSpacing.normal,
  },
} as const;
