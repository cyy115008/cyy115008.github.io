const I18N = {
  zh: {
    name: "張品潔",
    interest: "興趣：美食探店",
    tagline: "喜歡用生活、設計與美食記錄每一天。",
    learn_more: "了解更多",
    food_hunt: "美食探店",
    contact: "聯絡我",
    about: "關於我",
    about_lead: "我是張品潔，也可以叫我 Jenny Chang。喜歡探索城市裡的美食、漂亮角落，以及值得記錄的小事情。",
    achievement_title: "成就",
    achievement: "曾經一次吃完 20 盤迴轉壽司。",
    education_title: "學歷",
    education: "台北醫學大學",
    skills_title: "興趣與技能",
    skill_food: "美食探店",
    skill_photo: "拍照紀錄",
    skill_web: "網頁設計 (HTML/CSS/JS)",
    story_title: "小故事",
    story: "大一時為了找好吃的甜點，連續一週跑不同商圈，最後整理出自己的口袋名單。",
    gallery: "美食與生活照片",
    phone: "電話：0987654321",
    email: "Email：jenny.chang@example.com"
  },
  en: {
    name: "Jenny Chang",
    interest: "Interest: Food Hunting",
    tagline: "Capturing everyday life, design, and good food.",
    learn_more: "Learn More",
    food_hunt: "Food Hunt",
    contact: "Contact",
    about: "About",
    about_lead: "Hi, I am Jenny Chang. I enjoy exploring city restaurants, beautiful corners, and memorable little moments.",
    achievement_title: "Achievement",
    achievement: "Once ate 20 plates of conveyor belt sushi in one sitting.",
    education_title: "Education",
    education: "Taipei Medical University",
    skills_title: "Interests & Skills",
    skill_food: "Food hunting",
    skill_photo: "Photo journaling",
    skill_web: "Web design (HTML/CSS/JS)",
    story_title: "A Small Story",
    story: "During freshman year, I visited different neighborhoods for a week to find great desserts and built my own food list.",
    gallery: "Food & Life Photos",
    phone: "Phone: 0987654321",
    email: "Email: jenny.chang@example.com"
  }
};

function setLanguage(lang) {
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.getAttribute("data-i18n");
    if (I18N[lang] && I18N[lang][key]) {
      element.textContent = I18N[lang][key];
    }
  });

  document.documentElement.lang = lang === "zh" ? "zh-Hant" : "en";
  localStorage.setItem("site-lang", lang);

  document.querySelectorAll(".lang-toggle button").forEach((button) => {
    button.classList.remove("active");
  });
  document.getElementById(lang === "zh" ? "lang-zh" : "lang-en").classList.add("active");
}

function toggleTheme() {
  const root = document.documentElement;
  const current = root.getAttribute("data-theme") || "light";
  const next = current === "light" ? "dark" : "light";
  root.setAttribute("data-theme", next);
  localStorage.setItem("site-theme", next);
}

function applySavedPreferences() {
  const theme = localStorage.getItem("site-theme") || "light";
  document.documentElement.setAttribute("data-theme", theme);
  setLanguage(localStorage.getItem("site-lang") || "zh");
}

function initAnimations() {
  if (typeof gsap === "undefined") return;

  gsap.registerPlugin(ScrollTrigger);
  gsap.from(".avatar", { duration: 1.1, y: 24, opacity: 0, ease: "power3.out" });
  gsap.from(".hero-text h1", { duration: 1.1, x: -18, opacity: 0, delay: 0.15, ease: "power3.out" });
  gsap.from(".hero-text .role", { duration: 1.1, x: -18, opacity: 0, delay: 0.25, ease: "power3.out" });
  gsap.from(".card", {
    scrollTrigger: { trigger: ".cards", start: "top 82%" },
    y: 20,
    opacity: 0,
    stagger: 0.14,
    duration: 0.9,
    ease: "power2.out"
  });
}

document.addEventListener("DOMContentLoaded", () => {
  applySavedPreferences();
  initAnimations();

  document.getElementById("lang-zh").addEventListener("click", () => setLanguage("zh"));
  document.getElementById("lang-en").addEventListener("click", () => setLanguage("en"));
  document.getElementById("theme-toggle").addEventListener("click", toggleTheme);

  const avatar = document.querySelector(".avatar");
  if (avatar) {
    avatar.addEventListener("mouseenter", () => {
      avatar.style.transform = "scale(1.03)";
    });
    avatar.addEventListener("mouseleave", () => {
      avatar.style.transform = "scale(1)";
    });
  }
});
