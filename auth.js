import { initializeApp } from "https://www.gstatic.com/firebasejs/12.2.1/firebase-app.js";
import {
  getAuth,
  setPersistence,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithPopup,
  GoogleAuthProvider,
  OAuthProvider,
  browserLocalPersistence,
  browserSessionPersistence
} from "https://www.gstatic.com/firebasejs/12.2.1/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyAu4CKZuEfjqrrZl-xiF-_9Zj-ZOzRGy8Q",
  authDomain: "africa-united-1.firebaseapp.com",
  projectId: "africa-united-1",
  storageBucket: "africa-united-1.firebasestorage.app",
  messagingSenderId: "599983517362",
  appId: "1:599983517362:web:8de8a99522e85cc889a3ab",
  measurementId: "G-78XVMB2KL8"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Auto-focus email field
window.addEventListener("DOMContentLoaded", () => {
  document.getElementById("email").focus();
});

// Dark mode toggle (optional: add a button to trigger this)
window.toggleDarkMode = function () {
  document.body.classList.toggle("dark");
};

function showToast(message) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 4000);
}

window.login = function () {
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const remember = document.getElementById("rememberMe").checked;

  if (!email || !password) {
    showMessage("Please enter both email and password.");
    return;
  }

  const persistence = remember ? browserLocalPersistence : browserSessionPersistence;

  setPersistence(auth, persistence)
    .then(() => signInWithEmailAndPassword(auth, email, password))
    .then(user => {
      localStorage.setItem("profileUid", user.user.uid);
      showToast("Welcome back!");
      setTimeout(() => window.location.href = "dashboard.html", 2500);
    })
    .catch(err => showMessage(err.message));
};

window.signup = function () {
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  if (!email || !password) {
    showMessage("Please enter both email and password.");
    return;
  }

  createUserWithEmailAndPassword(auth, email, password)
    .then(user => {
      localStorage.setItem("profileUid", user.user.uid);
      showToast("Account created!");
      setTimeout(() => window.location.href = "dashboard.html", 2500);
    })
    .catch(err => showMessage(err.message));
};

window.resetPassword = function () {
  const email = document.getElementById("email").value.trim();
  if (!email) {
    showMessage("Enter your email to reset password.");
    return;
  }

  sendPasswordResetEmail(auth, email)
    .then(() => showMessage("Password reset email sent."))
    .catch(err => showMessage(err.message));
};

window.loginWithGoogle = function () {
  const provider = new GoogleAuthProvider();
  signInWithPopup(auth, provider)
    .then(result => {
      localStorage.setItem("profileUid", result.user.uid);
      showToast("Welcome, Google user!");
      setTimeout(() => window.location.href = "dashboard.html", 2500);
    })
    .catch(err => showMessage(err.message));
};

window.loginWithApple = function () {
  const provider = new OAuthProvider('apple.com');
  signInWithPopup(auth, provider)
    .then(result => {
      localStorage.setItem("profileUid", result.user.uid);
      showToast("Welcome, Apple user!");
      setTimeout(() => window.location.href = "dashboard.html", 2500);
    })
    .catch(err => showMessage(err.message));
};

function showMessage(msg) {
  document.getElementById("authMessage").textContent = msg;
}