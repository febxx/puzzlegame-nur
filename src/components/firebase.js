// src/components/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCEpDXYSsMY1cf9n57iIL28XBXdY1hYE-Q",
  authDomain: "puzzle-number-66ad0.firebaseapp.com",
  projectId: "puzzle-number-66ad0",
  storageBucket: "puzzle-number-66ad0.firebasestorage.app",
  messagingSenderId: "326817849198",
  appId: "1:326817849198:web:5bea759bc9566edcf0eb7f",
  measurementId: "G-N56F04S4R6"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };
