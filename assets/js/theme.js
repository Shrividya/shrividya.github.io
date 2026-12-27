// Loaded in <head> without defer, so the theme is set before the first paint.
(function () {
  var root = document.documentElement;
  var systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  root.setAttribute('data-theme', localStorage.getItem('theme') || (systemDark ? 'dark' : 'light'));

  window.toggleDark = function () {
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
  };
})();
