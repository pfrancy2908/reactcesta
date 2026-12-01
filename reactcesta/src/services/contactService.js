import { firebaseEnabled, saveContactMessage } from './firebase';

export async function persistContactForm(formData) {
  const result = await saveContactMessage(formData);
  return {
    ...result,
    label: firebaseEnabled ? 'Firebase Firestore' : 'modo demostración local',
  };
}
