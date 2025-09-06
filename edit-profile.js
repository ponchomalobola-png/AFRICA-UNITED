// 🔥 Firebase Config
const firebaseConfig = {
  apiKey: "AIzaSyBZAkpibW3yCx1AyepvogAqHrcqpG7BSm4",
  authDomain: "africaunited-48866.firebaseapp.com",
  databaseURL: "https://africaunited-48866.firebaseio.com",
  projectId: "africaunited-48866",
  storageBucket: "africaunited-48866.appspot.com",
  messagingSenderId: "923446957953",
  appId: "1:923446957953:web:deb4ef0859b72efd3bba80"
};

firebase.initializeApp(firebaseConfig);

let currentUserId = null;
let currentLang = 'en';
let translations = {};

firebase.auth().onAuthStateChanged(user => {
  if (!user) return window.location.href = "auth.html";
  currentUserId = user.uid;
  fetchLanguage();
  loadProfile();
});

function fetchLanguage() {
  fetch('lang.json')
    .then(res => res.json())
    .then(data => {
      translations = data;
      applyTranslations();
    });
}

function applyTranslations() {
  const t = translations[currentLang] || translations['en'];
  document.getElementById('badgeLabel').textContent = t.badge || "Select Badge";
  document.getElementById('saveBtn').textContent = t.save || "Save Profile";
}

function switchLanguage(lang) {
  currentLang = lang;
  applyTranslations();
}

function loadProfile() {
  firebase.database().ref('users/' + currentUserId).once('value').then(snapshot => {
    const data = snapshot.val();
    if (data.badge) {
      document.getElementById('badgeSelect').value = data.badge;
    }
  });
}

function saveProfile() {
  const badge = document.getElementById('badgeSelect').value;
  firebase.database().ref('users/' + currentUserId).update({ badge })
    .then(() => {
      const msg = translations[currentLang]?.saved || "Profile updated.";
      alert(msg);
    });
}
function saveLanguage(lang) {
  currentLang = lang;
  firebase.database().ref(`users/${currentUserId}`).update({ language: lang });
  applyTranslations();
}