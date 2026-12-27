// Mobile menu
const menuBtn = document.getElementById("menuBtn");
const navMenu = document.querySelector(".nav nav");
menuBtn.addEventListener("click", () => {
    const open = navMenu.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open);
});
navMenu.addEventListener("click", (e) => {
    if (e.target.tagName === "A") {
        navMenu.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
    }
});

// Color theme button: green <-> wine
document.getElementById("themeBtn").addEventListener("click", () => {
    const root = document.documentElement;
    root.dataset.theme = root.dataset.theme === "wine" ? "" : "wine";
});

// Letters that move on hover (every element with class "split")
document.querySelectorAll(".split").forEach((el) => {
    const text = el.textContent;
    el.setAttribute("aria-label", text);
    el.innerHTML = text.split(" ").map((word) =>
        `<span class="w" aria-hidden="true">${[...word].map((ch) => `<span class="l">${ch}</span>`).join("")}</span>`
    ).join(" ");
});

// Navbar border on scroll
const nav = document.getElementById("nav");
window.addEventListener("scroll", () => nav.classList.toggle("scrolled", window.scrollY > 10));

// Active link
const links = document.querySelectorAll("#navLinks a");
const spy = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
        if (en.isIntersecting) links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
    });
}, { rootMargin: "-45% 0px -50% 0px" });
document.querySelectorAll("main section[id]").forEach((s) => spy.observe(s));

// Count-up numbers
const counter = new IntersectionObserver((entries, obs) => {
    entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const el = en.target, end = +el.dataset.count, suffix = el.dataset.suffix || "";
        (function tick(start) {
            requestAnimationFrame((now) => {
                const p = Math.min((now - start) / 1200, 1);
                el.textContent = Math.round(end * p) + (p === 1 ? suffix : "");
                if (p < 1) tick(start);
            });
        })(performance.now());
        obs.unobserve(el);
    });
}, { threshold: 0.6 });
document.querySelectorAll("[data-count]").forEach((el) => counter.observe(el));

// Contact form opens the visitor's email app. Change the address below.
const EMAIL = "your@email.com";
document.getElementById("contactForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const d = new FormData(e.target);
    location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("Portfolio message from " + d.get("name"))}&body=${encodeURIComponent(d.get("message"))}`;
});

document.getElementById("year").textContent = new Date().getFullYear();