(function () {
  var btn = document.getElementById('theme-toggle');
  var root = document.documentElement;
  var saved = localStorage.getItem('theme') || 'dark';

  root.setAttribute('data-theme', saved);
  btn.textContent = saved === 'dark' ? '[light]' : '[dark]';

  btn.addEventListener('click', function () {
    var current = root.getAttribute('data-theme');
    var next = current === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    btn.textContent = next === 'dark' ? '[light]' : '[dark]';
  });
})();
