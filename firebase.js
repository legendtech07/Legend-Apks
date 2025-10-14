// Firebase configuration
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBQx5wuQ3PxcClk_eyl_rm9LoP-ooMTH_o",
  authDomain: "legend-apks-07.firebaseapp.com",
  projectId: "legend-apks-07",
  storageBucket: "legend-apks-07.firebasestorage.app",
  messagingSenderId: "701375425829",
  appId: "1:701375425829:web:efe9db4a36efddeb2dbecc"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);