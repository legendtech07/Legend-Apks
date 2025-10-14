import { auth, db } from "./firebase.js";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.3.0/firebase-auth.js";
import {
  setDoc,
  doc
} from "https://www.gstatic.com/firebasejs/12.3.0/firebase-firestore.js";

const emailField = document.getElementById("email");
const passwordField = document.getElementById("password");
const loginBtn = document.getElementById("login");
const signupBtn = document.getElementById("signup");
const message = document.getElementById("message");

// Sign Up
signupBtn.addEventListener("click", async () => {
  const email = emailField.value.trim();
  const password = passwordField.value.trim();

  if (!email || !password) {
    message.textContent = "Please fill in all fields.";
    return;
  }

  try {
    const userCred = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCred.user;

    // Save user data to Firestore
    await setDoc(doc(db, "users", user.uid), {
      email: user.email,
      createdAt: new Date().toISOString()
    });

    message.textContent = "Account created successfully!";
    setTimeout(() => window.location.href = "index.html", 1000);
  } catch (error) {
    message.textContent = error.message;
  }
});

// Login
loginBtn.addEventListener("click", async () => {
  const email = emailField.value.trim();
  const password = passwordField.value.trim();

  if (!email || !password) {
    message.textContent = "Please fill in all fields.";
    return;
  }

  try {
    await signInWithEmailAndPassword(auth, email, password);
    message.textContent = "Login successful!";

    // Redirect admin to admin.html
    if (email === "legendtechlord@gmail.com") {
      setTimeout(() => window.location.href = "admin.html", 1000);
    } else {
      setTimeout(() => window.location.href = "index.html", 1000);
    }
  } catch (error) {
    message.textContent = error.message;
  }
});

// Auto redirect if already logged in
onAuthStateChanged(auth, (user) => {
  if (user) {
    if (user.email === "legendtechlord@gmail.com") {
      window.location.href = "admin.html";
    } else {
      window.location.href = "index.html";
    }
  }
});