
document.addEventListener("DOMContentLoaded", () => {

  // =====================================
  // 1. MOBILE NAVIGATION
  // =====================================

  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("active");
      menuToggle.classList.toggle("active");
    });

    navLinks.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.classList.remove("active");
      });
    });
  }


  // =====================================
  // 2. TYPING ANIMATION
  // =====================================

  const roleElement = document.querySelector("#typedRole");

  if (roleElement) {
    const roles = [
      "Frontend Development",
      "Web Design",
      "Creative UI Development",
      "Full Stack Development"
    ];

    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    roleElement.textContent = "";

    function typeRole() {
      const currentRole = roles[roleIndex];

      charIndex += isDeleting ? -1 : 1;

      roleElement.textContent =
        currentRole.substring(0, charIndex);

      let speed = isDeleting ? 45 : 90;

      if (!isDeleting && charIndex === currentRole.length) {
        isDeleting = true;
        speed = 1600;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        speed = 400;
      }

      setTimeout(typeRole, speed);
    }

    typeRole();
  }


  // =====================================
  // 3. HEADER SCROLL EFFECT
  // =====================================

  const header = document.querySelector(".site-header");

  function updateHeader() {
    if (header) {
      header.classList.toggle("scrolled", window.scrollY > 30);
    }
  }

  updateHeader();


  // =====================================
  // 4. SCROLL PROGRESS BAR
  // =====================================

  const progressBar = document.createElement("div");

  progressBar.className = "scroll-progress";
  document.body.appendChild(progressBar);

  function updateProgress() {
    const scrollable =
      document.documentElement.scrollHeight - window.innerHeight;

    const progress = scrollable > 0
      ? (window.scrollY / scrollable) * 100
      : 0;

    progressBar.style.width = `${progress}%`;
  }

  updateProgress();


  // =====================================
  // 5. SCROLL REVEAL
  // =====================================

  const revealElements = document.querySelectorAll(
    ".reveal, .reveal-left, .reveal-right"
  );

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealElements.forEach(element => {
      revealObserver.observe(element);
    });
  } else {
    revealElements.forEach(element => {
      element.classList.add("visible");
    });
  }


  // =====================================
  // 6. ANIMATED STATISTICS
  // =====================================

  const statNumbers = document.querySelectorAll(
    ".stat-card strong"
  );

  function animateCounter(element) {
    if (element.dataset.counterDone) return;

    const textNode = Array.from(element.childNodes)
      .find(node => node.nodeType === Node.TEXT_NODE);

    if (!textNode) return;

    const original = textNode.textContent.trim();
    const match = original.match(/^(\D*)(\d+)(.*)$/);

    if (!match) return;

    const prefix = match[1];
    const target = Number(match[2]);
    const suffix = match[3];

    element.dataset.counterDone = "true";

    const duration = 1400;
    const startTime = performance.now();

    function updateCounter(now) {
      const progress = Math.min(
        (now - startTime) / duration,
        1
      );

      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(target * eased);

      textNode.textContent =
        `${prefix}${String(current).padStart(match[2].length, "0")}${suffix}`;

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        textNode.textContent = original;
      }
    }

    requestAnimationFrame(updateCounter);
  }

  if ("IntersectionObserver" in window) {
    const counterObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.6 }
    );

    statNumbers.forEach(element => {
      counterObserver.observe(element);
    });
  }


  // =====================================
  // 7. FLOATING BACKGROUND PARTICLES
  // =====================================

  const particleLayer = document.createElement("div");

  particleLayer.className = "particle-layer";
  document.body.prepend(particleLayer);

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const mobileDevice = window.matchMedia(
    "(max-width: 700px)"
  ).matches;

  if (!reducedMotion) {
    const particleCount = mobileDevice ? 8 : 16;

    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement("span");

      particle.className = "particle";

      particle.style.left = `${Math.random() * 100}%`;
      particle.style.animationDuration =
        `${10 + Math.random() * 12}s`;

      particle.style.animationDelay =
        `${Math.random() * 12}s`;

      particleLayer.appendChild(particle);
    }
  }


  // =====================================
  // 8. RESUME / CERTIFICATE PREVIEW
  // =====================================

  document.querySelectorAll("[data-preview]")
    .forEach(button => {
      button.addEventListener("click", () => {
        const targetId =
          button.getAttribute("data-preview")

        const preview = document.getElementById(targetId);

        if (!preview) return;

        const isHidden = preview.hidden;

        preview.hidden = !isHidden;

        button.textContent = isHidden
          ? "Hide Preview"
          : "View Preview";
      });
    });


  // =====================================
  // 9. ACTIVE NAVIGATION
  // =====================================

  const sections = document.querySelectorAll("section[id]");
  const navigationLinks =
    document.querySelectorAll(".nav-links a");

  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            navigationLinks.forEach(link => {
              link.classList.toggle(
                "active",
                link.getAttribute("href") ===
                `#${entry.target.id}`
              );
            });
          }
        });
      },
      { threshold: 0.35 }
    );

    sections.forEach(section => {
      sectionObserver.observe(section);
    });
  }


  // =====================================
  // 10. BACK TO TOP
  // =====================================

  const backToTop =
    document.querySelector("#backToTop");

  if (backToTop) {
    function updateBackToTop() {
      backToTop.classList.toggle(
        "show",
        window.scrollY > 400
      );
    }

    updateBackToTop();

    backToTop.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    });
  }


  // =====================================
  // 11. CURRENT YEAR
  // =====================================

  const yearElement =
    document.querySelector("#year");

  if (yearElement) {
    yearElement.textContent =
      new Date().getFullYear();
  }


  // =====================================
  // 12. SMOOTH INTERNAL LINKS
  // =====================================

  document.querySelectorAll('a[href^="#"]')
    .forEach(link => {
      link.addEventListener("click", event => {
        const targetId = link.getAttribute("href");

        if (!targetId || targetId === "#") return;

        const target = document.querySelector(targetId);

        if (target) {
          event.preventDefault();

          target.scrollIntoView({
            behavior: "smooth",
            block: "start"
          });
        }
      });
    });


  // =====================================
  // 13. OPTIMIZED SCROLL LISTENER
  // =====================================

  let scrollTicking = false;

  window.addEventListener("scroll", () => {
    if (!scrollTicking) {
      window.requestAnimationFrame(() => {
        updateHeader();
        updateProgress();

        if (backToTop) {
          updateBackToTop();
        }

        scrollTicking = false;
      });

      scrollTicking = true;
    }
  }, { passive: true });

});


// SPLIT SCREEN WELCOME INTRO

const welcomeIntro = document.getElementById("welcomeIntro");

if (welcomeIntro) {
    document.body.classList.add("intro-active");

    setTimeout(() => {
        welcomeIntro.classList.add("is-leaving");
        document.body.classList.remove("intro-active");
    }, 1500);

    setTimeout(() => {
        welcomeIntro.classList.add("is-hidden");
        welcomeIntro.remove();
    }, 2800);
}


/* =================================
   ENERGY PORTAL DOWNLOAD SYSTEM
================================= */

const energyButtons = document.querySelectorAll(".energy-download");

const energyOverlay = document.createElement("div");

energyOverlay.className = "energy-portal-overlay";

energyOverlay.innerHTML = `
    <div class="energy-portal">
        <div class="portal-particles"></div>
        <div class="portal-ring"></div>
        <div class="portal-core"></div>

        <div class="portal-message">
            OPENING PORTAL
            <small>Preparing your download...</small>
        </div>
    </div>
`;

document.body.appendChild(energyOverlay);

energyButtons.forEach(button => {

    button.addEventListener("click", function (event) {

        event.preventDefault();

        if (button.dataset.busy === "true") return;

        button.dataset.busy = "true";

        const portal = energyOverlay.querySelector(".energy-portal");
        const message = energyOverlay.querySelector(".portal-message");

        const file = button.getAttribute("href");
        const filename = button.getAttribute("download");
        const name = button.dataset.downloadName;

        portal.classList.remove("portal-success");

        message.innerHTML = `
            OPENING PORTAL
            <small>Preparing ${name}...</small>
        `;

        energyOverlay.classList.add("active");

        setTimeout(() => {

            const downloadLink = document.createElement("a");

            downloadLink.href = file;
            downloadLink.download = filename;

            document.body.appendChild(downloadLink);
            downloadLink.click();
            downloadLink.remove();

            portal.classList.add("portal-success");

            message.innerHTML = `
                ✓ DOWNLOAD STARTED
                <small>${name} is ready!</small>
            `;

        }, 700);

        setTimeout(() => {

            energyOverlay.classList.remove("active");
            button.dataset.busy = "false";

        }, 2300);

    });

});




/* =================================
   PROJECT SPOTLIGHT MOUSE TRACKING
================================= */

document.querySelectorAll(".project-card").forEach(card => {

    card.addEventListener("mousemove", event => {

        const rect = card.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        card.style.setProperty("--mouse-x", `${x}px`);
        card.style.setProperty("--mouse-y", `${y}px`);

    });

});





/* =========================================
   JOURNEY TIMELINE REVEAL ANIMATION
========================================= */

const journeyItems = document.querySelectorAll(
    ".segmented-pulse-timeline .timeline-item"
);

if ("IntersectionObserver" in window) {
    const journeyObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("journey-visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    journeyItems.forEach((item, index) => {
        item.classList.add("journey-hidden");
        item.style.setProperty("--journey-delay", `${index * 160}ms`);
        journeyObserver.observe(item);
    });
} else {
    journeyItems.forEach(item => {
        item.classList.add("journey-visible");
    });
}





/* =========================================
   JOURNEY ACTIVE MILESTONE EFFECT
========================================= */

const journeyTimeline = document.querySelector(
    ".segmented-pulse-timeline"
);

if (journeyTimeline) {
    const journeyCards = journeyTimeline.querySelectorAll(".timeline-item");
    const railSegments = journeyTimeline.querySelectorAll(".rail-segment");

    const activeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;

            journeyCards.forEach(card => {
                card.classList.remove("journey-active");
            });

            railSegments.forEach(segment => {
                segment.classList.remove("rail-active");
            });

            const activeCard = entry.target;
            activeCard.classList.add("journey-active");

            const cardIndex = [...journeyCards].indexOf(activeCard);

            const segmentIndex = Math.round(
                cardIndex * (railSegments.length - 1) /
                Math.max(journeyCards.length - 1, 1)
            );

            railSegments[segmentIndex]?.classList.add("rail-active");
        });
    }, {
        threshold: 0.55
    });

    journeyCards.forEach(card => {
        activeObserver.observe(card);
    });
}
