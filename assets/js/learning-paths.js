/* Learning paths tabs: progressive enhancement. Without JS both paths show stacked.
   #de / #ai in the URL opens that path; arrow keys, Home and End move between tabs. */
(function () {
  'use strict';
  var list = document.querySelector('.lp-tabs');
  if (!list) return;
  var tabs = Array.prototype.slice.call(list.querySelectorAll('[role="tab"]'));
  var panels = tabs.map(function (t) { return document.getElementById(t.getAttribute('aria-controls')); });

  function select(i, focus, updateHash) {
    tabs.forEach(function (t, j) {
      var on = j === i;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
      if (panels[j]) panels[j].hidden = !on;
    });
    if (focus) tabs[i].focus();
    if (updateHash && history.replaceState) history.replaceState(null, '', '#' + tabs[i].getAttribute('aria-controls'));
  }
  function fromHash() {
    var id = location.hash.slice(1);
    for (var i = 0; i < tabs.length; i++) if (tabs[i].getAttribute('aria-controls') === id) return i;
    return -1;
  }

  list.hidden = false;
  var start = fromHash();
  select(start >= 0 ? start : 0, false, false);

  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { select(i, false, true); });
    t.addEventListener('keydown', function (e) {
      var n = tabs.length, k = e.key, to = -1;
      if (k === 'ArrowRight') to = (i + 1) % n;
      else if (k === 'ArrowLeft') to = (i - 1 + n) % n;
      else if (k === 'Home') to = 0;
      else if (k === 'End') to = n - 1;
      if (to >= 0) { e.preventDefault(); select(to, true, true); }
    });
  });
  // "Which path is for me?" cards open their tab (the link still scrolls to the panel).
  document.querySelectorAll('[data-tab]').forEach(function (el) {
    el.addEventListener('click', function () {
      for (var i = 0; i < tabs.length; i++) if (tabs[i].getAttribute('aria-controls') === el.getAttribute('data-tab')) select(i, false, false);
    });
  });
  window.addEventListener('hashchange', function () {
    var i = fromHash();
    if (i >= 0) select(i, false, false);
  });
})();
