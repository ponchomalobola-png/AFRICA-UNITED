function postMessage() {
  const text = document.getElementById('postInput').value.trim();
  if (!text) return alert("Please enter a message.");

  const postRef = firebase.database().ref('posts').push();
  postRef.set({
    uid: currentUser.uid,
    text: text,
    timestamp: Date.now()
  });

  document.getElementById('postInput').value = "";
  loadFeed();

  // Mention detection
  const mentions = [...text.matchAll(/@(\w+)/g)].map(m => m[1]);
  mentions.forEach(username => {
    firebase.database().ref('users').orderByChild('username').equalTo(username).once('value')
      .then(snapshot => {
        if (snapshot.exists()) {
          const toUid = Object.keys(snapshot.val())[0];
          sendNotification(toUid, "mention", `@${currentUser.displayName || "Someone"} mentioned you`, "creator");
        }
      });
  });
}
firebase.database().ref(`users/${uid}/language`).once('value').then(snap => {
  currentLang = snap.val() || 'en';
  fetchLanguage();
});