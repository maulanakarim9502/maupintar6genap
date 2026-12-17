import { getApp, getApps, initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth';
import firebaseConfig from '../../firebase-applet-config.json';

const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
const auth = getAuth(app);

export interface GoogleTeacherSignInResult {
  email: string;
  displayName: string;
  idToken: string;
}

export async function signInTeacherWithGooglePopup(): Promise<GoogleTeacherSignInResult> {
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });

  const credential = await signInWithPopup(auth, provider);
  const user = credential.user;
  const idToken = await user.getIdToken();

  return {
    email: (user.email || '').trim().toLowerCase(),
    displayName: user.displayName || 'Guru',
    idToken,
  };
}

export async function signOutFirebaseTeacher(): Promise<void> {
  try {
    if (auth.currentUser) {
      await signOut(auth);
    }
  } catch {
    // Ignore sign-out errors when already signed out
  }
}
