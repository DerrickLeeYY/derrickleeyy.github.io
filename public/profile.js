// The résumé and all its links work without this script.
const header = document.querySelector(".masthead");
const nav = document.querySelector("nav");
const menu = document.querySelector(".menu");
const compact = matchMedia("(max-width: 58rem)");

function setMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
  nav.classList.toggle("is-open", open);
}
function updateMenu() {
  menu.hidden = !compact.matches;
  setMenu(false);
}
header.classList.add("interactive");
updateMenu();
compact.addEventListener("change", updateMenu);
menu.addEventListener("click", () => {
  const open = menu.getAttribute("aria-expanded") !== "true";
  setMenu(open);
  if (open) nav.querySelector("a").focus({ preventScroll: true });
});
document.addEventListener("click", (event) => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && nav.classList.contains("is-open")) {
    setMenu(false);
    menu.focus();
  }
});
header.addEventListener("focusout", (event) => {
  if (!header.contains(event.relatedTarget)) setMenu(false);
});

const links = [...nav.querySelectorAll("a")];
const sections = links.map(link => document.querySelector(link.hash));
function markSection() {
  // On wider screens the two sections in a row share a scroll position.
  const distance = innerHeight * .32;
  const positions = sections.map(section => section.getBoundingClientRect().top);
  const atEnd = Math.ceil(scrollY + innerHeight) >= document.documentElement.scrollHeight - 1;
  const row = atEnd && scrollY > 0 ? positions.at(-1) : Math.max(positions[0], ...positions.filter(y => y <= distance));
  const requested = links.findIndex(link => link.hash === location.hash);
  const targetVisible = requested >= 0 && positions[requested] >= header.offsetHeight - 1;
  const useRequested = requested >= 0 && (Math.abs(positions[requested] - row) < 2 || (atEnd && targetVisible));
  const visible = useRequested ? requested : positions.indexOf(row);
  if (links[visible].hasAttribute("aria-current")) return;
  links.forEach((link, i) => {
    if (i === visible) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}
markSection();
for (const event of ["scroll", "resize", "hashchange"]) window.addEventListener(event, markSection, { passive: true });

const theme = document.querySelector(".theme");
const root = document.documentElement;
theme.hidden = false;
theme.setAttribute("aria-pressed", String(root.dataset.theme === "dark"));
theme.addEventListener("click", () => {
  const dark = root.dataset.theme !== "dark";
  root.dataset.theme = dark ? "dark" : "light";
  theme.setAttribute("aria-pressed", String(dark));
  try { localStorage.setItem("colour-scheme", root.dataset.theme); } catch { /* Optional preference. */ }
});

const clock = document.getElementById("singapore-time");
const clockFormat = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Singapore", hour: "2-digit", minute: "2-digit", hour12: true
});
function tick() {
  const now = new Date();
  clock.dateTime = now.toISOString();
  clock.textContent = clockFormat.format(now);
  clock.hidden = false;
  document.getElementById("year").textContent = now.toLocaleDateString("en-GB", {timeZone: "Asia/Singapore", year: "numeric"});
  setTimeout(tick, 60000 - now.getTime() % 60000);
}
tick();

const copy = document.querySelector(".copy");
if (navigator.clipboard?.writeText) {
  copy.hidden = false;
  const notice = document.querySelector(".copy-status");
  let reset;
  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(copy.previousElementSibling.textContent);
      notice.textContent = "Email copied";
    } catch {
      notice.textContent = "Select the address to copy it";
    }
    clearTimeout(reset);
    reset = setTimeout(() => { notice.textContent = ""; }, 2400);
  });
}
