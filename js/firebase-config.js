// js/firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-storage.js";

const firebaseConfig = {
  apiKey: "AIzaSyB0uycI169UF28ZDvfxxkAx_3M9GHna2VU",
  authDomain: "local-food-stop.firebaseapp.com",
  databaseURL: "https://local-food-stop-default-rtdb.firebaseio.com",
  projectId: "local-food-stop",
  storageBucket: "local-food-stop.firebasestorage.app",
  messagingSenderId: "958081753402",
  appId: "1:958081753402:web:a24887b9d050c04c377003",
  measurementId: "G-9MNPG6ZC6W",
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);
const storage = getStorage(app);

export { app, db, auth, storage, firebaseConfig };
