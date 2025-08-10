
import { initializeApp,getApp, getApps } from "firebase/app";
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyBTA544Q_vn3pi6hG7CYrXG2TTimePImS4",
  authDomain: "prepwise-588be.firebaseapp.com",
  projectId: "prepwise-588be",
  storageBucket: "prepwise-588be.firebasestorage.app",
  messagingSenderId: "260539180998",
  appId: "1:260539180998:web:f9321a77009865ead074c7",
  measurementId: "G-NB50KXX9G1"
};

// Initialize Firebase
const app = !getApps.length ? initializeApp(firebaseConfig) : getApp();
export const auth = getAuth(app);
export const db = getFirestore(app)