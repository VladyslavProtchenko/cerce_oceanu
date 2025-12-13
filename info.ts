// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBcQkjjB12IifTRvCZ8bVrRzC4Ak6dFk_o",
  authDomain: "registration-8ea55.firebaseapp.com",
  projectId: "registration-8ea55",
  storageBucket: "registration-8ea55.firebasestorage.app",
  messagingSenderId: "1021568582856",
  appId: "1:1021568582856:web:da11527391b0518c68d1fd",
  measurementId: "G-F3QDSL27YJ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);