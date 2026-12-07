// You do not need to change this file.
// If a photo or video is not in the "fotos" folder yet,
// this file gets it from the old Canva site.
(function () {
  var CANVA = "https://puffin-dmskxd.my.canva.site/";
  var FILES = {
  "fotos/home-portret.jpg": "_assets/media/6fced3f57943b988a47cb4782a63032a.jpg",
  "fotos/home-taxatiedag.jpg": "_assets/media/a77d141a339d3f71f06a15289756eea7.jpg",
  "fotos/home-even-over-tilburg.jpg": "_assets/media/1fcbc546fe0ff6ffd87f0784d0d8fbf5.jpg",
  "fotos/home-flitspaal.jpg": "_assets/media/a89b0b682dceaabad2f60400352f28b4.jpg",
  "fotos/home-wethouder.jpg": "_assets/media/edb236291b182fbdea61b8e9a614034d.jpg",
  "fotos/home-afvalhelden.jpg": "_assets/media/2993523ab0ed2ae68053e01897e78c29.jpg",
  "fotos/artikel-sterrenkijkdagen.jpg": "_assets/media/17581f38e4e36f3cb69d1a8a657c2be8.jpg",
  "fotos/artikel-voedselbank.jpg": "_assets/media/7eed4433fdbfa26f3c727c50d47fe93f.jpg",
  "fotos/artikel-avondvierdaagse.jpg": "_assets/media/978b308d6b331a2be434eaadf4c3845f.jpg",
  "fotos/artikel-queergeschiedenis.jpg": "_assets/media/51e1d574cca288bf117a0e3d6e20673d.jpg",
  "fotos/video-shrekconcert.mp4": "_assets/video/30fadf564c1414acbe4ce3389a4e061a.mp4",
  "fotos/video-shrekconcert.jpg": "_assets/video/6bdf4f7fcee97ce69e2c6a1b7e5d114e.jpg",
  "fotos/video-teletubbiepark.mp4": "_assets/video/a323cc5fa6c73a1abde2b475b4869243.mp4",
  "fotos/video-teletubbiepark.jpg": "_assets/video/2ece9128bd90452cee3c3f1fbd19bbe6.jpg",
  "fotos/video-fantasynight.mp4": "_assets/video/b987d56f29dd496d34fb7e843e5d71c6.mp4",
  "fotos/video-fantasynight.jpg": "_assets/video/b8f8e64600017126d9b00983aec18610.jpg",
  "fotos/video-afvalhelden.mp4": "_assets/video/3f6071d0b0b7380db3ede97971e3e9ac.mp4",
  "fotos/video-afvalhelden.jpg": "_assets/video/ff73604911f3e8f08b0197d9049961cd.jpg",
  "fotos/foto-1.jpg": "_assets/media/c036ce8d461974b7ef877341d71380d6.jpg",
  "fotos/foto-2.jpg": "_assets/media/6a444f9ad1149819ee7e8417c0c680d7.jpg",
  "fotos/foto-3.jpg": "_assets/media/1d5092eef12008b8e6660691d9d74d65.jpg",
  "fotos/foto-4.jpg": "_assets/media/96eae010a9e6e2b6039c2a58696925c8.jpg",
  "fotos/foto-5.jpg": "_assets/media/a897e0a3ccd3e1d0a2933b2799374d76.jpg",
  "fotos/foto-6.jpg": "_assets/media/3cbf3b94dd40a3787d087a5ba2c4a9c9.jpg",
  "fotos/foto-7.jpg": "_assets/media/1a2638f3f36e263021d064f2654ddfb4.jpg",
  "fotos/foto-8.jpg": "_assets/media/1adc6b5e26469f32ecf02fc1e496ee19.jpg",
  "fotos/foto-9.jpg": "_assets/media/3d3356d38af19f3ab1a5668ee9150c9e.jpg"
};
  function fix(el, attr) {
    var v = el.getAttribute(attr);
    if (v && FILES[v] && !el.dataset.canva) { el.dataset.canva = "1"; el.setAttribute(attr, CANVA + FILES[v]); }
  }
  document.querySelectorAll("img").forEach(function (img) {
    img.addEventListener("error", function () { fix(img, "src"); });
    if (img.complete && !img.naturalWidth) fix(img, "src");
  });
  document.querySelectorAll("video").forEach(function (v) {
    fetch(v.getAttribute("src"), { method: "HEAD" }).then(function (r) {
      if (!r.ok) { fix(v, "src"); fix(v, "poster"); }
    }).catch(function () { fix(v, "src"); fix(v, "poster"); });
  });
})();
