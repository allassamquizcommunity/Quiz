// Firebase web app configuration.
// This file contains the public client configuration supplied for this project.
// Never add Firebase Admin SDK service-account keys or private credentials here.
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";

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
