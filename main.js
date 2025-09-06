// Splash screen timeout
window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("splash").style.display = "none";
    document.getElementById("mainContent").style.display = "block";
  }, 3000);
});

// Language switcher (basic demo)
const translations = {
  en: {
    heroTitle: "Unite. Create. Empower.",
    heroText: "Welcome to Africa United — a platform built for voices, stories, and pride across the continent.",
    heroButton: "Join the Movement"
  },
  sw: {
    heroTitle: "Ungana. Buni. Wezesha.",
    heroText: "Karibu Africa United — jukwaa la sauti, hadithi, na fahari ya bara.",
    heroButton: "Jiunge na Harakati"
  },
  yo: {
    heroTitle: "Darapọ. Ṣẹda. Ṣe agbega.",
    heroText: "Kaabo si Africa United — pẹpẹ fun awọn ohun, itan, ati igberaga kọntinenti.",
    heroButton: "Darapọ Bayi"
  },
  zu: {
    heroTitle: "Hlangana. Dala. Gqugquzela.",
    heroText: "Siyakwamukela ku-Africa United — ipulatifomu yezwi, izindaba, nobuqhawe base-Afrika.",
    heroButton: "Joyina Inhlangano"
  },
  fr: {
    heroTitle: "Unir. Créer. Valoriser.",
    heroText: "Bienvenue sur Africa United — une plateforme pour les voix, les histoires et la fierté du continent.",
    heroButton: "Rejoindre le Mouvement"
  },
  ar: {
    heroTitle: "اتحد. ابتكر. مكن.",
    heroText: "مرحبًا بك في Africa United — منصة للأصوات والقصص والفخر عبر القارة.",
    heroButton: "انضم إلى الحركة"
  }
};

function switchLanguage(lang) {
  const t = translations[lang] || translations["en"];
  document.getElementById("heroTitle").textContent = t.heroTitle;
  document.getElementById("heroText").textContent = t.heroText;
  document.getElementById("heroButton").textContent = t.heroButton;
}

function joinNow() {
  window.location.href = "community.html";
}