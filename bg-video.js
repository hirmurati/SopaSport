/* SOPA SPORT – video background (shared by all pages)
   Set your licensed clip name below, put files in /media/. */
(function () {
  var BASE = 'media/football-bg';          // -> football-bg-720.mp4 / -1080.mp4 / -720.webm / -1080.webm / .jpg (poster)
  var OVERLAY = 'linear-gradient(rgba(8,10,9,.78),rgba(8,10,9,.62) 40%,rgba(8,10,9,.82))'; // lighter = smaller alpha
  var KEY = 'sopa_bgv_t';

  var css = 'html{background:#0d0f0e}body{background:transparent!important}' +
    '#bgv{position:fixed;inset:0;z-index:-1;overflow:hidden;background:#0d0f0e;pointer-events:none}' +
    '#bgv video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center;opacity:0;transition:opacity .8s}' +
    '#bgv video.on{opacity:1}' +
    '#bgv:after{content:"";position:absolute;inset:0;background:' + OVERLAY + '}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function init() {
    var box = document.createElement('div'); box.id = 'bgv'; box.setAttribute('aria-hidden', 'true');
    document.body.insertBefore(box, document.body.firstChild);

    var c = navigator.connection || {};
    var skip = matchMedia('(prefers-reduced-motion: reduce)').matches || c.saveData || /(^|-)2g$/.test(c.effectiveType || '');
    var small = Math.min(screen.width, screen.height) <= 820 || /(^|-)3g$/.test(c.effectiveType || '');
    var q = small ? '720' : '1080';

    var poster = BASE + '.jpg';
    box.style.background = '#0d0f0e url(' + poster + ') center/cover no-repeat';
    if (skip) return;                       // poster/gradient only

    var v = document.createElement('video');
    v.muted = true; v.defaultMuted = true; v.loop = true; v.autoplay = true;
    v.playsInline = true; v.setAttribute('playsinline', ''); v.setAttribute('muted', '');
    v.preload = 'auto'; v.disablePictureInPicture = true; v.tabIndex = -1;
    v.setAttribute('disablepictureinpicture', '');
    [['webm', 'video/webm; codecs=vp9'], ['mp4', 'video/mp4']].forEach(function (f) {
      var s = document.createElement('source'); s.src = BASE + '-' + q + '.' + f[0]; s.type = f[1]; v.appendChild(s);
    });
    v.addEventListener('error', function () { v.remove(); }, true); // missing file -> keep poster/dark bg
    box.appendChild(v);

    // continue from where the previous page stopped
    v.addEventListener('loadedmetadata', function () {
      try {
        var t = parseFloat(sessionStorage.getItem(KEY));
        if (t > 0 && v.duration) v.currentTime = (t + 0.25) % v.duration;
      } catch (e) {}
    }, { once: true });
    v.addEventListener('playing', function () { v.classList.add('on'); }, { once: true });

    function save() { try { sessionStorage.setItem(KEY, v.currentTime); } catch (e) {} }
    window.addEventListener('pagehide', save);
    setInterval(save, 2000);

    var p = v.play(); if (p && p.catch) p.catch(function () {});
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) v.pause(); else { var r = v.play(); if (r && r.catch) r.catch(function () {}); }
    });
    // iOS low-power mode: retry on first touch
    addEventListener('touchstart', function () { if (v.paused) v.play().catch(function () {}); }, { once: true, passive: true });
  }
  if (document.body) init(); else document.addEventListener('DOMContentLoaded', init);
})();
