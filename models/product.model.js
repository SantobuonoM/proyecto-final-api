import { firestore } from '../config/firebase.js';

const COLLECTION = 'products';

export async function getAll() {
  const db = firestore();
  if (!db) throw Object.assign(new Error('Firestore no inicializado'), { status: 500 });
  const snap = await db.collection(COLLECTION).get();
  const results = [];
  snap.forEach(doc => {
    results.push({ id: doc.id, ...doc.data() });
  });
  return results;
}

export async function getById(id) {
  const db = firestore();
  if (!db) throw Object.assign(new Error('Firestore no inicializado'), { status: 500 });
  const doc = await db.collection(COLLECTION).doc(id).get();
  if (!doc.exists) return null;
  return { id: doc.id, ...doc.data() };
}

export async function create(data) {
  const db = firestore();
  if (!db) throw Object.assign(new Error('Firestore no inicializado'), { status: 500 });
  const ref = await db.collection(COLLECTION).add({
    name: data.name,
    description: data.description || '',
    price: Number(data.price) || 0,
    createdAt: new Date()
  });
  const created = await ref.get();
  return { id: ref.id, ...created.data() };
}

export async function remove(id) {
  const db = firestore();
  if (!db) throw Object.assign(new Error('Firestore no inicializado'), { status: 500 });
  await db.collection(COLLECTION).doc(id).delete();
  return true;
}
