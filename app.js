
"use strict";

// ========================================
// CORTEX 1.0 — APPLICATION CORE
// ========================================

const translations = {
  en: {
    eyebrow: "BIOLOGY KNOWLEDGE SYSTEM",
    welcome: "Explore the science of life.",
    heroText: "Discover, understand and remember biology.",
    search: "Search biology...",
    daily: "DAILY DISCOVERY",
    fact: "The human body contains approximately 37 trillion cells.",
    study: "YOUR LEARNING SPACE",
    modulesTitle: "Explore biology",
    dictionary: "Dictionary",
    dictionaryText: "Terms and definitions",
    genetics: "Genetics",
    geneticsText: "Genes and heredity",
    human: "Human Biology",
    humanText: "Systems and organs",
    botany: "Botany",
    botanyText: "Plants and life",
    zoology: "Zoology",
    zoologyText: "Animal kingdom",
    micro: "Microbiology",
    microText: "The microscopic world",
    biochemistry: "Biochemistry",
    biochemistryText: "Molecules and reactions",
    quiz: "BioQuiz",
    quizText: "Test your knowledge",
    noResults: "No matching modules found.",
    progressLabel: "YOUR JOURNEY",
    progressTitle: "Learning progress",
    progressText: "Your learning statistics will appear here.",
    preferences: "PREFERENCES",
    settingsTitle: "Settings",
    settingsText: "Choose your preferred language and appearance using the controls above.",
    navHome: "Home",
    navLibrary: "Library",
    navProgress: "Progress",
    navSettings: "Settings"
  },

  ru: {
    eyebrow: "СИСТЕМА БИОЛОГИЧЕСКИХ ЗНАНИЙ",
    welcome: "Исследуй науку о жизни.",
    heroText: "Изучай, понимай и запоминай биологию.",
    search: "Поиск по биологии...",
    daily: "ОТКРЫТИЕ ДНЯ",
    fact: "В организме человека приблизительно 37 триллионов клеток.",
    study: "ТВОЁ ПРОСТРАНСТВО ОБУЧЕНИЯ",
    modulesTitle: "Изучай биологию",
    dictionary: "Словарь",
    dictionaryText: "Термины и определения",
    genetics: "Генетика",
    geneticsText: "Гены и наследственность",
    human: "Биология человека",
    humanText: "Системы и органы",
    botany: "Ботаника",
    botanyText: "Растения и жизнь",
    zoology: "Зоология",
    zoologyText: "Животный мир",
    micro: "Микробиология",
    microText: "Микроскопический мир",
    biochemistry: "Биохимия",
    biochemistryText: "Молекулы и реакции",
    quiz: "BioQuiz",
    quizText: "Проверь свои знания",
    noResults: "Подходящие разделы не найдены.",
    progressLabel: "ТВОЙ ПУТЬ",
    progressTitle: "Учебный прогресс",
    progressText: "Здесь будет отображаться твоя статистика обучения.",
    preferences: "ПРЕДПОЧТЕНИЯ",
    settingsTitle: "Настройки",
    settingsText: "Выбирай язык и оформление с помощью кнопок выше.",
    navHome: "Главная",
    navLibrary: "Библиотека",
    navProgress: "Прогресс",
    navSettings: "Настройки"
  },

  tm: {
    eyebrow: "BIOLOGIÝA BILIM ULGAMY",
    welcome: "Ýaşaýyş baradaky ylmy öwren.",
    heroText: "Biologiýany öwren, düşün we ýatda sakla.",
    search: "Biologiýa boýunça gözleg...",
    daily: "GÜNÜŇ AÇYŞY",
    fact: "Adamyň bedeninde takmynan 37 trillion öýjük bar.",
    study: "SENIŇ OKUW GIŇIŞLIGIŇ",
    modulesTitle: "Biologiýany öwren",
    dictionary: "Sözlük",
    dictionaryText: "Adalgalar we düşündirişler",
    genetics: "Genetika",
    geneticsText: "Genler we neslegeçijilik",
    human: "Adam biologiýasy",
    humanText: "Ulgamlar we organlar",
    botany: "Botanika",
    botanyText: "Ösümlikler we ýaşaýyş",
    zoology: "Zoologiýa",
    zoologyText: "Haýwanat dünýäsi",
    micro: "Mikrobiologiýa",
    microText: "Mikroskopik dünýä",
    biochemistry: "Biohimiýa",
    biochemistryText: "Molekulalar we reaksiýalar",
    quiz: "BioQuiz",
    quizText: "Bilimiňi barla",
    noResults: "Gözleg boýunça bölüm tapylmady.",
    progressLabel: "SENIŇ ÝOLUŇ",
    progressTitle: "okuw progresi",
    progressText: "Okuw statistikanyň şu ýerde görkeziler.",
    preferences: "SAZLAMALAR",
    settingsTitle: "Sazlamalar",
    settingsText: "Ýokardaky düwmeler arkaly dili we görnüşi saýla.",
    navHome: "Baş sahypa",
    navLibrary: "Kitaphana",
    navProgress: "Ösüş",
    navSettings: "Sazlamalar"
  }
};

// ========================================
// SETTINGS
// ========================================

const storage = {
  get(key, fallback) {
    try {
      return localStorage.getItem(key) || fallback;
    } catch {
      return fallback;
    }
  },

  set(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch {
      // App remains usable if storage is unavailable.
    }
  }
};

let currentLanguage = storage.get("cortex-language", "en");
let currentTheme = storage.get("cortex-theme", "dark");

if (!translations[currentLanguage]) {
  currentLanguage = "en";
}

if (!["dark", "light"].includes(currentTheme)) {
  currentTheme = "dark";
}

// ========================================
// LANGUAGE SYSTEM
// ========================================

const languageButton = document.getElementById("languageBtn");

function updateLanguage() {
  const words = translations[currentLanguage];

  document.documentElement.lang = currentLanguage;

  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;

    if (Object.hasOwn(words, key)) {
      element.textContent = words[key];
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
    const key = element.dataset.i18nPlaceholder;

    if (Object.hasOwn(words, key)) {
      element.placeholder = words[key];
    }
  });

  languageButton.textContent = currentLanguage.toUpperCase();

  filterModules();
}

function changeLanguage() {
  const languages = ["en", "ru", "tm"];

  const currentIndex = languages.indexOf(currentLanguage);

  currentLanguage =
    languages[(currentIndex + 1) % languages.length];

  storage.set("cortex-language", currentLanguage);

  updateLanguage();
}

// ========================================
// THEME SYSTEM
// ========================================

const themeButton = document.getElementById("themeBtn");

function updateTheme() {
  const isLight = currentTheme === "light";

  document.body.classList.toggle("light", isLight);

  themeButton.textContent = isLight ? "☀" : "☾";

  themeButton.setAttribute(
    "aria-label",
    isLight ? "Switch to dark theme" : "Switch to light theme"
  );

  document.querySelector('meta[name="theme-color"]')
    .setAttribute("content", isLight ? "#F1F4F8" : "#101827");
}

function changeTheme() {
  currentTheme = currentTheme === "dark" ? "light" : "dark";

  storage.set("cortex-theme", currentTheme);

  updateTheme();
}

// ========================================
// SEARCH SYSTEM
// ========================================

const searchInput = document.getElementById("searchInput");
const moduleCards = document.querySelectorAll(".module-card");
const emptyMessage = document.getElementById("emptyMessage");

function filterModules() {
  const query = searchInput.value
    .trim()
    .toLocaleLowerCase(currentLanguage);

  let visibleCount = 0;

  moduleCards.forEach(card => {
    const searchableText = (
      card.dataset.search + " " + card.textContent
    ).toLocaleLowerCase(currentLanguage);

    const matches = searchableText.includes(query);

    card.hidden = !matches;

    if (matches) {
      visibleCount++;
    }
  });

  emptyMessage.hidden = visibleCount !== 0;
}

searchInput.addEventListener("input", filterModules);

// ========================================
// NAVIGATION
// ========================================

const navigationLinks = document.querySelectorAll(".nav-item");

function updateNavigation() {
  const currentHash = window.location.hash || "#home";

  navigationLinks.forEach(link => {
    const isActive = link.getAttribute("href") === currentHash;

    link.classList.toggle("active", isActive);
  });
}

navigationLinks.forEach(link => {
  link.addEventListener("click", () => {
    navigationLinks.forEach(item => {
      item.classList.remove("active");
    });

    link.classList.add("active");
  });
});

window.addEventListener("hashchange", updateNavigation);

// ========================================
// INITIALIZATION
// ========================================

languageButton.addEventListener("click", changeLanguage);
themeButton.addEventListener("click", changeTheme);

updateLanguage();
updateTheme();
updateNavigation();

console.log("CORTEX 1.0 initialized successfully.");
