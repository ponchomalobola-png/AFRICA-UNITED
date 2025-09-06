// Firebase config and init
const firebaseConfig = { /* same as before */ };
firebase.initializeApp(firebaseConfig);

let currentUserId = null;
let currentLang = 'en';
let translations = {};

firebase.auth().onAuthStateChanged(user => {
  if (!user) return window.location.href = "auth.html";
  currentUserId = user.uid;
  fetchLanguage();
  loadMetrics();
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
  document.getElementById('dashboardHeader').textContent = t.creatorDashboard;
  document.getElementById('backBtn').textContent = '← ' + t.back;
  document.getElementById('followersLabel').textContent = t.followers;
  document.getElementById('postsLabel').textContent = t.posts;
  document.getElementById('mentionsLabel').textContent = t.mentions;
  document.getElementById('likesLabel').textContent = t.likes;
  document.getElementById('commentsLabel').textContent = t.comments;
  document.getElementById('engagementLabel').textContent = t.engagement;
  document.getElementById('badgeLabel').textContent = t.badge;
}

function switchLanguage(lang) {
  currentLang = lang;
  applyTranslations();
}

function loadMetrics() {
  let totalLikes = 0, totalComments = 0, postCount = 0;

  firebase.database().ref(`followers/${currentUserId}`).once('value').then(snapshot => {
    document.getElementById('followersCount').textContent = snapshot.numChildren();
    loadBadgeChart(snapshot);
  });

  firebase.database().ref('posts').orderByChild('uid').equalTo(currentUserId).once('value').then(snapshot => {
    postCount = snapshot.numChildren();
    document.getElementById('postsCount').textContent = postCount;

    snapshot.forEach(post => {
      const postId = post.key;
      firebase.database().ref(`likes/${postId}`).once('value').then(likeSnap => {
        totalLikes += likeSnap.numChildren();
        document.getElementById('likesCount').textContent = totalLikes;
      });

      firebase.database().ref(`comments/${postId}`).once('value').then(commentSnap => {
        totalComments += commentSnap.numChildren();
        document.getElementById('commentsCount').textContent = totalComments;

        const rate = postCount ? Math.round((totalComments + totalLikes) / postCount * 100) : 0;
        document.getElementById('engagementRate').textContent = rate + "%";
      });
    });
  });

  firebase.database().ref(`notifications/${currentUserId}`).once('value').then(snapshot => {
    let count = 0;
    snapshot.forEach(child => {
      if (child.val().type === "mention") count++;
    });
    document.getElementById('mentionsCount').textContent = count;
  });

  firebase.database().ref(`users/${currentUserId}/badge`).once('value').then(snapshot => {
    document.getElementById('badgeType').textContent = snapshot.val() || "—";
  });
}

function loadBadgeChart(followerSnap) {
  const badgeCounts = {};
  const promises = [];

  followerSnap.forEach(child => {
    const followerId = child.key;
    const p = firebase.database().ref(`users/${followerId}/badge`).once('value').then(snap => {
      const badge = snap.val() || "none";
      badgeCounts[badge] = (badgeCounts[badge] || 0) + 1;
    });
    promises.push(p);
  });

  Promise.all(promises).then(() => {
    const ctx = document.getElementById('badgeChart').getContext('2d');
    new Chart(ctx, {
      type: 'bar',
      data: {
        labels: Object.keys(badgeCounts),
        datasets: [{
          label: