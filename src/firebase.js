// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth"; // <-- Tomar file e ei line ta missing ache!
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyD67ULUQXxuLXsHvMsl9kKR2VOuW5U5_f0",
  authDomain: "recipe-app-7b935.firebaseapp.com",
  projectId: "recipe-app-7b935",
  storageBucket: "recipe-app-7b935.firebasestorage.app",
  messagingSenderId: "819708195198",
  appId: "1:819708195198:web:2fd2dea97e167e6f2e832f",
  measurementId: "G-26TWV4YR6H"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth = getAuth(app);
export const db = getFirestore(app);