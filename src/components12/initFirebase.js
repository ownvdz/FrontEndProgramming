// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: process.env.REACT_APP_FIREBASEKEY,
  authDomain: "inha-fb41a.firebaseapp.com",
  databaseURL: "https://inha-fb41a-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "inha-fb41a",
  storageBucket: "inha-fb41a.firebasestorage.app",
  messagingSenderId: "1023571787853",
  appId: "1:1023571787853:web:0111a62dc4ddf0fe179c04",
  measurementId: "G-98RLN018CN"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);