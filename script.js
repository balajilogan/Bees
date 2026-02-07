const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
const scrollTopBtn = document.querySelector(".scroll-top");
const revealEls = document.querySelectorAll("section, .card, .case-card, .quote-card, .step");
const stats = document.querySelectorAll("[data-count]");
const bars = document.querySelectorAll("[data-chart] .bar");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.addEventListener("click", (event) => {
    if (event.target.tagName === "A") {
      navLinks.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

revealEls.forEach((el) => {
  el.classList.add("reveal");
  observer.observe(el);
});

const animateStats = () => {
  stats.forEach((stat) => {
    const raw = stat.dataset.count;
    if (!raw) return;

    const value = Number(raw);
    const isDecimal = raw.includes(".");
    const suffix = stat.textContent.replace(/[0-9.]/g, "");
    let current = 0;

    const step = () => {
      current += value / 40;
      if (current >= value) {
        stat.textContent = `${raw}${suffix}`;
        return;
      }
      stat.textContent = `${(isDecimal ? current.toFixed(1) : Math.floor(current))}${suffix}`;
      requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  });
};

const chartObserver = new IntersectionObserver(
  (entries, chartObs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        bars.forEach((bar) => {
          bar.style.transform = "scaleY(1)";
        });
        animateStats();
        chartObs.disconnect();
      }
    });
  },
  { threshold: 0.4 }
);

const chart = document.querySelector("[data-chart]");
if (chart) {
  chartObserver.observe(chart);
}

const path = window.location.pathname.split("/").pop() || "index.html";
const normalized = path === "" ? "index.html" : path;

document.querySelectorAll(".nav-links a").forEach((link) => {
  const href = link.getAttribute("href");
  if (href === normalized) {
    link.classList.add("active");
  }
});

const scrollHandler = () => {
  const y = window.scrollY;
  if (scrollTopBtn) {
    scrollTopBtn.classList.toggle("show", y > 420);
  }
};

window.addEventListener("scroll", scrollHandler, { passive: true });
scrollHandler();

if (scrollTopBtn) {
  scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}
