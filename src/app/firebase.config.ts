import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

export const firebaseConfig = {
  apiKey: "AIzaSyAz3TeSeOJ6blw2kqPzQf1Yy6TNj-9HYOw",
  authDomain: "budgetflow-8b7d6.firebaseapp.com",
  projectId: "budgetflow-8b7d6",
  storageBucket: "budgetflow-8b7d6.firebasestorage.app",
  messagingSenderId: "918504846993",
  appId: "1:918504846993:web:17befb9089d07c62083130"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

console.log