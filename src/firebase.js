// Fichier : src/firebase.js

import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBXOf4hboVBLjgnZgHiNDe6H4Ct8mW3-bo",
  authDomain: "ai-gallery-12b0e.firebaseapp.com",
  projectId: "ai-gallery-12b0e",
  storageBucket: "ai-gallery-12b0e.firebasestorage.app",
  messagingSenderId: "322346541455",
  appId: "1:322346541455:web:964dee8af0e00af4a66bfa",
};
// Initialiser Firebase
const app = initializeApp(firebaseConfig);

// Exporter le service de base de données Firestore
export const db = getFirestore(app);
