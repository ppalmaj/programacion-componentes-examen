import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyBtGTbOVQQDofZU04eb0zSFynaKP6D5RJA",
  authDomain: "examenprogcomp.firebaseapp.com",
  projectId: "examenprogcomp",
  storageBucket: "examenprogcomp.firebasestorage.app",
  messagingSenderId: "990086294814",
  appId: "1:990086294814:web:2658fdafef56ac5ba1ed0f"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);

export default app;