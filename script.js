(function () {
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tabs [role="tab"]'));
  var soon = document.getElementById('panel-current');
  var list = document.getElementById('panel-list');
  if (!tabs.length || !soon || !list) return;

  function select(tab, moveFocus) {
    var view = tab.getAttribute('data-view');
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
    });
    soon.hidden = view !== 'current';
    list.hidden = view === 'current';
    list.setAttribute('data-view', view);
    list.setAttribute('aria-labelledby', tab.id);
    if (moveFocus) tab.focus();
  }

  tabs.forEach(function (tab, i) {
    tab.addEventListener('click', function () {
      select(tab, false);
    });
    tab.addEventListener('keydown', function (e) {
      var next = null;
      if (e.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
      else if (e.key === 'ArrowLeft') next = tabs[(i - 1 + tabs.length) % tabs.length];
      else if (e.key === 'Home') next = tabs[0];
      else if (e.key === 'End') next = tabs[tabs.length - 1];
      if (next) {
        e.preventDefault();
        select(next, true);
      }
    });
  });
})();

(function () {
  var links = Array.prototype.slice.call(document.querySelectorAll('a.preview'));
  if (!links.length) return;

  var box = document.createElement('div');
  box.className = 'lightbox';
  box.hidden = true;
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  box.setAttribute('aria-label', 'Image preview');
  box.innerHTML = '<button class="lightbox-close" type="button" aria-label="Close">&times;</button><img alt="">';
  document.body.appendChild(box);
  var big = box.querySelector('img');
  var closeBtn = box.querySelector('.lightbox-close');
  var opener = null;

  function open(link) {
    var img = link.querySelector('img');
    if (!img) return;
    opener = link;
    big.src = img.currentSrc || img.src;
    big.alt = img.alt;
    box.hidden = false;
    document.documentElement.classList.add('lightbox-open');
    closeBtn.focus();
  }

  function close() {
    box.hidden = true;
    big.removeAttribute('src');
    document.documentElement.classList.remove('lightbox-open');
    if (opener) opener.focus();
  }

  links.forEach(function (link) {
    link.addEventListener('click', function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      e.preventDefault();
      open(link);
    });
  });
  box.addEventListener('click', function (e) {
    if (e.target !== big) close();
  });
  document.addEventListener('keydown', function (e) {
    if (box.hidden) return;
    if (e.key === 'Escape') {
      close();
    } else if (e.key === 'Tab') {
      e.preventDefault();
      closeBtn.focus();
    }
  });
})();

(function () {
  var box = document.querySelector('details.motivation');
  if (!box) return;
  var summary = box.querySelector('summary');
  var body = box.querySelector('.motivation-body');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var anim = null;
  var closing = false;

  summary.addEventListener('click', function (e) {
    if (reduce.matches || !body.animate) return;
    e.preventDefault();
    if (anim) {
      anim.cancel();
      anim = null;
      if (closing) { closing = false; return; }
    }
    if (!box.open) {
      box.open = true;
      var h = body.offsetHeight;
      anim = body.animate(
        [{ height: '0px', opacity: 0 }, { height: h + 'px', opacity: 1 }],
        { duration: 220, easing: 'ease-out' }
      );
      anim.onfinish = function () { anim = null; };
    } else {
      closing = true;
      var h2 = body.offsetHeight;
      anim = body.animate(
        [{ height: h2 + 'px', opacity: 1 }, { height: '0px', opacity: 0 }],
        { duration: 180, easing: 'ease-in' }
      );
      anim.onfinish = function () { box.open = false; closing = false; anim = null; };
    }
  });
})();
