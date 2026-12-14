// The résumé and all its links work without this script.
const header = document.querySelector(".masthead");
const nav = document.querySelector("nav");

const links = [...nav.querySelectorAll('a[href^="#"]')];
const sections = links.map(link => document.querySelector(link.hash));
function markSection() {
  if (!links.length || !links[0].offsetWidth) return;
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

// Automatic cookieless measurement on the public site only.
function measureVisit() {
  if (location.origin !== "https://www.derrickleeyy.com") return;
  if (navigator.globalPrivacyControl || navigator.doNotTrack === "1") return;
  // Honour refusals saved when the earlier banner was in use.
  try {
    if (localStorage.getItem("analytics-choice") === "no") return;
  } catch { return; }

  const measurementId = "G-G2K21JPWJ9";
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  // Set storage restrictions before loading the tag or queuing any events.
  gtag("consent", "default", {
    analytics_storage: "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied"
  });
  gtag("js", new Date());
  gtag("config", measurementId, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    page_location: location.origin + location.pathname,
    page_referrer: ""
  });
  const tag = document.createElement("script");
  tag.async = true;
  tag.referrerPolicy = "no-referrer";
  tag.src = "https://www.googletagmanager.com/gtag/js?id=" + measurementId;
  document.head.appendChild(tag);
}
measureVisit();
