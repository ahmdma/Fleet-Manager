export const colors = {
  primary: '#1D55D7',
  primaryDark: '#153D9F',
  primarySoft: '#E8F0FF',
  ink: '#142C50',
  text: '#1B2A40',
  muted: '#718096',
  background: '#F2F6FB',
  surface: '#FFFFFF',
  border: '#DDE6F1',
  success: '#15966A',
  successSoft: '#E3F6EE',
  error: '#D92D20',
  errorSoft: '#FFF0EE',
  warning: '#F2B84B',
  warningSoft: '#FFF6E3',
  shadow: '#142C50',
} as const;

export const space = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  section: 28,
} as const;

export const radius = {
  sm: 10,
  md: 14,
  lg: 18,
  xl: 24,
  pill: 999,
} as const;

export const typography = {
  regular: 'PlusJakartaSans_400Regular',
  semibold: 'PlusJakartaSans_600SemiBold',
  bold: 'PlusJakartaSans_700Bold',
} as const;

export const shadow = {
  color: colors.shadow,
  opacity: 0.08,
  radius: 12,
  offset: { width: 0, height: 5 },
  elevation: 3,
} as const;
