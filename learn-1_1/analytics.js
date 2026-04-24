(function () {
  var root = document.getElementById("list-root");
  if (!root) return;

  var fast = /[?&]fast=1(?:&|$)/.test(window.location.search);
  var count = fast ? 80 : 1000;

  for (var i = 0; i < count; i++) {
    var p = document.createElement("p");
    p.className = "list-item";
    p.textContent = "Пункт списка № " + (i + 1);
    root.appendChild(p);
  }

  var items = root.querySelectorAll(".list-item");
  for (var j = 0; j < items.length; j++) {
    var el = items[j];
    var w = el.offsetWidth;
    el.style.paddingLeft = w * 0.1 + "px";
    var h = el.offsetHeight;
    el.style.marginBottom = h * 0.05 + "px";
  }
})();
