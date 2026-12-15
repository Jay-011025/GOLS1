/* GOLS site script: theme toggle (remembered between pages) and mobile menu. */
(function () {
  var root = document.documentElement;

  function savedTheme() {
    try { return localStorage.getItem("gols-theme"); } catch (e) { return null; }
  }

  var theme = savedTheme() ||
    (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  root.setAttribute("data-theme", theme);

  var themeToggle = document.querySelector("[data-theme-toggle]");
  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      theme = theme === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", theme);
      try { localStorage.setItem("gols-theme", theme); } catch (e) {}
    });
  }

  var menuButton = document.querySelector(".mobile-menu-toggle");
  var nav = document.getElementById("site-nav");
  if (!menuButton || !nav) return;

  function setOpen(open) {
    nav.classList.toggle("is-open", open);
    menuButton.setAttribute("aria-expanded", open ? "true" : "false");
  }

  menuButton.addEventListener("click", function () {
    setOpen(!nav.classList.contains("is-open"));
  });

  nav.addEventListener("click", function (event) {
    if (event.target.closest("a")) setOpen(false);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && nav.classList.contains("is-open")) {
      setOpen(false);
      menuButton.focus();
    }
  });
})();
