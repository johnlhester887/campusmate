// firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAOn0XpLA-CTSAfZ7n8HRCHfdLybxRGlEg",
  authDomain: "campusmate-8e5ae.firebaseapp.com",
  projectId: "campusmate-8e5ae",
  storageBucket: "campusmate-8e5ae.firebasestorage.app",
  messagingSenderId: "877348724138",
  appId: "1:877348724138:web:96d072995c2d58a2ad5fd3"
}


// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;