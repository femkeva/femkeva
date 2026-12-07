// You do not need to change this file.
// It gives the class "in-beeld" to each element with data-anim
// when it is on the screen, and takes it away when it goes off the screen.
(function () {
  document.querySelectorAll(".rand").forEach(function (r) { r.setAttribute("data-anim", "schuif"); });
  if (!("IntersectionObserver" in window)) {
    document.querySelectorAll("[data-anim]").forEach(function (el) { el.classList.add("in-beeld"); });
    return;
  }
  // A hidden "schrijven" text does not count as on the screen,
  // so for that one we watch the block around it.
  var doel = new Map();
  var kijker = new IntersectionObserver(function (dingen) {
    dingen.forEach(function (d) { doel.get(d.target).forEach(function (el) { el.classList.toggle("in-beeld", d.isIntersecting); }); });
  }, { threshold: 0.15 });
  document.querySelectorAll("[data-anim]").forEach(function (el) {
    var kijk = el.getAttribute("data-anim") === "schrijven" ? el.parentElement : el;
    if (!doel.has(kijk)) { doel.set(kijk, []); kijker.observe(kijk); }
    doel.get(kijk).push(el);
  });
})();
