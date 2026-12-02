// lib/firebase.ts
import { initializeApp, type FirebaseApp } from "firebase/app";
import { getDatabase, ref, push, type Database } from "firebase/database";
import { getStorage, ref as storageRef, uploadBytes, getDownloadURL, type FirebaseStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "",
  databaseURL: import.meta.env.VITE_FIREBASE_DATABASE_URL || "",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "",
};

let app: FirebaseApp | null = null;
let database: Database | null = null;
let storage: FirebaseStorage | null = null;

if (firebaseConfig.apiKey && firebaseConfig.projectId) {
  try {
    app = initializeApp(firebaseConfig);
    if (firebaseConfig.databaseURL) {
      database = getDatabase(app);
    }
    if (firebaseConfig.storageBucket) {
      storage = getStorage(app);
    }
  } catch (error) {
    console.warn("Firebase initialization skipped:", error);
  }
}

export { database, storage, ref, push, storageRef, uploadBytes, getDownloadURL };