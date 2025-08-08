// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBDtrlcM7tXZA7vHjOHi3QUU1_BZ9gYb_I",
  authDomain: "gamified-codelearning.firebaseapp.com",
  projectId: "gamified-codelearning",
  storageBucket: "gamified-codelearning.firebasestorage.app",
  messagingSenderId: "686512031991",
  appId: "1:686512031991:web:846997c934e8493c422bf2",
  measurementId: "G-LVWGK8FBPY"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

// Configure Google Auth Provider
export const googleProvider = new GoogleAuthProvider();
googleProvider.addScope('profile');
googleProvider.addScope('email');
googleProvider.setCustomParameters({
  prompt: 'select_account'
});

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);

export default app;