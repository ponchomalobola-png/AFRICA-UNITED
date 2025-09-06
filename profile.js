const firebaseConfig = {
  // Replace with your actual Firebase config
};

firebase.initializeApp(firebaseConfig);
const db = firebase.database();
const uid = localStorage.getItem("profileUid");

firebase.auth().onAuthStateChanged(user => {
  if (!uid || !user) {
    alert("No profile selected.");
    window.location.href = "auth.html";
    return;
  }

  const currentUser = user.uid;
  loadProfile(uid, currentUser);
});

function loadProfile(uid, currentUser) {
  const avatar = document.getElementById("avatar");
  const username = document.getElementById("username");
  const bioText = document.getElementById("bioText");
  const badgeText = document.getElementById("badgeText");
  const language = document.getElementById("language");
  const followBtn = document.getElementById("followBtn");
  const followerCount = document.getElementById("followerCount");
  const messageLink = document.getElementById("messageLink");
  const pinnedPost = document.getElementById("pinnedPost");
  const mediaGallery = document.getElementById("mediaGallery");
  const postFeed = document.getElementById("postFeed");

  db.ref("users/" + uid).once("value", snapshot => {
    const data = snapshot.val() || {};
    avatar.src = data.avatar || "Avatar.jpeg";
    username.textContent = data.name || "User";
    bioText.textContent = data.bio || "No bio yet.";
    badgeText.textContent = `Badge: ${formatBadge(data.badge)}`;
    language.textContent = `Language: ${formatLang(data.language)}`;
    messageLink.href = `chat.html?uid=${uid}`;

    const followers = data.followers || {};
    followerCount.textContent = `${Object.keys(followers).length} followers`;
    followBtn.textContent = followers[currentUser] ? "Unfollow" : "Follow";

    followBtn.onclick = () => {
      const ref = db.ref(`users/${uid}/followers/${currentUser}`);
      if (followers[currentUser]) {
        ref.remove();
        followBtn.textContent = "Follow";
      } else {
        ref.set(true);
        followBtn.textContent = "Unfollow";
      }
      loadFollowers(uid);
    };

    if (data.pinnedPost) {
      db.ref("posts/" + data.pinnedPost).once("value", snap => {
        const post = snap.val();
        const time = new Date(post.timestamp).toLocaleString();
        pinnedPost.innerHTML = `<h4>📌 Pinned</h4><p>${post.content}</p><small>${time}</small>`;
      });
    }

    const media = data.media || {};
    Object.values(media).forEach(url => {
      const img = document.createElement("img");
      img.src = url;
      mediaGallery.appendChild(img);
    });
  });

  db.ref("posts").orderByChild("author").equalTo(uid).on("value", snapshot => {
    postFeed.innerHTML = "";
    snapshot.forEach(child => {
      const post = child.val();
      const time = new Date(post.timestamp).toLocaleString();
      const card = document.createElement("div");
      card.className = "post-card";
      card.innerHTML = `<p>${post.content}</p><small>${time}</small>`;
      postFeed.prepend(card);
    });
  });
}

function loadFollowers(uid) {
  db.ref("users/" + uid + "/followers").once("value", snap => {
    const count = snap.val() ? Object.keys(snap.val()).length : 0;
    document.getElementById("followerCount").textContent = `${count} followers`;
  });
}

function formatBadge(b) {
  if (b === "creator") return "🧠 Creator – Empower ideas";
  if (b === "unity") return "🌍 Unity – Build bridges";
  if (b === "culture") return "🎨 Culture – Celebrate identity";
  return "None";
}

function formatLang(l) {
  if (!l) return "English";
  return l.charAt(0).toUpperCase() + l.slice(1);
}

function goToAuth() {
  window.location.href = "auth.html";
}

function openAvatar(event) {
  event.preventDefault();
  const avatarSrc = document.getElementById("avatar").src;
  const win = window.open("", "_blank");
  win.document.write(`
    <html>
      <head><title>Avatar Preview</title></head>
      <body style="margin:0; display:flex; justify-content:center; align-items:center; background:#000;">
        <img src="${avatarSrc}" style="max-width:100%; max-height:100vh;" />
      </body>
    </html>
  `);
}