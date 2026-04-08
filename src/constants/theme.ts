/**
 * Design tokens extracted from Figma designs.
 * All colors are matched to the exact hex values used in the design.
 */

export const Colors = {
  // ── Backgrounds ──────────────────────────────────
  screenBg: '#000000',
  cardBg: '#141414',
  cardBgElevated: '#1C1C1E',
  inputBg: '#1C1C1E',
  pillBg: '#1C1C1E',
  pillBgActive: '#FFFFFF',
  milestonePillBg: '#1C1C1E',
  iconCircleBg: '#141414',

  // ── Card gradient (from Figma CSS) ───────────────
  // background: linear-gradient(180deg, rgba(28,28,30,0.80) 0%, ..., rgba(21,21,23,0.60) 100%)
  // border: 0.712px solid rgba(254,190,47,0.20)
  cardGradientColors: [
    'rgba(28, 28, 30, 0.80)',
    'rgba(26, 26, 28, 0.75)',
    'rgba(24, 24, 26, 0.70)',
    'rgba(23, 23, 25, 0.65)',
    'rgba(21, 21, 23, 0.60)',
  ] as [string, string, ...string[]],
  cardGradientLocations: [0, 0.25, 0.5, 0.75, 1] as [number, number, ...number[]],
  cardGradientBorder: 'rgba(254, 190, 47, 0.20)',

  // ── Accent / Brand ──────────────────────────────
  gold: '#D4A017',
  goldBright: '#E8B923',
  goldMuted: '#C49B0C',
  activeGreen: '#2E7D32',
  activeGreenBorder: '#4CAF50',
  dormantRed: '#8B0000',
  dormantRedBorder: '#D32F2F',
  kycPendingBg: '#3E2723',
  kycPendingBorder: '#FF8F00',
  positiveGreen: 'rgba(0, 214, 106, 1)',
  progressBarGold: '#D4A017',

  // ── Text ─────────────────────────────────────────
  textWhite: '#FFFFFF',
  textLight: '#E0E0E0',
  textGray: '#9E9E9E',
  textDarkGray: '#666666',
  textMuted: '#757575',
  textBlack: '#000000',
  pillTextActive: '#000000',
  pillTextInactive: '#9E9E9E',

  // ── Borders ──────────────────────────────────────
  cardBorder: '#1F1F1F',
  cardBorderLight: '#2A2A2A',
  divider: '#1F1F1F',
  searchBorder: '#2A2A2A',
  iconCircleBorder: '#2A2A2A',

  // ── Tab Bar ──────────────────────────────────────
  tabBarBg: '#0A0A0A',
  tabBarBorder: '#1A1A1A',
  tabBarActive: '#D4A017',
  tabBarInactive: '#4A4A4A',
  tabBarActiveBg: '#1A1600',
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
};

export const BorderRadius = {
  xs: 6,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  pill: 999,
};

export const FontSize = {
  xs: 9,
  sm: 10,
  caption: 11,
  body: 13,
  md: 14,
  lg: 16,
  xl: 18,
  xxl: 22,
  hero: 28,
  heroLg: 32,
};

/**
 * Inter font family names (loaded via @expo-google-fonts/inter).
 * Use these as `fontFamily` values in styles.
 */
export const FontFamily = {
  regular: 'Inter_400Regular',
  medium: 'Inter_500Medium',
  semibold: 'Inter_600SemiBold',
  bold: 'Inter_700Bold',
};

/**
 * @deprecated Use FontFamily instead for fontFamily + implicit weight.
 * Kept for backward compat during migration.
 */
export const FontWeight = {
  regular: '400' as const,
  medium: '500' as const,
  semibold: '600' as const,
  bold: '700' as const,
  extrabold: '800' as const,
};
