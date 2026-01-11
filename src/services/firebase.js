import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyB0iF6uM-zCI7LKZVih105OyJzU5tPn1TI",
  authDomain: "ecommerce-72351.firebaseapp.com",
  projectId: "ecommerce-72351",
  storageBucket: "ecommerce-72351.firebasestorage.app",
  messagingSenderId: "706261478850",
  appId: "1:706261478850:web:dda484accc9bdccafffa5b"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
