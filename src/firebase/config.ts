// src/firebase/config.ts
import { initializeApp, FirebaseApp } from "firebase/app";
import { getAuth, Auth } from "firebase/auth";
import { getFirestore, Firestore } from "firebase/firestore";
import { getStorage, FirebaseStorage } from "firebase/storage";

// 🔹 Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB_xXcnsjgzXziMrnVCuLH8I0TwWQq4Ygg",
  authDomain: "restaurantapp-bfd91.firebaseapp.com",
  projectId: "restaurantapp-bfd91",
  storageBucket: "restaurantapp-bfd91.appspot.com",
  messagingSenderId: "1019267518146",
  appId: "1:1019267518146:web:a21cdc397238b42419755b",
  measurementId: "G-K73MRV5RYR"
};

// 🔹 Initialize Firebase app
export const app: FirebaseApp = initializeApp(firebaseConfig);

// 🔹 Firebase services
export const auth: Auth = getAuth(app);
export const db: Firestore = getFirestore(app);
export const storage: FirebaseStorage = getStorage(app);
