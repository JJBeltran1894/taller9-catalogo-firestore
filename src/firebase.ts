import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBc5ENqsrPLYTAcbVLwJqQhGDvF3cBxbWs",
  authDomain: "bdd-avanzadas-nosql.firebaseapp.com",
  projectId: "bdd-avanzadas-nosql",
  storageBucket: "bdd-avanzadas-nosql.firebasestorage.app",
  messagingSenderId: "396334365549",
  appId: "1:396334365549:web:5269d7510000f6cb4a7864",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const db = getFirestore(app);
export { db };
