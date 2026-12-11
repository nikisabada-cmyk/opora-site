(function(){
  // Мобильное меню
  var b = document.querySelector(".burger"), n = document.querySelector(".nav");
  if (b && n) b.addEventListener("click", function(){ n.classList.toggle("open"); });

  // Поиск и «Показать ещё» на странице статей
  var list = document.getElementById("all-posts");
  if (list){
    var cards = Array.prototype.slice.call(list.children);
    var step = +list.getAttribute("data-per-page") || 8, shown = step, q = "";
    var more = document.getElementById("more"), input = document.getElementById("search"), empty = document.getElementById("empty");
    var render = function(){
      var match = cards.filter(function(c){ return !q || c.getAttribute("data-text").indexOf(q) > -1; });
      cards.forEach(function(c){ c.style.display = "none"; });
      match.slice(0, shown).forEach(function(c){ c.style.display = ""; });
      empty.hidden = match.length > 0;
      more.style.display = match.length > shown ? "" : "none";
    };
    more.addEventListener("click", function(){ shown += step; render(); });
    input.addEventListener("input", function(){ q = input.value.trim().toLowerCase(); shown = step; render(); });
    render();
  }

  // Форма: если адрес отправки не задан в админке — просто показываем «Спасибо»
  document.querySelectorAll("form[data-demo]").forEach(function(f){
    f.addEventListener("submit", function(e){
      e.preventDefault();
      f.innerHTML = '<p style="font-size:22px;font-weight:700">' + f.getAttribute("data-thanks") + '</p>';
    });
  });

  // Всплывающая форма консультации
  var modal = document.getElementById("consult-modal");
  if (modal){
    var openModal = function(e){
      if (e) e.preventDefault();
      if (n) n.classList.remove("open");
      modal.hidden = false;
      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      var tel = modal.querySelector('input[type="tel"]');
      if (tel) setTimeout(function(){ tel.focus(); }, 50);
    };
    var closeModal = function(){
      modal.hidden = true;
      modal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    };
    document.querySelectorAll("[data-open-modal]").forEach(function(el){
      el.addEventListener("click", openModal);
    });
    modal.querySelectorAll("[data-close-modal]").forEach(function(el){
      el.addEventListener("click", closeModal);
    });
    modal.addEventListener("click", function(e){
      if (e.target === modal) closeModal();
    });
    document.addEventListener("keydown", function(e){
      if (e.key === "Escape" && !modal.hidden) closeModal();
    });
  }
})();
