import { links } from "../data/links.js";

const list = document.querySelector("#social-links");
const count = document.querySelector("#link-count");
const currentYear = document.querySelector("#current-year");

const themeToggle = document.querySelector("#theme-toggle");
const themeIcon = document.querySelector("#theme-icon");
const themeLabel = document.querySelector("#theme-label");
const themeColor = document.querySelector('meta[name="theme-color"]');
const profileTypingImage = document.querySelector(".typing-title img");

function applyTheme(theme, animate = false) {
  const isDark = theme === "dark";
  document.documentElement.dataset.theme = theme;
  if (profileTypingImage) {
    profileTypingImage.src = profileTypingImage.src.replace(/color=[0-9a-f]{6}/i, `color=${isDark ? "FFFFFF" : "000000"}`);
  }
  if (themeIcon) {
    themeIcon.textContent = isDark ? "☀" : "☾";
    if (animate) {
      themeIcon.classList.remove("is-changing");
      void themeIcon.offsetWidth;
      themeIcon.classList.add("is-changing");
    }
  }
  if (themeLabel) themeLabel.textContent = isDark ? "Light mode" : "Dark mode";
  if (themeToggle) {
    const actionLabel = isDark ? "Aktifkan mode terang" : "Aktifkan mode gelap";
    themeToggle.setAttribute("aria-label", actionLabel);
    themeToggle.setAttribute("title", actionLabel);
    themeToggle.setAttribute("aria-pressed", String(isDark));
  }
  if (themeColor) themeColor.setAttribute("content", isDark ? "#101512" : "#f5f4ee");
}

let savedTheme = null;
try {
  savedTheme = localStorage.getItem("zuperdinzzz-theme");
} catch {
  // Penyimpanan mungkin dinonaktifkan oleh browser.
}
const preferredTheme = window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
applyTheme(savedTheme === "dark" || savedTheme === "light" ? savedTheme : preferredTheme);

themeToggle?.addEventListener("click", () => {
  const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(nextTheme, true);
  try {
    localStorage.setItem("zuperdinzzz-theme", nextTheme);
  } catch {
    // Mode tetap berfungsi selama halaman ini terbuka.
  }
});


const brandIcons = {
  github: "https://cdn.simpleicons.org/github/FFFFFF",
  youtube: "https://cdn.simpleicons.org/youtube/FFFFFF",
  tiktok: "https://cdn.simpleicons.org/tiktok/FFFFFF",
  instagram: "https://cdn.simpleicons.org/instagram/FFFFFF",
  discord: "https://cdn.simpleicons.org/discord/FFFFFF",
  linux: "https://cdn.simpleicons.org/linux/FFFFFF"
};

function createLinkIcon(name) {
  if (name === "globe") {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "1.8");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");
    svg.innerHTML = '<circle cx="12" cy="12" r="9"></circle><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"></path>';
    return svg;
  }

  const src = brandIcons[name];
  if (!src) return document.createTextNode("↗");

  const image = document.createElement("img");
  image.src = src;
  image.alt = "";
  image.width = 24;
  image.height = 24;
  image.loading = "lazy";
  image.decoding = "async";
  return image;
}

function createLinkCard(item) {
  const link = document.createElement("a");
  link.className = "link-card";
  link.href = item.url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.setAttribute("aria-label", item.title);

  const icon = document.createElement("span");
  icon.className = "link-icon";
  icon.setAttribute("aria-hidden", "true");
  icon.append(createLinkIcon(item.icon));

  const copy = document.createElement("span");
  copy.className = "link-copy";

  const title = document.createElement("span");
  title.className = "link-title";
  title.textContent = item.title;

  const subtitle = document.createElement("span");
  subtitle.className = "link-subtitle";
  subtitle.textContent = item.subtitle || item.url;

  const arrow = document.createElement("span");
  arrow.className = "link-arrow";
  arrow.setAttribute("aria-hidden", "true");
  arrow.textContent = "↗";

  copy.append(title, subtitle);
  link.append(icon, copy, arrow);
  return link;
}

if (currentYear) {
  currentYear.textContent = String(new Date().getFullYear());
}

if (list) {
  links.forEach((item) => list.append(createLinkCard(item)));
}
if (count) {
  count.textContent = String(links.length).padStart(2, "0") + " LINKS";
}
