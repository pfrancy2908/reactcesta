import { getApp, getApps, initializeApp } from 'firebase/app';
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { getFirestore, addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { getDownloadURL, getStorage, ref, uploadBytes } from 'firebase/storage';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

export const firebaseEnabled = Object.values(firebaseConfig).every(Boolean);
const app = firebaseEnabled ? (getApps().length ? getApp() : initializeApp(firebaseConfig)) : null;
export const auth = app ? getAuth(app) : null;
export const db = app ? getFirestore(app) : null;
export const storage = app ? getStorage(app) : null;

export async function registerUser(email, password) {
  if (!auth) throw new Error('Firebase Auth no está configurado todavía.');
  return createUserWithEmailAndPassword(auth, email, password);
}

export async function loginUser(email, password) {
  if (!auth) throw new Error('Firebase Auth no está configurado todavía.');
  return signInWithEmailAndPassword(auth, email, password);
}

export async function logoutUser() {
  if (auth) await signOut(auth);
}

export async function saveContactMessage({ name, email, message, imageFile }) {
  let imageUrl = '';

  if (firebaseEnabled && !auth?.currentUser) {
    throw new Error('Inicia sesión antes de enviar un mensaje cuando Firebase está activo.');
  }

  if (storage && imageFile) {
    const fileRef = ref(storage, `contactos/${Date.now()}-${imageFile.name}`);
    const snapshot = await uploadBytes(fileRef, imageFile);
    imageUrl = await getDownloadURL(snapshot.ref);
  }

  if (db) {
    await addDoc(collection(db, 'contact_messages'), {
      name,
      email,
      message,
      imageUrl,
      createdAt: serverTimestamp(),
    });
    return { mode: 'firebase', imageUrl };
  }

  const localMessages = JSON.parse(localStorage.getItem('reactcesta-contactos') || '[]');
  localMessages.push({ name, email, message, imageUrl, createdAt: new Date().toISOString() });
  localStorage.setItem('reactcesta-contactos', JSON.stringify(localMessages));
  return { mode: 'demo', imageUrl };
}
