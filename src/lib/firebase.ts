import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAkVpiK6kGEpSjQySjdbJDiKknFwpSppVQ",
  authDomain: "motorhome-8a1e9.firebaseapp.com",
  projectId: "motorhome-8a1e9",
  storageBucket: "motorhome-8a1e9.firebasestorage.app",
  messagingSenderId: "1000417630117",
  appId: "1:1000417630117:web:2de89c1652fe067adefa4c",
  measurementId: "G-VWJMP0S3S4"
};

export const firebaseApp = getApps().length ? getApp() : initializeApp(firebaseConfig);
export const auth = getAuth(firebaseApp);
export const db = getFirestore(firebaseApp);
