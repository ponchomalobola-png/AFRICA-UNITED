// 🔔 Respectful Notification Delivery
function sendNotification(toUid, type, message, senderUid = null) {
  firebase.database().ref(`settings/${toUid}/notifications`).once('value').then(snapshot => {
    const prefs = snapshot.val() || {};

    if (prefs[type] === false) return;
    if (prefs.muteUntil && Date.now() < prefs.muteUntil) return;

    function push() {
      if (prefs.badgesAllowed?.length && senderUid) {
        getUserBadge(senderUid).then(senderBadge => {
          if (!prefs.badgesAllowed.includes(senderBadge)) return;
          pushNotification();
        });
      } else {
        pushNotification();
      }
    }

    if (prefs.creatorOnly && senderUid) {
      getUserBadge(senderUid).then(badge => {
        if (badge !== "creator") return;
        push();
      });
    } else {
      push();
    }

    function pushNotification() {
      firebase.database().ref(`notifications/${toUid}`).push({
        type,
        from: senderUid || "system",
        message,
        timestamp: Date.now(),
        read: false
      });
    }
  });
}

// 🧠 Format Timestamp
function formatTimestamp(ts) {
  return new Date(ts).toLocaleString
  if (prefs.quietMode) return;