import React, { useState } from 'react';
import { Modal, View, Text, TextInput, Pressable, Image, ScrollView, StyleSheet, KeyboardAvoidingView, Platform, ActivityIndicator, TextInputProps } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Button, open } from './components';
import { colors, space, radius, type, shadow } from './theme';
import { Product, useNeighborhoods, Neighborhood, brl, waLink } from './store';

export const Field = ({ label, ...props }: { label: string } & TextInputProps) => (
  <View style={{ marginBottom: space.md }}>
    <Text style={[type.h3, { marginBottom: 6 }]}>{label}</Text>
    <TextInput accessibilityLabel={label} placeholderTextColor="#8A7080" style={s.input} {...props} />
  </View>
);

export const ProductCard = ({ p, cta, onPress }: { p: Product; cta: string; onPress: () => void }) => (
  <View style={s.card}>
    <Image source={{ uri: p.imageUrl }} accessibilityLabel={`Foto de ${p.title}`} style={s.img} resizeMode="cover" />
    <Text style={[type.h3, { marginTop: space.sm }]} numberOfLines={2}>{p.title}</Text>
    <Text style={s.price}>{brl(p.price)}{p.type === 'aluguel' ? ' por conjunto' : ''}</Text>
    <Button label={cta} onPress={onPress} />
  </View>
);

export const ProductGrid = ({ items, loading, error, cta, onPress, empty }: {
  items: Product[]; loading: boolean; error: boolean; cta: string; onPress: (p: Product) => void; empty: string;
}) => {
  if (loading) return <ActivityIndicator size="large" color={colors.primary} accessibilityLabel="Carregando" style={{ margin: space.lg }} />;
  if (error) return <Text style={type.body} accessibilityLiveRegion="polite">Não foi possível carregar agora. Verifique sua conexão e tente de novo.</Text>;
  if (!items.length) return <Text style={type.body}>{empty}</Text>;
  return <View style={s.grid}>{items.map((p) => <ProductCard key={p.id} p={p} cta={cta} onPress={() => onPress(p)} />)}</View>;
};

const maskDate = (t: string) => {
  const d = t.replace(/\D/g, '').slice(0, 8);
  return d.length > 4 ? `${d.slice(0, 2)}/${d.slice(2, 4)}/${d.slice(4)}` : d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d;
};
const validDate = (t: string) => {
  const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(t);
  if (!m) return false;
  const [d, mo, y] = m.slice(1).map(Number);
  const dt = new Date(y, mo - 1, d);
  const today = new Date(); today.setHours(0, 0, 0, 0);
  return dt.getMonth() === mo - 1 && dt.getDate() === d && dt >= today;
};

export const RentalModal = ({ product, onClose }: { product: Product | null; onClose: () => void }) => {
  const { items: hoods, loading } = useNeighborhoods();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [qty, setQty] = useState(1);
  const [hood, setHood] = useState<Neighborhood | null>(null);
  const [street, setStreet] = useState('');
  const [date, setDate] = useState('');
  const [err, setErr] = useState('');
  if (!product) return null;

  const total = product.price * qty + (hood?.fee ?? 0);

  const send = () => {
    if (name.trim().length < 3) return setErr('Informe o nome do contratante.');
    if (phone.replace(/\D/g, '').length < 10) return setErr('Informe um telefone com DDD.');
    if (!hood) return setErr('Escolha o bairro de entrega.');
    if (!street.trim()) return setErr('Informe a rua e o número.');
    if (!validDate(date)) return setErr('Informe uma data válida a partir de hoje, no formato DD/MM/AAAA.');
    setErr('');
    open(waLink([
      `Olá! Quero fazer um pedido de aluguel: *${product.title}*`, '',
      `*Contratante:* ${name.trim()}`,
      `*Telefone:* ${phone.trim()}`,
      `*Quantidade:* ${qty} conjunto(s)`,
      `*Endereço:* ${street.trim()} — ${hood.name}, Fortaleza/CE`,
      `*Data do aluguel:* ${date}`, '',
      `${qty} x ${brl(product.price)} = ${brl(product.price * qty)}`,
      `Entrega (${hood.name}): ${brl(hood.fee)}`,
      `*Total: ${brl(total)}*`,
    ].join('\n')));
    onClose();
  };

  return (
    <Modal visible animationType="slide" onRequestClose={onClose}>
      <SafeAreaView style={{ flex: 1, backgroundColor: colors.bg }}>
        <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <ScrollView contentContainerStyle={{ padding: space.md, paddingBottom: space.xl * 2 }} keyboardShouldPersistTaps="handled">
            <View style={s.head}>
              <Text accessibilityRole="header" style={[type.h1, { flex: 1 }]}>Fazer pedido</Text>
              <Pressable onPress={onClose} accessibilityRole="button" accessibilityLabel="Fechar" style={s.close}>
                <Ionicons name="close" size={26} color={colors.text} />
              </Pressable>
            </View>
            <Text style={type.h3}>{product.title}</Text>
            <Text style={[s.price, { marginBottom: space.md }]}>{brl(product.price)} por conjunto</Text>

            <Field label="Nome do contratante" value={name} onChangeText={setName} autoCapitalize="words" textContentType="name" />
            <Field label="Telefone com DDD" value={phone} onChangeText={setPhone} keyboardType="phone-pad" textContentType="telephoneNumber" />

            <Text style={[type.h3, { marginBottom: 6 }]}>Quantidade de conjuntos</Text>
            <View style={s.stepper}>
              <Pressable accessibilityRole="button" accessibilityLabel="Diminuir quantidade" onPress={() => setQty((q) => Math.max(1, q - 1))} style={s.step}>
                <Ionicons name="remove" size={24} color={colors.primary} />
              </Pressable>
              <Text accessibilityLiveRegion="polite" accessibilityLabel={`${qty} conjuntos`} style={[type.h2, { minWidth: 40, textAlign: 'center' }]}>{qty}</Text>
              <Pressable accessibilityRole="button" accessibilityLabel="Aumentar quantidade" onPress={() => setQty((q) => q + 1)} style={s.step}>
                <Ionicons name="add" size={24} color={colors.primary} />
              </Pressable>
            </View>

            <Text style={[type.h3, { marginTop: space.md, marginBottom: 6 }]}>Bairro de entrega</Text>
            {loading ? <ActivityIndicator color={colors.primary} /> : !hoods.length ? (
              <Text style={[type.body, { marginBottom: space.md }]}>Ainda não há bairros cadastrados. Fale com a gente pelo WhatsApp.</Text>
            ) : (
              <View style={s.chips} accessibilityRole="radiogroup">
                {hoods.map((h) => {
                  const on = hood?.id === h.id;
                  return (
                    <Pressable key={h.id} onPress={() => setHood(h)} accessibilityRole="radio" accessibilityState={{ selected: on }}
                      accessibilityLabel={`${h.name}, entrega ${brl(h.fee)}`} style={[s.chip, on && { backgroundColor: colors.primary, borderColor: colors.primary }]}>
                      <Text style={[type.h3, { fontSize: 15 }, on && { color: '#fff' }]}>{h.name} · {brl(h.fee)}</Text>
                    </Pressable>
                  );
                })}
              </View>
            )}
            <Text style={[type.small, { marginBottom: space.md }]}>Atendemos apenas os bairros da lista, os mais próximos da loja.</Text>

            <Field label="Rua e número" value={street} onChangeText={setStreet} textContentType="streetAddressLine1" />
            <Field label="Data do aluguel (DD/MM/AAAA)" value={date} onChangeText={(t) => setDate(maskDate(t))} keyboardType="number-pad" placeholder="25/12/2026" maxLength={10} />

            <View style={s.total} accessible accessibilityLabel={`Valor final ${brl(total)}`}>
              <Text style={type.small}>{qty} x {brl(product.price)} + entrega {brl(hood?.fee ?? 0)}</Text>
              <Text style={[type.h1, { color: colors.primary }]}>{brl(total)}</Text>
            </View>

            {err ? <Text accessibilityLiveRegion="assertive" style={s.err}>{err}</Text> : null}
            <Button variant="whatsapp" icon="logo-whatsapp" label="Enviar pedido pelo WhatsApp" onPress={send} />
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </Modal>
  );
};

export const s = StyleSheet.create({
  input: { minHeight: 52, borderWidth: 1.5, borderColor: '#B98CA5', borderRadius: radius.sm, backgroundColor: colors.surface, paddingHorizontal: space.md, fontSize: 16, color: colors.text },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  card: { width: '48.5%', backgroundColor: colors.surface, borderRadius: radius.md, padding: 10, marginBottom: space.sm, ...shadow },
  img: { width: '100%', aspectRatio: 4 / 3, borderRadius: radius.sm, backgroundColor: colors.border },
  price: { fontSize: 18, fontWeight: '800', color: colors.primary, marginVertical: 4 },
  head: { flexDirection: 'row', alignItems: 'center', marginBottom: space.md },
  close: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center' },
  stepper: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
  step: { width: 48, height: 48, borderRadius: 24, borderWidth: 2, borderColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm, marginBottom: space.sm },
  chip: { minHeight: 48, justifyContent: 'center', paddingHorizontal: space.md, borderRadius: radius.pill, borderWidth: 1.5, borderColor: colors.border, backgroundColor: colors.surface },
  total: { backgroundColor: colors.accent, borderRadius: radius.md, padding: space.md, marginVertical: space.md },
  err: { color: '#B00020', fontWeight: '700', fontSize: 15, marginBottom: space.md },
});
