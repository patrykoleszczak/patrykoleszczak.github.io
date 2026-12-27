// Mobile menu
(function () {
  var btn = document.querySelector(".menu-btn");
  var list = document.getElementById("nav-links");
  if (!btn || !list) return;
  function close() { list.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); }
  btn.addEventListener("click", function () {
    var open = list.classList.toggle("open");
    btn.setAttribute("aria-expanded", open ? "true" : "false");
  });
  list.addEventListener("click", function (e) { if (e.target.tagName === "A") close(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
})();

// Email address assembled in the browser to keep it away from simple scrapers
(function () {
  var el = document.getElementById("mail");
  if (!el) return;
  var a = "patrykoleszczak97" + "@" + "gmail.com";
  el.href = "mailto:" + a + "?subject=" + encodeURIComponent("Fabric project");
  document.getElementById("mail-text").textContent = a;
})();
