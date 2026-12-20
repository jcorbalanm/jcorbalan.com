// Sticky nav background once the page scrolls
const nav = document.querySelector("[data-nav]");
const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 8);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

// Reveal on scroll
const io = new IntersectionObserver((entries) => {
  for (const e of entries) {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }
}, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
document.documentElement.classList.add("reveal-observing");

const themeColor = document.querySelector('meta[name="theme-color"]');
const paintThemeColor = () => {
  themeColor.content = getComputedStyle(document.documentElement).getPropertyValue("--bg").trim();
};
paintThemeColor();
document.querySelector("[data-theme-toggle]").addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem("theme", next); } catch (_) {}
  paintThemeColor();
});

// Live GitHub stars (falls back to the static number in the HTML)
const bestEffortSessionStorage = {
  get(k) { try { return JSON.parse(sessionStorage.getItem(k)); } catch (_) { return null; } },
  set(k, v) { try { sessionStorage.setItem(k, JSON.stringify(v)); } catch (_) {} },
};
document.querySelectorAll("[data-repo]").forEach(async (el) => {
  const key = "stars:" + el.dataset.repo;
  const paint = (n) => { if (Number.isFinite(n)) el.querySelector("b").textContent = n; };
  const cached = bestEffortSessionStorage.get(key);
  if (Number.isFinite(cached)) return paint(cached);
  try {
    const r = await fetch("https://api.github.com/repos/" + el.dataset.repo);
    if (!r.ok) return;
    const n = (await r.json()).stargazers_count;
    paint(n);
    bestEffortSessionStorage.set(key, n);
  } catch (_) { /* offline or rate-limited */ }
});

// Switching language keeps you on the same section (ids are shared by ES/EN)
document.querySelectorAll("[data-lang-switch]").forEach((a) => {
  a.addEventListener("click", () => {
    const line = 120;
    let current = "";
    document.querySelectorAll("main section[id]").forEach((s) => {
      if (s.getBoundingClientRect().top <= line) current = s.id;
    });
    a.hash = current && window.scrollY > 200 ? current : "";
  });
});

// Highlight the current section in a post's table of contents
const tocEntries = [...document.querySelectorAll(".toc a")]
  .map((link) => ({ link, heading: document.getElementById(decodeURIComponent(link.hash.slice(1))) }))
  .filter((entry) => entry.heading);
if (tocEntries.length) {
  const mark = () => {
    const current = tocEntries.findLast((entry) => entry.heading.getBoundingClientRect().top < 140);
    tocEntries.forEach((entry) => entry.link.classList.toggle("on", entry === current));
  };
  mark();
  window.addEventListener("scroll", mark, { passive: true });
}
