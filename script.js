document.addEventListener("DOMContentLoaded", () => {
  const header = document.getElementById("site-header");
  const mobileToggle = document.getElementById("mobile-menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  const iconMenu = document.getElementById("icon-menu");
  const iconClose = document.getElementById("icon-close");
  const navLinks = document.querySelectorAll("[data-nav-link]");
  const loginModal = document.getElementById("login-modal");
  const openLoginButtons = document.querySelectorAll("[data-open-login]");
  const toast = document.getElementById("toast");

  // Sticky header shadow on scroll
  const handleScroll = () => {
    if (window.scrollY > 12) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  };
  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  // Mobile hamburger toggle
  const setMenuOpen = (isOpen) => {
    mobileMenu.classList.toggle("open", isOpen);
    mobileMenu.inert = !isOpen;
    mobileToggle.setAttribute("aria-expanded", String(isOpen));
    iconMenu.classList.toggle("hidden", isOpen);
    iconClose.classList.toggle("hidden", !isOpen);
  };

  mobileToggle?.addEventListener("click", () => {
    const isOpen = mobileMenu.classList.contains("open");
    setMenuOpen(!isOpen);
  });

  // Update active nav link pill smoothly
  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      const target = link.getAttribute("data-nav-target");
      if (!target) return;

      // Keep smooth anchor navigation if section exists
      const sectionEl = document.querySelector(target);
      if (!sectionEl) {
        e.preventDefault();
        showToast(`${link.textContent.trim()} section preview — coming soon.`);
        setMenuOpen(false);
        return;
      }

      navLinks.forEach((item) => {
        item.classList.toggle("active", item.getAttribute("data-nav-target") === target);
        item.setAttribute(
          "aria-current",
          item.getAttribute("data-nav-target") === target ? "page" : "false"
        );
      });

      if (mobileMenu.classList.contains("open")) {
        setMenuOpen(false);
      }
    });
  });

  // Subtle toast notification helper
  let toastTimeout;
  const showToast = (message) => {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.remove("opacity-0", "translate-y-3", "pointer-events-none");
    toast.classList.add("opacity-100", "translate-y-0");
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toast.classList.add("opacity-0", "translate-y-3", "pointer-events-none");
      toast.classList.remove("opacity-100", "translate-y-0");
    }, 2800);
  };

  openLoginButtons.forEach((button) => {
    button.addEventListener("click", () => loginModal.showModal());
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !loginModal.open && mobileMenu.classList.contains("open")) {
      setMenuOpen(false);
      mobileToggle.focus();
    }
  });

  // Learn More button gentle feedback
  document.getElementById("learn-more-btn")?.addEventListener("click", (e) => {
    e.preventDefault();
    showToast("ElderCare helps staff schedule, administer, and track resident medications.");
  });
});
