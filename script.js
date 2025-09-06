// 🔥 Firebase Config
const firebaseConfig = {
  apiKey: "AIzaSyBZAkpibW3yCx1AyepvogAqHrcqpG7BSm4",
  authDomain: "africaunited-48866.firebaseapp.com",
  projectId: "africaunited-48866",
  databaseURL: "https://africaunited-48866.firebaseio.com",
  storageBucket: "africaunited-48866.firebasestorage.app",
  messagingSenderId: "923446957953",
  appId: "1:923446957953:web:deb4ef0859b72efd3bba80"
};

firebase.initializeApp(firebaseConfig);

// 🔐 Signup
function signup() {
  const email = document.getElementById('signupEmail').value.trim();
  const password = document.getElementById('signupPassword').value.trim();

  firebase.auth().createUserWithEmailAndPassword(email, password)
    .then(userCredential => {
      const user = userCredential.user;
      const uid = user.uid;
      const username = email.split('@')[0];
      const avatar = `https://api.dicebear.com/7.x/initials/svg?seed=${username}`;

      firebase.database().ref('users/' + uid).set({
        username: username,
        avatar: avatar,
        bio: "Proud voice of Africa 🌍",
        joined: new Date().toLocaleDateString()
      });

      window.location.href = "dashboard.html";
    })
    .catch(error => alert(error.message));
}

// 🔐 Login
function login() {
  const email = document.getElementById('loginEmail').value.trim();
  const password = document.getElementById('loginPassword').value.trim();

  firebase.auth().signInWithEmailAndPassword(email, password)
    .then(() => window.location.href = "dashboard.html")
    .catch(error => alert(error.message));
}

// 🔄 Toggle Forms
function toggleForm() {
  const loginForm = document.getElementById('loginForm');
  const signupForm = document.getElementById('signupForm');
  const toggleText = document.getElementById('toggleText');

  if (signupForm.style.display === "none") {
    signupForm.style.display = "block";
    loginForm.style.display = "none";
    toggleText.innerHTML = 'Already have an account? <span onclick="toggleForm()">Log In</span>';
  } else {
    signupForm.style.display = "none";
    loginForm.style.display = "block";
    toggleText.innerHTML = 'Don\'t have an account? <span onclick="toggleForm()">Sign Up</span>';
  }
}