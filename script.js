/* البسبوسة الذهبية — interactions */
(function () {
  "use strict";

  /* mobile nav */
  var burger = document.querySelector(".burger");
  var nav = document.querySelector(".nav");
  if (burger && nav) {
    burger.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        nav.classList.remove("is-open");
        burger.setAttribute("aria-expanded", "false");
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        nav.classList.remove("is-open");
        burger.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* reveal on scroll */
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && items.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.classList.add("is-in");
            io.unobserve(en.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    items.forEach(function (el) {
      io.observe(el);
    });
  } else {
    items.forEach(function (el) {
      el.classList.add("is-in");
    });
  }

  /* gallery lightbox */
  var gallery = document.querySelectorAll(".gallery img");
  if (gallery.length) {
    var box = document.createElement("div");
    box.className = "lightbox";
    box.innerHTML =
      '<button class="lightbox__close" aria-label="إغلاق">&times;</button><img alt="">';
    document.body.appendChild(box);
    var bigImg = box.querySelector("img");
    gallery.forEach(function (img) {
      img.addEventListener("click", function () {
        bigImg.src = img.currentSrc || img.src;
        bigImg.alt = img.alt;
        box.classList.add("is-open");
      });
    });
    box.addEventListener("click", function (e) {
      if (e.target !== bigImg) box.classList.remove("is-open");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") box.classList.remove("is-open");
    });
  }

  /* order buttons: build a whatsapp message per item */
  var wa = document.querySelector("[data-wa-number]");
  var number = wa ? wa.getAttribute("data-wa-number") : "";
  document.querySelectorAll("[data-order]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var item = btn.getAttribute("data-order");
      var price = btn.getAttribute("data-price") || "";
      var msg =
        "السلام عليكم، عايز أطلب من البسبوسة الذهبية: " +
        item +
        (price ? " — " + price + " ج.م" : "");
      window.open("https://wa.me/" + number + "?text=" + encodeURIComponent(msg), "_blank");
    });
  });

  /* contact form -> whatsapp */
  var form = document.querySelector("#orderForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var d = new FormData(form);
      var msg =
        "طلب من موقع البسبوسة الذهبية\n" +
        "الاسم: " + (d.get("name") || "") + "\n" +
        "التليفون: " + (d.get("phone") || "") + "\n" +
        "الفرع: " + (d.get("branch") || "") + "\n" +
        "الطلب: " + (d.get("order") || "") + "\n" +
        "ملاحظات: " + (d.get("notes") || "");
      window.open("https://wa.me/" + number + "?text=" + encodeURIComponent(msg), "_blank");
    });
  }

  /* menu category tabs */
  var tabs = document.querySelectorAll(".menu-tabs a");
  if (tabs.length && "IntersectionObserver" in window) {
    var blocks = document.querySelectorAll(".menu-block");
    var setActive = function (id) {
      tabs.forEach(function (t) {
        t.classList.toggle("is-active", t.getAttribute("href") === "#" + id);
      });
    };
    var bo = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) setActive(en.target.id);
        });
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    blocks.forEach(function (b) {
      bo.observe(b);
    });
  }

  /* year */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
