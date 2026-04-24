(function () {
  if (/[?&]fast=1(?:&|$)/.test(window.location.search)) {
    return;
  }
  var ms = 2200;
  var start = Date.now();
  while (Date.now() - start < ms) {}
})();
