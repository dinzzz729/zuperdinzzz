import { links } from "../data/links.js";

const list = document.querySelector("#social-links");
const count = document.querySelector("#link-count");
const currentYear = document.querySelector("#current-year");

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
