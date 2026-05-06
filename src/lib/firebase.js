import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyBdO0YYLNOXu5oTZ5lID7sl8r66I76jkjk",
  authDomain: "campus-ab626.firebaseapp.com",
  projectId: "campus-ab626",
  storageBucket: "campus-ab626.firebasestorage.app",
  messagingSenderId: "491749545618",
  appId: "1:491749545618:web:405453b556756b73de784b",
  measurementId: "G-RL2T2YYVV8"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db   = getFirestore(app);
