import React, { ReactNode } from 'react';
import { Text, View, Pressable, Linking, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, space, radius, type, shadow, MIN_TOUCH } from './theme';
import { INFO, Category } from './data';

type IconName = React.ComponentProps<typeof Ionicons>['name'];
export const open = (url: string) => Linking.openURL(url).catch(() => {});

export const Screen = ({ children, fab = true }: { children: ReactNode; fab?: boolean }) => (
  <View style={{ flex: 1, backgroundColor: colors.bg }}>
    <ScrollView contentContainerStyle={{ paddingBottom: 110 }}>{children}</ScrollView>
    {fab && (
      <Pressable
        onPress={() => open(INFO.whatsapp)}
        accessibilityRole="button"
        accessibilityLabel="Falar no WhatsApp"
        style={({ pressed }) => [s.fab, { opacity: pressed ? 0.85 : 1 }]}
      >
        <Ionicons name="logo-whatsapp" size={30} color="#fff" />
      </Pressable>
    )}
  </View>
);

export const Body = ({ children }: { children: ReactNode }) => <View style={{ padding: space.md }}>{children}</View>;

const Balloon = ({ size, color, style }: { size: number; color: string; style: object }) => (
  <View style={[{ position: 'absolute', width: size, height: size * 1.12, borderRadius: size / 2, backgroundColor: color, opacity: 0.9 }, style]} />
);

export const Hero = ({ badge, title, subtitle, children }: { badge?: string; title: string; subtitle: string; children?: ReactNode }) => (
  <View style={s.hero}>
    {/* decoração: escondida de leitores de tela */}
    <View style={StyleSheet.absoluteFill} pointerEvents="none" accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <Balloon size={96} color={colors.accent} style={{ right: -22, top: -18 }} />
      <Balloon size={56} color={colors.sky} style={{ right: 64, top: 28 }} />
      <Balloon size={38} color={colors.coral} style={{ right: 20, top: 120 }} />
      <Balloon size={44} color={colors.mint} style={{ right: 96, top: 150 }} />
    </View>
    {badge ? (
      <View style={s.badge}>
        <Ionicons name="location" size={14} color={colors.primaryDark} />
        <Text style={s.badgeText}>{badge}</Text>
      </View>
    ) : null}
    <Text accessibilityRole="header" style={[type.hero, { maxWidth: '82%' }]}>{title}</Text>
    <Text style={[type.body, { color: '#FFFFFF', marginTop: space.sm, marginBottom: space.lg, maxWidth: '88%' }]}>{subtitle}</Text>
    {children}
  </View>
);

export const SectionTitle = ({ children }: { children: ReactNode }) => (
  <Text accessibilityRole="header" style={[type.h2, { marginTop: space.lg, marginBottom: space.md }]}>{children}</Text>
);
export const P = ({ children }: { children: ReactNode }) => <Text style={[type.body, { marginBottom: space.md }]}>{children}</Text>;

type ButtonProps = { label: string; onPress: () => void; variant?: 'primary' | 'whatsapp' | 'light'; icon?: IconName; hint?: string };
export const Button = ({ label, onPress, variant = 'primary', icon, hint }: ButtonProps) => {
  const bg = variant === 'whatsapp' ? colors.whatsapp : variant === 'primary' ? colors.primary : 'transparent';
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityHint={hint}
      style={({ pressed }) => [s.btn, { backgroundColor: bg, opacity: pressed ? 0.85 : 1 },
        variant === 'light' && { borderWidth: 2, borderColor: '#fff' }]}
    >
      {icon && <Ionicons name={icon} size={20} color="#fff" />}
      <Text style={[type.h3, { color: '#fff' }]}>{label}</Text>
    </Pressable>
  );
};

export const Pill = ({ icon, text }: { icon: IconName; text: string }) => (
  <View style={s.pill} accessible accessibilityLabel={text}>
    <Ionicons name={icon} size={18} color={colors.primaryDark} />
    <Text style={[type.h3, { fontSize: 15 }]}>{text}</Text>
  </View>
);

export const HScroll = ({ children }: { children: ReactNode }) => (
  <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: space.sm, paddingHorizontal: space.md, paddingVertical: space.md }}>
    {children}
  </ScrollView>
);

export const CategoryCard = ({ c, wide }: { c: Category; wide?: boolean }) => (
  <View style={[s.cat, wide ? { width: '100%', flexDirection: 'row', alignItems: 'center', gap: space.md } : { width: '48.5%' }]}
    accessible accessibilityLabel={`${c.title}. ${c.desc}`}>
    <View style={[s.tile, { backgroundColor: c.tint }]} importantForAccessibility="no-hide-descendants" accessibilityElementsHidden>
      <Text style={{ fontSize: 30 }}>{c.emoji}</Text>
    </View>
    <View style={{ flex: wide ? 1 : undefined, marginTop: wide ? 0 : space.sm }}>
      <Text style={type.h3}>{c.title}</Text>
      <Text style={[type.small, { marginTop: 2 }]}>{c.desc}</Text>
    </View>
  </View>
);

export const InfoRow = ({ icon, label, value, url }: { icon: IconName; label: string; value: string; url: string }) => (
  <Pressable onPress={() => open(url)} accessibilityRole="link" accessibilityLabel={`${label}: ${value}`}
    style={({ pressed }) => [s.info, { opacity: pressed ? 0.85 : 1 }]}>
    <View style={s.infoIcon}><Ionicons name={icon} size={22} color={colors.primary} /></View>
    <View style={{ flex: 1 }}>
      <Text style={type.small}>{label}</Text>
      <Text style={type.h3}>{value}</Text>
    </View>
    <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
  </Pressable>
);

const s = StyleSheet.create({
  hero: { backgroundColor: colors.primary, paddingHorizontal: space.md, paddingTop: space.md, paddingBottom: space.xl, borderBottomLeftRadius: radius.lg, borderBottomRightRadius: radius.lg, overflow: 'hidden' },
  badge: { flexDirection: 'row', alignItems: 'center', gap: 4, alignSelf: 'flex-start', backgroundColor: colors.accent, borderRadius: radius.pill, paddingHorizontal: 12, paddingVertical: 6, marginBottom: space.md },
  badgeText: { fontSize: 14, fontWeight: '700', color: colors.primaryDark },
  btn: { minHeight: MIN_TOUCH + 4, borderRadius: radius.pill, paddingHorizontal: space.lg, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: space.sm, marginBottom: space.sm },
  pill: { flexDirection: 'row', alignItems: 'center', gap: space.sm, backgroundColor: colors.accent, borderRadius: radius.pill, paddingHorizontal: space.md, minHeight: MIN_TOUCH },
  cat: { backgroundColor: colors.surface, borderRadius: radius.md, padding: space.md, marginBottom: space.sm, ...shadow },
  tile: { width: 56, height: 56, borderRadius: radius.md, alignItems: 'center', justifyContent: 'center' },
  info: { flexDirection: 'row', alignItems: 'center', gap: space.md, minHeight: 68, backgroundColor: colors.surface, borderRadius: radius.md, padding: space.md, marginBottom: space.sm, ...shadow },
  infoIcon: { width: 44, height: 44, borderRadius: 22, backgroundColor: colors.bg, alignItems: 'center', justifyContent: 'center' },
  fab: { position: 'absolute', right: space.md, bottom: space.md, width: 58, height: 58, borderRadius: 29, backgroundColor: colors.whatsapp, alignItems: 'center', justifyContent: 'center', ...shadow },
});