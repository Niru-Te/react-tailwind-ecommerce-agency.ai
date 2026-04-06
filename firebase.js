
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAY0HG4dumPZWNaevBL1M2m_l0GuU01Phs",
  authDomain: "agency-ai-13e8b.firebaseapp.com",
  projectId: "agency-ai-13e8b",
  storageBucket: "agency-ai-13e8b.firebasestorage.app",
  messagingSenderId: "952403750002",
  appId: "1:952403750002:web:416e58f511db988ce7a6eb",
  measurementId: "G-XXDMPG73FJ"
};


const app = initializeApp(firebaseConfig);
export const auth = getAuth(app)
export const googleProvider = new GoogleAuthProvider(app)