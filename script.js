document.addEventListener("DOMContentLoaded", () => {
  initFooterYear();
  initCircuitCanvas();
  initSpotlightCards();
  initTypingEffect();
  initMobileNav();
  initScrollEffects();
  initRevealAnimations();
  initCopyButtons();
  initEmailButtons();
  initContactForm();
});

function initFooterYear() {
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

/* ---------- High-Graphics Circuit Particle Canvas ---------- */
function initCircuitCanvas() {
  const canvas = document.getElementById("circuit-bg");
  if (!canvas) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let nodes = [];
  let rafId = null;

  const buildNodes = () => {
    const isMobile = width < 768;
    const count = isMobile ? 24 : Math.min(54, Math.floor((width * height) / 28000));
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.8 + 1.1,
      emerald: Math.random() > 0.7
    }));
  };

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    buildNodes();
  };

  const draw = () => {
    ctx.clearRect(0, 0, width, height);
    const maxDist = width < 768 ? 110 : 145;

    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      a.x += a.vx;
      a.y += a.vy;

      if (a.x < 0 || a.x > width) a.vx *= -1;
      if (a.y < 0 || a.y > height) a.vy *= -1;

      ctx.beginPath();
      ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
      ctx.fillStyle = a.emerald ? "rgba(0, 255, 157, 0.55)" : "rgba(0, 240, 255, 0.55)";
      ctx.fill();

      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dist = Math.hypot(dx, dy);

        if (dist < maxDist) {
          const alpha = (1 - dist / maxDist) * 0.22;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(0, 240, 255, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }

    rafId = requestAnimationFrame(draw);
  };

  resize();
  draw();

  let resizeTimer = null;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(resize, 160);
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden && rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    } else if (!document.hidden && !rafId) {
      draw();
    }
  });
}

/* ---------- Pointer Spotlight Glow on Cards ---------- */
function initSpotlightCards() {
  if (window.matchMedia("(hover: none)").matches) return;

  document.querySelectorAll(".spotlight-card").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
      card.style.setProperty("--my", `${event.clientY - rect.top}px`);
    });
  });
}

/* ---------- Typing Animation ---------- */
function initTypingEffect() {
  const typingEl = document.querySelector(".typing-animation");
  if (!typingEl) return;

  const words = [
    "Embedded Systems Engineer",
    "Python & C Developer",
    "Microcontroller Programmer",
    "ECE Graduate"
  ];

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    typingEl.textContent = words[0];
    return;
  }

  let wordIndex = 0;
  let charIndex = words[0].length;
  let isDeleting = true;

  const tick = () => {
    const current = words[wordIndex];

    if (isDeleting) {
      charIndex -= 1;
      typingEl.textContent = current.slice(0, charIndex);
      if (charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        setTimeout(tick, 220);
        return;
      }
      setTimeout(tick, 28);
    } else {
      charIndex += 1;
      typingEl.textContent = current.slice(0, charIndex);
      if (charIndex === current.length) {
        isDeleting = true;
        setTimeout(tick, 1900);
        return;
      }
      setTimeout(tick, 78);
    }
  };

  setTimeout(tick, 1800);
}

/* ---------- Mobile Navigation Drawer ---------- */
function initMobileNav() {
  const navToggle = document.getElementById("nav-toggle");
  const primaryNav = document.getElementById("primary-nav");
  const backdrop = document.getElementById("nav-backdrop");
  if (!navToggle || !primaryNav || !backdrop) return;

  const navLinks = primaryNav.querySelectorAll("a");

  const setMenuOpen = (open) => {
    primaryNav.classList.toggle("open", open);
    backdrop.classList.toggle("open", open);
    document.body.classList.toggle("nav-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
  };

  navToggle.addEventListener("click", () => {
    const isOpen = navToggle.getAttribute("aria-expanded") === "true";
    setMenuOpen(!isOpen);
  });

  backdrop.addEventListener("click", () => setMenuOpen(false));
  navLinks.forEach((link) => link.addEventListener("click", () => setMenuOpen(false)));

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && primaryNav.classList.contains("open")) {
      setMenuOpen(false);
      navToggle.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 768 && primaryNav.classList.contains("open")) {
      setMenuOpen(false);
    }
  });
}

/* ---------- Scroll Progress, Header State & Active Spy ---------- */
function initScrollEffects() {
  const header = document.getElementById("site-header");
  const progressBar = document.getElementById("scroll-progress");
  const backToTop = document.getElementById("back-to-top");
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".primary-nav .nav-link");

  const updateScrollUI = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;

    if (progressBar) progressBar.style.width = `${progress}%`;
    if (header) header.classList.toggle("scrolled", scrollTop > 20);
    if (backToTop) backToTop.classList.toggle("visible", scrollTop > 400);
  };

  window.addEventListener("scroll", updateScrollUI, { passive: true });
  updateScrollUI();

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  if ("IntersectionObserver" in window && sections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
          });
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );
    sections.forEach((section) => observer.observe(section));
  }
}

/* ---------- Reveal Animations ---------- */
function initRevealAnimations() {
  const reveals = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    reveals.forEach((el) => el.classList.add("in-view"));
    return;
  }

  const revealObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in-view");
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.05 }
  );
  reveals.forEach((el) => revealObserver.observe(el));
}

/* ---------- Copy Contact Details ---------- */
function initCopyButtons() {
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.dataset.copy;
      if (!value) return;

      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(value);
        } else {
          const temp = document.createElement("textarea");
          temp.value = value;
          temp.setAttribute("readonly", "");
          temp.style.position = "absolute";
          temp.style.left = "-9999px";
          document.body.appendChild(temp);
          temp.select();
          document.execCommand("copy");
          document.body.removeChild(temp);
        }
        showToast(`Copied: ${value}`);
      } catch {
        showToast("Could not copy to clipboard");
      }
    });
  });
}

let toastTimer = null;
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
}

/* ---------- Email Pill Reliability (mailto + auto-copy fallback) ---------- */
function initEmailButtons() {
  document.querySelectorAll(".email-action").forEach((link) => {
    link.addEventListener("click", async () => {
      const email = link.dataset.email || "narayanan1217@gmail.com";
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(email);
          showToast(`Opening mail app • Copied ${email}`);
          return;
        }
      } catch {
        // Ignore clipboard errors; native mailto still proceeds
      }
      showToast(`Email: ${email}`);
    });
  });
}

/* ---------- WhatsApp Contact Form ---------- */
function initContactForm() {
  const form = document.getElementById("contact-form");
  const successMsg = document.getElementById("success-msg");
  const waDirectLink = document.getElementById("wa-direct-link");
  if (!form) return;

  const whatsappNumber = "917812881224";
  const promptChips = document.querySelectorAll(".prompt-chip");

  promptChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const promptText = chip.dataset.prompt || "";
      if (form.message && promptText) {
        form.message.value = promptText;
        form.message.focus();
      }
      promptChips.forEach((c) => c.classList.toggle("active", c === chip));
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = (form.user_name && form.user_name.value.trim()) || "";
    const email = (form.user_email && form.user_email.value.trim()) || "";
    const message = (form.message && form.message.value.trim()) || "";

    const lines = [];
    if (name) lines.push(`Name: ${name}`);
    if (email) lines.push(`Email: ${email}`);
    if (message) lines.push(`Message: ${message}`);

    const text = lines.length > 0
      ? `Hello Narayanan,\n${lines.join("\n")}`
      : "Hello Narayanan, I visited your portfolio and would like to connect!";

    const waUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;

    if (waDirectLink) waDirectLink.href = waUrl;
    if (successMsg) successMsg.hidden = false;

    window.open(waUrl, "_blank", "noopener,noreferrer");
    showToast("Opening WhatsApp chat...");
  });
}
