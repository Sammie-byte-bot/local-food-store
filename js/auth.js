import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
  onAuthStateChanged,
  updateProfile,
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {
  doc,
  setDoc,
  serverTimestamp,
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { auth, db } from "./firebase-config.js";

const googleProvider = new GoogleAuthProvider();
export function watchAuth(cb) {
  return onAuthStateChanged(auth, cb);
}
export async function signUp(email, password, displayName = "") {
  try {
    const c = await createUserWithEmailAndPassword(auth, email, password);
    if (displayName) await updateProfile(c.user, { displayName });
    await setDoc(doc(db, "users", c.user.uid), {
      uid: c.user.uid,
      email,
      displayName,
      createdAt: serverTimestamp(),
    });
    return { success: true, user: c.user };
  } catch (e) {
    return { success: false, error: e.message };
  }
}
export async function signIn(email, password) {
  try {
    const c = await signInWithEmailAndPassword(auth, email, password);
    return { success: true, user: c.user };
  } catch (e) {
    return { success: false, error: e.message };
  }
}
export async function signInWithGoogle() {
  try {
    const c = await signInWithPopup(auth, googleProvider);
    return { success: true, user: c.user };
  } catch (e) {
    return { success: false, error: e.message };
  }
}
export async function logOut() {
  try {
    await signOut(auth);
    return { success: true };
  } catch (e) {
    return { success: false, error: e.message };
  }
}
