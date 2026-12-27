
/* =========================================================
   PRIYANSHU DUBEY — PORTFOLIO
   Shared JavaScript for all pages
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

  /* -------------------------
     1. FOOTER YEAR
  ------------------------- */

  const yearElement = document.getElementById("year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }


  /* -------------------------
     2. ACTIVE NAVIGATION
  ------------------------- */

  const currentPage = window.location.pathname
    .split("/")
    .pop()
    .toLowerCase() || "index.html";

  const navLinks = document.querySelectorAll(
    ".nav-links a, header nav a, .menu > div a"
  );

  navLinks.forEach((link) => {
    const linkPage = link.getAttribute("href");

    if (!linkPage) return;

    const normalizedLink = linkPage.split("/").pop().toLowerCase();

    if (normalizedLink === currentPage) {
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
    } else {
      link.classList.remove("active");
      link.removeAttribute("aria-current");
    }
  });

  // Highlight the About dropdown for its three pages.
  const aboutPages = [
    "about.html",
    "experience.html",
    "education.html"
  ];

  const aboutMenu = document.querySelector(".menu");
  const aboutSummary = document.querySelector(".menu summary");

  if (aboutPages.includes(currentPage) && aboutSummary) {
    aboutSummary.classList.add("active");
  }

  // Highlight Home when index.html is open.
  if (currentPage === "index.html") {
    document.querySelectorAll(".nav-links a, header nav a").forEach((link) => {
      const href = link.getAttribute("href");

      if (href === "index.html") {
        link.classList.add("active");
        link.setAttribute("aria-current", "page");
      }
    });
  }


  /* -------------------------
     3. MOBILE NAVIGATION
  ------------------------- */

  const menuToggle = document.getElementById("menuToggle");
  const navLinksContainer = document.getElementById("navLinks");

  if (menuToggle && navLinksContainer) {

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");

    menuToggle.addEventListener("click", () => {
      const isOpen = navLinksContainer.classList.toggle("open");

      menuToggle.classList.toggle("active", isOpen);
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
      );
    });

    // Close the mobile menu after clicking a navigation link.
    navLinksContainer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinksContainer.classList.remove("open");
        menuToggle.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
      });
    });

    // Close the menu when clicking outside it.
    document.addEventListener("click", (event) => {
      const clickedInsideMenu = navLinksContainer.contains(event.target);
      const clickedToggle = menuToggle.contains(event.target);

      if (!clickedInsideMenu && !clickedToggle) {
        navLinksContainer.classList.remove("open");
        menuToggle.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
      }
    });

    // Close the menu with Escape.
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        navLinksContainer.classList.remove("open");
        menuToggle.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
      }
    });
  }


  /* -------------------------
     4. ABOUT DROPDOWN
  ------------------------- */

  const dropdown = document.querySelector(".menu");

  if (dropdown) {

    // Close dropdown when clicking outside.
    document.addEventListener("click", (event) => {
      if (!dropdown.contains(event.target)) {
        dropdown.removeAttribute("open");
      }
    });

    // Close dropdown with Escape.
    dropdown.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        dropdown.removeAttribute("open");
        dropdown.querySelector("summary")?.focus();
      }
    });

    // Close after selecting a dropdown link.
    dropdown.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        dropdown.removeAttribute("open");
      });
    });
  }


  /* -------------------------
     5. CERTIFICATE VIEWER
  ------------------------- */

  const certificateButtons = document.querySelectorAll(".view");

  if (certificateButtons.length > 0) {

    // Create the certificate viewer only once.
    const modal = document.createElement("div");

    modal.className = "certificate-modal";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-label", "Certificate viewer");

    modal.innerHTML = `
      <div class="certificate-modal-content">
        <button
          class="certificate-close"
          type="button"
          aria-label="Close certificate viewer"
        >&times;</button>

        <img src="" alt="Certificate">

        <h2></h2>
      </div>
    `;

    document.body.appendChild(modal);

    const modalImage = modal.querySelector("img");
    const modalTitle = modal.querySelector("h2");
    const closeButton = modal.querySelector(".certificate-close");

    let previouslyFocusedElement = null;

    // Open certificate.
    certificateButtons.forEach((button) => {

      button.addEventListener("click", () => {

        const imageSource = button.getAttribute("data-src");
        const imageTitle = button.getAttribute("data-title");

        if (!imageSource) {
          console.error("Certificate image source is missing.");
          return;
        }

        previouslyFocusedElement = document.activeElement;

        modalImage.src = imageSource;
        modalImage.alt = imageTitle || "Certificate";

        modalTitle.textContent =
          imageTitle || "Certificate";

        modal.classList.add("active");
        document.body.style.overflow = "hidden";

        closeButton.focus();

      });

    });

    // Close certificate viewer.
    function closeCertificateViewer() {

      modal.classList.remove("active");
      document.body.style.overflow = "";

      modalImage.src = "";

      if (previouslyFocusedElement) {
        previouslyFocusedElement.focus();
      }
    }

    closeButton.addEventListener("click", closeCertificateViewer);

    // Close when clicking outside the certificate.
    modal.addEventListener("click", (event) => {

      if (event.target === modal) {
        closeCertificateViewer();
      }

    });

    // Close using Escape.
    document.addEventListener("keydown", (event) => {

      if (
        event.key === "Escape" &&
        modal.classList.contains("active")
      ) {
        closeCertificateViewer();
      }

    });

  }


  /* -------------------------
     6. IMAGE FALLBACK
  ------------------------- */

  document.querySelectorAll("img").forEach((image) => {

    image.addEventListener("error", () => {

      if (image.dataset.fallbackUsed === "true") {
        return;
      }

      const fallback = image.getAttribute("data-fallback");

      if (fallback) {
        image.dataset.fallbackUsed = "true";
        image.src = fallback;
      }

    });

  });


  /* -------------------------
     7. CURRENT PAGE READY
  ------------------------- */

  document.body.classList.add("page-loaded");

});
