import { useEffect, useState } from 'react';
import { collection, onSnapshot, query, orderBy, addDoc, deleteDoc, doc, serverTimestamp } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage';
import { db, storage } from './firebase';
import { INFO } from './data';

export type Product = { id: string; type: 'varejo' | 'aluguel'; title: string; price: number; imageUrl: string; imagePath: string };
export type Neighborhood = { id: string; name: string; fee: number };

export const brl = (n: number) => 'R$ ' + n.toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+,)/g, '.');
export const waLink = (text: string) => `https://wa.me/${INFO.phone1.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`;

function useCollection<T>(name: string, order: string) {
  const [items, setItems] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  useEffect(() => onSnapshot(
    query(collection(db, name), orderBy(order)),
    (snap) => { setItems(snap.docs.map((d) => ({ id: d.id, ...d.data() }) as T)); setLoading(false); },
    () => { setError(true); setLoading(false); },
  ), [name, order]);
  return { items, loading, error };
}

export const useProducts = (type?: Product['type']) => {
  const r = useCollection<Product>('products', 'createdAt');
  return { ...r, items: type ? r.items.filter((p) => p.type === type) : r.items };
};
export const useNeighborhoods = () => useCollection<Neighborhood>('neighborhoods', 'name');

// ---- ações do administrador (as regras do Firebase bloqueiam quem não é admin) ----
export async function addProduct(d: { type: Product['type']; title: string; price: number; uri: string }) {
  const blob = await (await fetch(d.uri)).blob();
  const imagePath = `products/${Date.now()}.jpg`;
  const r = ref(storage, imagePath);
  await uploadBytes(r, blob);
  const imageUrl = await getDownloadURL(r);
  await addDoc(collection(db, 'products'), { type: d.type, title: d.title, price: d.price, imageUrl, imagePath, createdAt: serverTimestamp() });
}
export async function removeProduct(p: Product) {
  await deleteDoc(doc(db, 'products', p.id));
  try { await deleteObject(ref(storage, p.imagePath)); } catch {}
}
export const addNeighborhood = (name: string, fee: number) => addDoc(collection(db, 'neighborhoods'), { name, fee });
export const removeNeighborhood = (id: string) => deleteDoc(doc(db, 'neighborhoods', id));