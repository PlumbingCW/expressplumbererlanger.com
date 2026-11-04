(function () {
  var de = document.documentElement;
  de.classList.add('js');
  var BP = 768;

  var hamb = document.getElementById('hamb');
  var drawer = document.getElementById('mob-drawer');
  var overlay = document.getElementById('mob-overlay');
  var closeBtn = document.getElementById('mob-close');

  function openDrawer() {
    drawer.classList.add('open');
    overlay.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    hamb.setAttribute('aria-expanded', 'true');
    de.classList.add('lock');
  }
  function closeDrawer() {
    drawer.classList.remove('open');
    overlay.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    hamb.setAttribute('aria-expanded', 'false');
    de.classList.remove('lock');
  }
  if (hamb && drawer && overlay) {
    hamb.addEventListener('click', openDrawer);
    overlay.addEventListener('click', closeDrawer);
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeDrawer();
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > BP) closeDrawer();
    });
    var groups = drawer.querySelectorAll('.mob-group > button');
    for (var i = 0; i < groups.length; i++) {
      groups[i].addEventListener('click', function () {
        var g = this.parentNode;
        var open = g.classList.toggle('open');
        this.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    }
  }

  var items = document.querySelectorAll('.faq-item');
  function setOpen(item, open) {
    var a = item.querySelector('.faq-a');
    var q = item.querySelector('.faq-q');
    item.classList.toggle('open', open);
    q.setAttribute('aria-expanded', open ? 'true' : 'false');
    a.style.maxHeight = open ? a.scrollHeight + 'px' : '0px';
  }
  for (var j = 0; j < items.length; j++) {
    (function (item) {
      var q = item.querySelector('.faq-q');
      var a = item.querySelector('.faq-a');
      a.style.maxHeight = '0px';
      q.addEventListener('click', function () {
        setOpen(item, !item.classList.contains('open'));
      });
    })(items[j]);
  }
  window.addEventListener('resize', function () {
    for (var k = 0; k < items.length; k++) {
      if (items[k].classList.contains('open')) {
        items[k].querySelector('.faq-a').style.maxHeight = items[k].querySelector('.faq-a').scrollHeight + 'px';
      }
    }
  });

  var fab = document.getElementById('fab-call');
  var foot = document.querySelector('footer');
  if (fab && foot) {
    var check = function () {
      var r = foot.getBoundingClientRect();
      fab.classList.toggle('hide', r.top < window.innerHeight - 40);
    };
    window.addEventListener('scroll', check, { passive: true });
    check();
  }
})();
