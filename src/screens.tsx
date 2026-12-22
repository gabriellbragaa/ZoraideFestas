import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { Screen, Body, Hero, SectionTitle, P, Button, Pill, HScroll, CategoryCard, InfoRow, open } from './components';
import { ProductGrid, RentalModal } from './shop';
import { AdminModal } from './admin';
import { useProducts, Product, brl, waLink } from './store';
import { colors, space, type } from './theme';
import { INFO, HIGHLIGHTS, CATEGORIES, COLORS } from './data';

export type TabParamList = { Início: undefined; Produtos: undefined; Aluguel: undefined; Contato: undefined };

export const Home = ({ navigation }: BottomTabScreenProps<TabParamList, 'Início'>) => (
  <Screen>
    <Hero badge="Fortaleza/CE" title="Sua festa começa aqui" subtitle="Varejo e aluguéis de artigos para festa, com entrega em Fortaleza e região.">
      <Button variant="whatsapp" icon="logo-whatsapp" label="Falar no WhatsApp" hint="Abre o WhatsApp" onPress={() => open(INFO.whatsapp)} />
      <Button variant="light" icon="location" label="Como chegar" hint="Abre o aplicativo de mapas" onPress={() => open(INFO.maps)} />
    </Hero>
    <View accessibilityRole="list"><HScroll>{HIGHLIGHTS.map((h) => <Pill key={h.text} icon={h.icon} text={h.text} />)}</HScroll></View>
    <Body>
      <SectionTitle>O que você encontra</SectionTitle>
      <View style={s.grid}>{CATEGORIES.map((c) => <CategoryCard key={c.id} c={c} />)}</View>
      <Button label="Ver produtos à venda" onPress={() => navigation.navigate('Produtos')} />
      <Button label="Alugar mesas e cadeiras" onPress={() => navigation.navigate('Aluguel')} />
      <SectionTitle>Visite a loja</SectionTitle>
      <InfoRow icon="location" label="Endereço" value={`${INFO.address}, ${INFO.city}`} url={INFO.maps} />
      <InfoRow icon="time" label="Atendimento" value={INFO.hours} url={INFO.maps} />
    </Body>
  </Screen>
);

export const Produtos = () => {
  const { items, loading, error } = useProducts('varejo');
  const ask = (p: Product) => open(waLink(`Olá! Tenho interesse em *${p.title}* (${brl(p.price)}). Ainda está disponível?`));
  return (
    <Screen>
      <Body>
        <Text accessibilityRole="header" style={[type.h1, { marginBottom: space.md }]}>Produtos</Text>
        <ProductGrid items={items} loading={loading} error={error} cta="Pedir" onPress={ask} empty="Em breve, novos produtos por aqui." />
        <SectionTitle>Peça a cor pelo nome</SectionTitle>
        <P>Escolha pelo nome e o pedido sai certo.</P>
        <View style={s.grid}>
          {COLORS.map(([name, hex]) => (
            <View key={name} style={s.swatchBox} accessible accessibilityLabel={`Cor ${name}`}>
              <View style={[s.swatch, { backgroundColor: hex }]} importantForAccessibility="no-hide-descendants" accessibilityElementsHidden />
              <Text style={[type.small, { flex: 1, color: colors.text }]}>{name}</Text>
            </View>
          ))}
        </View>
      </Body>
    </Screen>
  );
};

export const Aluguel = () => {
  const { items, loading, error } = useProducts('aluguel');
  const [sel, setSel] = useState<Product | null>(null);
  return (
    <Screen>
      <Hero title="Aluguel de mesas e cadeiras" subtitle="Escolha o conjunto, informe a data e o bairro e veja o valor final na hora." />
      <Body>
        <SectionTitle>Conjuntos disponíveis</SectionTitle>
        <ProductGrid items={items} loading={loading} error={error} cta="Alugar" onPress={setSel} empty="Em breve, os conjuntos disponíveis para aluguel." />
      </Body>
      <RentalModal key={sel?.id} product={sel} onClose={() => setSel(null)} />
    </Screen>
  );
};

export const Contato = () => {
  const [admin, setAdmin] = useState(false);
  return (
    <Screen fab={false}>
      <Body>
        <Text accessibilityRole="header" style={[type.h1, { marginBottom: space.md }]}>Contato</Text>
        <Button variant="whatsapp" icon="logo-whatsapp" label="Falar no WhatsApp" onPress={() => open(INFO.whatsapp)} />
        <View style={{ height: space.sm }} />
        <InfoRow icon="call" label="Telefone" value={INFO.phone1Label} url={`tel:${INFO.phone1}`} />
        <InfoRow icon="call" label="Telefone" value={INFO.phone2Label} url={`tel:${INFO.phone2}`} />
        {INFO.email ? <InfoRow icon="mail" label="E-mail" value={INFO.email} url={`mailto:${INFO.email}`} /> : null}
        <InfoRow icon="logo-instagram" label="Instagram" value="@zoraidefestas" url={INFO.instagram} />
        <InfoRow icon="location" label="Endereço" value={`${INFO.address}, ${INFO.city}`} url={INFO.maps} />
        <InfoRow icon="time" label="Atendimento" value={INFO.hours} url={INFO.maps} />
        <Pressable onPress={() => setAdmin(true)} accessibilityRole="button" accessibilityLabel="Área do administrador" style={s.adminLink}>
          <Text style={[type.small, { textDecorationLine: 'underline' }]}>Área do administrador</Text>
        </Pressable>
      </Body>
      <AdminModal visible={admin} onClose={() => setAdmin(false)} />
    </Screen>
  );
};

const s = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  swatchBox: { width: '48%', flexDirection: 'row', alignItems: 'center', gap: space.sm, minHeight: 48 },
  swatch: { width: 32, height: 32, borderRadius: 16, borderWidth: 1, borderColor: colors.border },
  adminLink: { minHeight: 48, alignItems: 'center', justifyContent: 'center', marginTop: space.lg },
});