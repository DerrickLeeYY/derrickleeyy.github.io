// The résumé and all its links work without this script.
const header = document.querySelector(".masthead");
const nav = document.querySelector("nav");

const links = [...nav.querySelectorAll("a")];
const sections = links.map(link => document.querySelector(link.hash));
function markSection() {
  if (!nav.offsetWidth) return;
  // On wider screens the two sections in a row share a scroll position.
  const distance = innerHeight * .32;
  const positions = sections.map(section => section.getBoundingClientRect().top);
  const atEnd = Math.ceil(scrollY + innerHeight) >= document.documentElement.scrollHeight - 1;
  const row = atEnd && scrollY > 0 ? positions.at(-1) : Math.max(positions[0], ...positions.filter(y => y <= distance));
  // Keep links saved before the Publications rename working.
  const hash = location.hash === "#research" ? "#publications" : location.hash;
  const requested = links.findIndex(link => link.hash === hash);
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

document.getElementById("year").textContent = new Date().getFullYear();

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

// Load GA4 only on the public site and only after an explicit opt-in.
if (location.origin === "https://www.derrickleeyy.com") {
  const measurementId = "G-G2K21JPWJ9";
  const key = "analytics-choice";
  const prompt = document.getElementById(key);
  const settings = document.getElementById("preferences");
  const allow = document.getElementById("allow");
  const decline = document.getElementById("decline");
  const disabled = "ga-disable-" + measurementId;
  let loaded = false;

  function startAnalytics() {
    if (loaded) return;
    loaded = true;
    window[disabled] = false;
    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    gtag("consent", "default", {
      analytics_storage: "granted", ad_storage: "denied",
      ad_user_data: "denied", ad_personalization: "denied"
    });
    gtag("js", new Date());
    gtag("config", measurementId, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      cookie_domain: "none",
      page_location: location.origin + location.pathname
    });
    const tag = document.createElement("script");
    tag.async = true;
    tag.src = "https://www.googletagmanager.com/gtag/js?id=" + measurementId;
    document.head.appendChild(tag);
  }

  function showPrompt(show) {
    prompt.hidden = !show;
    settings.setAttribute("aria-expanded", String(show));
  }

  function apply(choice) {
    showPrompt(choice !== "yes" && choice !== "no");
    if (choice === "yes") {
      startAnalytics();
    } else if (choice === "no") {
      window[disabled] = true;
      // Clear the visitor and session cookies, including the previous site's domain cookies.
      for (const name of ["_ga", "_ga_" + measurementId.slice(2)]) {
        for (const scope of ["", "; Domain=derrickleeyy.com"]) {
          document.cookie = name + "=; Max-Age=0; Path=/" + scope;
        }
      }
      if (loaded) location.reload();
    }
  }

  function choose(choice) {
    try { localStorage.setItem(key, choice); } catch { /* Use this page only. */ }
    apply(choice);
    settings.focus({ preventScroll: true });
  }

  settings.hidden = false;
  settings.addEventListener("click", () => {
    showPrompt(prompt.hidden);
    if (!prompt.hidden) decline.focus();
  });
  allow.addEventListener("click", () => choose("yes"));
  decline.addEventListener("click", () => choose("no"));
  window.addEventListener("storage", event => {
    if (event.key === key || event.key === null) apply(event.newValue || "no");
  });
  let choice;
  try { choice = localStorage.getItem(key); } catch { /* Ask on this visit. */ }
  apply(choice);
}
