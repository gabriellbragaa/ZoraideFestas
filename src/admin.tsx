import React, { useEffect, useState } from 'react';
import { Modal, View, Text, Pressable, Image, ScrollView, Alert, StyleSheet, KeyboardAvoidingView, Platform, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { onAuthStateChanged, signInWithEmailAndPassword, signOut, User } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from './firebase';
import { Button, SectionTitle } from './components';
import { Field, s as shop } from './shop';
import { colors, space, radius, type } from './theme';
import { Product, useProducts, useNeighborhoods, addProduct, removeProduct, addNeighborhood, removeNeighborhood, brl } from './store';

const num = (t: string) => Number(t.trim().replace(',', '.'));
const confirm = (msg: string, ok: () => void) =>
  Alert.alert('Confirmar', msg, [{ text: 'Cancelar', style: 'cancel' }, { text: 'Excluir', style: 'destructive', onPress: ok }]);

const Login = () => {
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [err, setErr] = useState('');
  const go = async () => {
    try { await signInWithEmailAndPassword(auth, email.trim(), pass); setErr(''); }
    catch { setErr('E-mail ou senha incorretos.'); }
  };
  return (
    <>
      <Field label="E-mail" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" />
      <Field label="Senha" value={pass} onChangeText={setPass} secureTextEntry />
      {err ? <Text accessibilityLiveRegion="assertive" style={shop.err}>{err}</Text> : null}
      <Button label="Entrar" onPress={go} />
    </>
  );
};

const Panel = () => {
  const [kind, setKind] = useState<Product['type']>('varejo');
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [uri, setUri] = useState('');
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');
  const [hName, setHName] = useState('');
  const [hFee, setHFee] = useState('');
  const { items: products } = useProducts();
  const { items: hoods } = useNeighborhoods();

  const pick = async () => {
    const r = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], allowsEditing: true, aspect: [4, 3], quality: 0.6 });
    if (!r.canceled) setUri(r.assets[0].uri);
  };
  const save = async () => {
    if (!title.trim() || !(num(price) > 0) || !uri) return setMsg('Preencha o nome, um preço válido (ex.: 49,90) e escolha a foto.');
    setBusy(true); setMsg('');
    try {
      await addProduct({ type: kind, title: title.trim(), price: num(price), uri });
      setTitle(''); setPrice(''); setUri(''); setMsg('Produto publicado!');
    } catch { setMsg('Não foi possível salvar. Confira a internet e as regras do Firebase.'); }
    setBusy(false);
  };
  const addHood = async () => {
    if (!hName.trim() || isNaN(num(hFee || '0'))) return;
    try { await addNeighborhood(hName.trim(), num(hFee || '0')); setHName(''); setHFee(''); } catch { setMsg('Erro ao salvar o bairro.'); }
  };

  return (
    <>
      <SectionTitle>Novo produto</SectionTitle>
      <View style={a.seg} accessibilityRole="radiogroup">
        {([['varejo', 'Varejo'], ['aluguel', 'Aluguel (mesas e cadeiras)']] as const).map(([k, l]) => (
          <Pressable key={k} onPress={() => setKind(k)} accessibilityRole="radio" accessibilityState={{ selected: kind === k }}
            style={[a.segBtn, kind === k && { backgroundColor: colors.primary }]}>
            <Text style={[type.h3, { fontSize: 14, textAlign: 'center' }, kind === k && { color: '#fff' }]}>{l}</Text>
          </Pressable>
        ))}
      </View>
      <Field label="Nome do produto" value={title} onChangeText={setTitle} placeholder={kind === 'aluguel' ? 'Conjunto mesa + 4 cadeiras' : 'Nome do produto'} />
      <Field label={kind === 'aluguel' ? 'Preço por conjunto (R$)' : 'Preço (R$)'} value={price} onChangeText={setPrice} keyboardType="decimal-pad" placeholder="49,90" />
      {uri ? <Image source={{ uri }} accessibilityLabel="Foto escolhida" style={[shop.img, { marginBottom: space.sm }]} /> : null}
      <Button label={uri ? 'Trocar foto' : 'Escolher foto'} icon="image" onPress={pick} />
      <Button label={busy ? 'Salvando...' : 'Publicar produto'} icon="cloud-upload" onPress={busy ? () => {} : save} />
      {msg ? <Text accessibilityLiveRegion="polite" style={[type.h3, { marginTop: space.sm }]}>{msg}</Text> : null}

      <SectionTitle>Bairros atendidos (aluguel)</SectionTitle>
      <Field label="Nome do bairro" value={hName} onChangeText={setHName} />
      <Field label="Taxa de entrega (R$)" value={hFee} onChangeText={setHFee} keyboardType="decimal-pad" placeholder="10,00" />
      <Button label="Adicionar bairro" icon="add" onPress={addHood} />
      {hoods.map((h) => (
        <Row key={h.id} text={`${h.name} · ${brl(h.fee)}`} onDelete={() => confirm(`Excluir o bairro ${h.name}?`, () => removeNeighborhood(h.id))} />
      ))}

      <SectionTitle>Produtos cadastrados</SectionTitle>
      {products.map((p) => (
        <Row key={p.id} text={`${p.type === 'aluguel' ? '[Aluguel] ' : ''}${p.title} · ${brl(p.price)}`} onDelete={() => confirm(`Excluir ${p.title}?`, () => removeProduct(p))} />
      ))}
      <View style={{ height: space.md }} />
      <Button label="Sair da conta" onPress={() => signOut(auth)} />
    </>
  );
};

const Row = ({ text, onDelete }: { text: string; onDelete: () => void }) => (
  <View style={a.row}>
    <Text style={[type.body, { flex: 1, color: colors.text }]}>{text}</Text>
    <Pressable onPress={onDelete} accessibilityRole="button" accessibilityLabel={`Excluir ${text}`} style={a.del}>
      <Ionicons name="trash" size={22} color="#B00020" />
    </Pressable>
  </View>
);

export const AdminModal = ({ visible, onClose }: { visible: boolean; onClose: () => void }) => {
  const [user, setUser] = useState<User | null>(auth.currentUser);
  const [access, setAccess] = useState<'checking' | 'allowed' | 'denied' | 'error'>(
    auth.currentUser ? 'checking' : 'denied',
  );
  useEffect(() => {
    let requestId = 0;
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      const currentRequest = ++requestId;
      setUser(currentUser);
      if (!currentUser) {
        setAccess('denied');
        return;
      }

      setAccess('checking');
      getDoc(doc(db, 'admins', currentUser.uid)).then(
        (adminDoc) => {
          if (currentRequest === requestId) setAccess(adminDoc.exists() ? 'allowed' : 'denied');
        },
        () => {
          if (currentRequest === requestId) setAccess('error');
        },
      );
    });
    return () => {
      requestId += 1;
      unsubscribe();
    };
  }, []);
  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <SafeAreaView style={{ flex: 1, backgroundColor: colors.bg }}>
        <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <ScrollView contentContainerStyle={{ padding: space.md, paddingBottom: space.xl * 2 }} keyboardShouldPersistTaps="handled">
            <View style={shop.head}>
              <Text accessibilityRole="header" style={[type.h1, { flex: 1 }]}>Administrador</Text>
              <Pressable onPress={onClose} accessibilityRole="button" accessibilityLabel="Fechar" style={shop.close}>
                <Ionicons name="close" size={26} color={colors.text} />
              </Pressable>
            </View>
            {user ? (
              access === 'checking' ? (
                <ActivityIndicator color={colors.primary} accessibilityLabel="Verificando acesso" />
              ) : access === 'allowed' ? (
                <Panel />
              ) : (
                <>
                  <Text accessibilityLiveRegion="polite" style={type.body}>
                    {access === 'error'
                      ? 'Não foi possível verificar seu acesso. Confira sua conexão e tente novamente.'
                      : 'Esta conta ainda não tem permissão de administrador.'}
                  </Text>
                  <View style={{ height: space.md }} />
                  <Button label="Sair da conta" onPress={() => signOut(auth)} />
                </>
              )
            ) : <Login />}
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </Modal>
  );
};

const a = StyleSheet.create({
  seg: { flexDirection: 'row', gap: space.sm, marginBottom: space.md },
  segBtn: { flex: 1, minHeight: 52, justifyContent: 'center', paddingHorizontal: 8, borderRadius: radius.md, borderWidth: 1.5, borderColor: colors.border, backgroundColor: colors.surface },
  row: { flexDirection: 'row', alignItems: 'center', minHeight: 52, borderBottomWidth: 1, borderColor: colors.border },
  del: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center' },
});