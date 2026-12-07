// You do not need to change this file.
// It gives the class "in-beeld" to each element with data-anim
// when it is on the screen, and takes it away when it goes off the screen.
(function () {
  document.querySelectorAll(".rand").forEach(function (r) { r.setAttribute("data-anim", "schuif"); });
  if (!("IntersectionObserver" in window)) {
    document.querySelectorAll("[data-anim]").forEach(function (el) { el.classList.add("in-beeld"); });
    return;
  }
  var kijker = new IntersectionObserver(function (dingen) {
    dingen.forEach(function (d) { d.target.classList.toggle("in-beeld", d.isIntersecting); });
  }, { threshold: 0.15 });
  document.querySelectorAll("[data-anim]").forEach(function (el) { kijker.observe(el); });
})();
