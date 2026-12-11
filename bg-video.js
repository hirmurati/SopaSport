/* SOPA SPORT – video background (all pages). Files bg-1080.mp4 / bg-720.mp4 go next to index.html */
(function () {
  var small = Math.min(screen.width, screen.height) <= 820;
  var SRC = small ? 'bg-720.mp4' : 'bg-1080.mp4';
  var OVERLAY = 'linear-gradient(rgba(8,10,9,.62),rgba(8,10,9,.5) 40%,rgba(8,10,9,.72))';
  var KEY = 'sopa_bgv_t';
  var st = document.createElement('style');
  st.textContent = 'html{background:#0d0f0e}body{background:transparent!important}' +
    '#bgv{position:fixed;inset:0;z-index:-1;overflow:hidden;background:#0d0f0e;pointer-events:none}' +
    '#bgv video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}' +
    '#bgv:after{content:"";position:absolute;inset:0;background:' + OVERLAY + '}';
  document.head.appendChild(st);

  function init() {
    var box = document.createElement('div'); box.id = 'bgv'; box.setAttribute('aria-hidden', 'true');
    document.body.insertBefore(box, document.body.firstChild);
    var c = navigator.connection || {};
    if (c.saveData || /(^|-)2g$/.test(c.effectiveType || '')) return;

    var v = document.createElement('video');
    v.muted = true; v.defaultMuted = true; v.loop = true; v.autoplay = true;
    v.playsInline = true; v.preload = 'auto'; v.tabIndex = -1;
    v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.setAttribute('disablepictureinpicture', '');
    v.src = SRC;
    v.addEventListener('error', function () {
      if (SRC !== 'bg-720.mp4') { SRC = 'bg-720.mp4'; v.src = SRC; return; }
      console.warn('[bg-video] nuk u ngarkua:', new URL(SRC, location.href).href);
      v.remove();
    });
    v.addEventListener('loadedmetadata', function () {
      try { var t = parseFloat(sessionStorage.getItem(KEY)); if (t > 0 && v.duration) v.currentTime = t % v.duration; } catch (e) {}
    }, { once: true });
    box.appendChild(v);

    function save() { try { sessionStorage.setItem(KEY, v.currentTime); } catch (e) {} }
    addEventListener('pagehide', save); setInterval(save, 2000);
    function play() { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
    play();
    document.addEventListener('visibilitychange', function () { document.hidden ? v.pause() : play(); });
    addEventListener('touchstart', function () { if (v.paused) play(); }, { once: true, passive: true });
  }
  if (document.body) init(); else document.addEventListener('DOMContentLoaded', init);
})();
