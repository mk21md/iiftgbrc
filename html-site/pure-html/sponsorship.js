// ========== Splash Screen ==========
document.addEventListener('DOMContentLoaded', function () {
  setTimeout(function () {
    var splash = document.getElementById('splash');
    if (splash) {
      splash.classList.add('hidden');
      setTimeout(function () { splash.style.display = 'none'; }, 500);
    }
  }, 2000);
});
