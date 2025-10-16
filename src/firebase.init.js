// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCMnigafhZvNMDxEBKc-ROUDXZTUOiAqW8",
  authDomain: "simple-firebase-ccf6e.firebaseapp.com",
  projectId: "simple-firebase-ccf6e",
  storageBucket: "simple-firebase-ccf6e.firebasestorage.app",
  messagingSenderId: "5602870347",
  appId: "1:5602870347:web:309f0ef413b9775bbbb9ce"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);