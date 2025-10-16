// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDMlVVDspy_u5EeOQ1T3YRqgR9hEmH6WGQ",
  authDomain: "email-password-auth-a1c0b.firebaseapp.com",
  projectId: "email-password-auth-a1c0b",
  storageBucket: "email-password-auth-a1c0b.firebasestorage.app",
  messagingSenderId: "896607930237",
  appId: "1:896607930237:web:5fa557e30d8ee8259e6e14"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
 export  const auth = getAuth(app);