(function () {
  function initDarkMode() {
    var toggle = document.getElementById("darkToggle");
    var iconMoon = document.querySelector("#darkToggle .icon-moon");
    var iconSun = document.querySelector("#darkToggle .icon-sun");
    if (!toggle) return;

    if (localStorage.getItem("dark") === "true") {
      document.body.classList.add("dark");
      if (iconMoon) iconMoon.style.display = "none";
      if (iconSun) iconSun.style.display = "";
    } else {
      if (iconSun) iconSun.style.display = "none";
    }

    toggle.addEventListener("click", function () {
      document.body.classList.toggle("dark");
      var isDark = document.body.classList.contains("dark");
      localStorage.setItem("dark", isDark);
      if (iconMoon) iconMoon.style.display = isDark ? "none" : "";
      if (iconSun) iconSun.style.display = isDark ? "" : "none";
    });
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initDarkMode);
  } else {
    initDarkMode();
  }
})();
