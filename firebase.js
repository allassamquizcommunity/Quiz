
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyD_PX3h-21E3MNDhnA96zJQA6LhTQudXEE",
  authDomain: "all-assam-quiz-community-e0473.firebaseapp.com",
  projectId: "all-assam-quiz-community-e0473",
  storageBucket: "all-assam-quiz-community-e0473.firebasestorage.app",
  messagingSenderId: "333209137037",
  appId: "1:333209137037:web:0b4adc96649786580297c4",
  measurementId: "G-7DBG6LT2DV"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
