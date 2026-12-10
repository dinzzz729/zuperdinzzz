import { links } from "../data/links.js";

const list = document.querySelector("#social-links");
const count = document.querySelector("#link-count");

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
  icon.textContent = item.icon || "↗";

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

if (list) {
  links.forEach((item) => list.append(createLinkCard(item)));
}
if (count) {
  count.textContent = String(links.length).padStart(2, "0") + " LINKS";
}
