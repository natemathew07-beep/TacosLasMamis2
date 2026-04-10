const navToggle = document.getElementById("navToggle");
const mobileNavPanel = document.getElementById("mobileNavPanel");
const deviceOverlay = document.getElementById("deviceOverlay");
const navLinks = document.querySelectorAll(".main-nav a, .mobile-nav-panel a");
const revealItems = document.querySelectorAll(
  ".hero-content, .quick-actions, .features, .about-section, .menu-section, .gallery-section, .visit-section, .site-footer"
);
const header = document.querySelector(".site-header");

// GLOBAL so inline onclick can find it
function applyMode(mode) {
  document.body.classList.remove("mobile-mode", "desktop-mode");

  if (mode === "mobile") {
    document.body.classList.add("mobile-mode");
  } else {
    document.body.classList.add("desktop-mode");
  }

  try {
    localStorage.setItem("siteMode", mode);
  } catch (e) {}

  if (deviceOverlay) {
    deviceOverlay.style.opacity = "0";
    deviceOverlay.style.visibility = "hidden";
    deviceOverlay.style.pointerEvents = "none";
  }
}

window.applyMode = applyMode;

// MOBILE NAV TOGGLE
if (navToggle && mobileNavPanel) {
  navToggle.addEventListener("click", () => {
    mobileNavPanel.classList.toggle("active");

    const icon = navToggle.querySelector("i");
    if (icon) {
      if (mobileNavPanel.classList.contains("active")) {
        icon.classList.remove("fa-bars");
        icon.classList.add("fa-xmark");
      } else {
        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");
      }
    }
  });
}

// CLOSE MOBILE NAV WHEN LINK CLICKED
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (mobileNavPanel) {
      mobileNavPanel.classList.remove("active");
    }

    if (navToggle) {
      const icon = navToggle.querySelector("i");
      if (icon) {
        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");
      }
    }
  });
});

// SHOW SAVED MODE OR OVERLAY
window.addEventListener("load", () => {
  let savedMode = null;

  try {
    savedMode = localStorage.getItem("siteMode");
  } catch (e) {}

  if (savedMode === "mobile" || savedMode === "desktop") {
    applyMode(savedMode);
  } else if (deviceOverlay) {
    deviceOverlay.style.opacity = "1";
    deviceOverlay.style.visibility = "visible";
    deviceOverlay.style.pointerEvents = "auto";
  }
});

// REVEAL ANIMATIONS
if ("IntersectionObserver" in window) {
  revealItems.forEach((item) => item.classList.add("reveal"));

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.15 }
  );

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("visible"));
}

// HEADER SHADOW ON SCROLL
window.addEventListener("scroll", () => {
  if (!header) return;

  if (window.scrollY > 20) {
    header.style.boxShadow = "0 10px 30px rgba(0,0,0,0.25)";
  } else {
    header.style.boxShadow = "none";
  }
});

// ESC CLOSES OVERLAY
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    applyMode("desktop");
  }
});