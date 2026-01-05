import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore, enableIndexedDbPersistence } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyClQ7BRMFx9OVIAla-OmyzraqmYOS1WmSg",
  authDomain: "selling-web-89214.firebaseapp.com",
  projectId: "selling-web-89214",
  storageBucket: "selling-web-89214.firebasestorage.app",
  messagingSenderId: "993389280138",
  appId: "1:993389280138:web:ceac8c226bf54d9dee6673",
  measurementId: "G-65Z8Y9BGE9"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

// Enable offline persistence
enableIndexedDbPersistence(db).catch((err) => {
  if (err.code === 'failed-precondition') {
    console.log('Multiple tabs open, persistence can only be enabled in one tab at a time.');
  } else if (err.code === 'unimplemented') {
    console.log('The current browser does not support persistence.');
  }
});
