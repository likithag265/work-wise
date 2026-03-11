document.addEventListener("DOMContentLoaded", () => {

  const header = document.getElementById("header");
  const hamburger = document.getElementById("hamburger");
  const sidebar = document.getElementById("slidingSidebar");
  const overlay = document.getElementById("sidebarOverlay");
  const closeBtn = document.getElementById("closeSidebar");

  const searchBtn = document.getElementById("searchBtn");
  const searchContainer = document.getElementById("searchContainer");
  const searchInput = document.getElementById("searchInput");

  const themeToggle = document.getElementById("themeToggle");

  const loginBtn = document.getElementById("loginBtn");
  const profileDropdown = document.getElementById("profileDropdown");

  // ======================
  // Sticky Scroll Effect
  // ======================
  window.addEventListener("scroll", () => {
    if (!header) return;
    if (window.scrollY > 60) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });

  // ======================
  // Sidebar Toggle
  // ======================
  function toggleSidebar() {
    if (!sidebar) return;
    sidebar.classList.toggle("active");
    hamburger?.classList.toggle("active");
    overlay?.classList.toggle("active");

    document.body.style.overflow =
      sidebar.classList.contains("active") ? "hidden" : "auto";
  }

  hamburger?.addEventListener("click", toggleSidebar);
  closeBtn?.addEventListener("click", toggleSidebar);
  overlay?.addEventListener("click", toggleSidebar);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") toggleSidebar();
  });

  // ======================
  // Search Animation
  // ======================
  let searchOpen = false;

  searchBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    searchOpen = !searchOpen;

    if (searchOpen) {
      searchContainer.classList.add("active");
      setTimeout(() => searchInput?.focus(), 300);
    } else {
      searchContainer.classList.remove("active");
    }
  });

  document.addEventListener("click", (e) => {
    if (
      searchOpen &&
      searchContainer &&
      !searchContainer.contains(e.target)
    ) {
      searchContainer.classList.remove("active");
      searchOpen = false;
    }
  });

  // ======================
  // Dark Mode Toggle
  // ======================
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
  }

  themeToggle?.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    const theme = document.body.classList.contains("dark-mode")
      ? "dark"
      : "light";

    localStorage.setItem("theme", theme);
  });

  // ======================
  // Login Demo
  // ======================
  let loggedIn = false;

  loginBtn?.addEventListener("click", () => {
    if (!loggedIn) {
      setTimeout(() => {
        loggedIn = true;
        loginBtn.style.display = "none";
        if (profileDropdown) profileDropdown.style.display = "block";
      }, 500);
    }
  });

  // ======================
  // Smooth Anchor Scroll
  // ======================
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", function (e) {
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  console.log("✅ Premium Dribbble Header Ready");

});