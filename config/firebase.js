import admin from 'firebase-admin';
import fs from 'fs';
import dotenv from 'dotenv';
dotenv.config();

export function initFirebase() {
  try {
    const serviceAccountPath = process.env.SERVICE_ACCOUNT_PATH || './serviceAccountKey.json';
    if (!fs.existsSync(serviceAccountPath)) {
      console.warn('Warning: service account JSON no encontrado en', serviceAccountPath);
      console.warn('Colocá el archivo JSON con la clave de Firebase y reiniciá la app.');
      return;
    }
    const serviceAccount = JSON.parse(fs.readFileSync(serviceAccountPath, 'utf8'));
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
      databaseURL: process.env.FIREBASE_DATABASE_URL || undefined,
    });
    console.log('Firebase inicializado correctamente.');
  } catch (err) {
    console.error('Error inicializando Firebase:', err);
  }
}

export const firestore = () => admin.firestore();
