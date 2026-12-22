import type { TextStyle, ViewStyle } from 'react-native';
 
// Paleta sugerida: rosa pink + amarelo vivo. Troque pelas cores da marca Zoraide quando tiver.
export const colors = {
  primary: '#D81B7A',      // contraste 4.8:1 com branco
  primaryDark: '#8E0F4F',
  accent: '#FFD60A',
  mint: '#2EC4B6',
  sky: '#4CC9F0',
  coral: '#FF6B6B',
  onPrimary: '#FFFFFF',
  bg: '#FFF5FA',
  surface: '#FFFFFF',
  text: '#3A1230',
  textMuted: '#6B4560',    // contraste ~8:1 sobre branco
  border: '#F5D9E6',
  whatsapp: '#0B7A3E',
};
export const space = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 };
export const radius = { sm: 10, md: 18, lg: 28, pill: 999 };
export const type: Record<'hero' | 'h1' | 'h2' | 'h3' | 'body' | 'small', TextStyle> = {
  hero: { fontSize: 34, lineHeight: 40, fontWeight: '800', letterSpacing: -0.8, color: colors.onPrimary },
  h1: { fontSize: 28, lineHeight: 34, fontWeight: '800', letterSpacing: -0.5, color: colors.text },
  h2: { fontSize: 21, lineHeight: 27, fontWeight: '800', color: colors.text },
  h3: { fontSize: 17, lineHeight: 23, fontWeight: '700', color: colors.text },
  body: { fontSize: 16, lineHeight: 24, color: colors.textMuted },
  small: { fontSize: 14, lineHeight: 20, color: colors.textMuted },
};
export const shadow: ViewStyle = {
  shadowColor: '#8E0F4F', shadowOpacity: 0.1, shadowRadius: 14,
  shadowOffset: { width: 0, height: 6 }, elevation: 4,
};
export const MIN_TOUCH = 48;
 