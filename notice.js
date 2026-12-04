/* Switch Hub notice page. Used by index.html (the home page) and app.html (both read status.json) and by notice-manager.html (live preview).
   status.json "mode": off (default, does nothing) | maintenance | shutdown | nintendo | legal. */
(function () {
  var VARIANTS = {
    maintenance: { icon: '🛠️', accent: '#f5a623', tag: 'Maintenance', title: 'Switch Hub is getting a tune-up', message: "Hub is down for maintenance right now. Nothing is lost, and it'll be back soon.", note: 'Your screenshots, captions and settings stay on your own devices, so they are safe.' },
    shutdown: { icon: '👋', accent: '#00c3e3', tag: 'Closed', title: 'Switch Hub has shut down', message: 'Hub has been closed by its maker. Thank you for playing, sharing and chatting here.', note: 'Hub never kept your screenshots on a server. Everything stayed on your own devices, so your captures are still yours.' },
    nintendo: { icon: '📩', accent: '#e60012', tag: 'Takedown request', title: 'Switch Hub is offline after a request from Nintendo', message: 'Hub has been taken offline in response to a request from Nintendo. This is an unofficial fan project and is not affiliated with or endorsed by Nintendo.', note: 'Hub never kept your screenshots on a server. Everything stayed on your own devices, so your captures are still yours.' },
    legal: { icon: '⚖️', accent: '#8b7bff', tag: 'Unavailable', title: 'Switch Hub is unavailable for legal reasons', message: 'Hub has been taken offline for legal reasons. Thank you for understanding.', note: 'Hub never kept your screenshots on a server. Everything stayed on your own devices.' }
  };
  var CSS = '.hub-notice{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:16px;overflow:auto;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:#f4f6fb;background:radial-gradient(circle at 15% 0,color-mix(in srgb,var(--n) 38%,transparent),transparent 55%),radial-gradient(circle at 100% 100%,rgba(0,195,227,.22),transparent 55%),#0b0d17}' +
    '.hub-notice.n-embedded{position:absolute;z-index:1}' +
    '.hub-notice .n-card{width:min(520px,100%);margin:auto;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.14);border-top:4px solid var(--n);border-radius:20px;padding:32px 26px;text-align:center;box-shadow:0 20px 60px rgba(0,0,0,.45)}' +
    '.hub-notice .n-icon{font-size:3.2rem;line-height:1;margin-bottom:10px}.hub-notice .n-tag{display:inline-block;font-size:.72rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;padding:3px 10px;border-radius:99px;background:var(--n);color:#fff;margin-bottom:12px}' +
    '.hub-notice h1{font-size:1.45rem;line-height:1.25;margin:0 0 12px}.hub-notice p{margin:0 0 12px;line-height:1.55;color:#d6dbe8}.hub-notice .n-eta{font-weight:700;color:#fff}.hub-notice .n-note{font-size:.88rem;color:#aab2c5;border-top:1px solid rgba(255,255,255,.12);padding-top:14px;margin-top:16px}' +
    '.hub-notice .n-contact{margin-top:14px}' +
    '.hub-notice a.n-btn,.hub-notice button.n-btn{display:inline-block;margin:6px 4px 0;padding:10px 18px;border-radius:99px;border:0;background:var(--n);color:#fff;font:inherit;font-weight:700;text-decoration:none;cursor:pointer}.hub-notice button.n-ghost{background:rgba(255,255,255,.12)}.hub-notice .n-updated{font-size:.78rem;color:#8a93a8;margin-top:14px}';
  // show(cfg) covers the whole page. show(cfg, element) draws it inside that element instead (preview).
  function show(cfg, target) {
    var v = VARIANTS[cfg && cfg.mode]; if (!v) return null;
    var css = document.getElementById('hub-notice-css');
    if (!css) { css = document.createElement('style'); css.id = 'hub-notice-css'; css.textContent = CSS; document.head.appendChild(css); }
    var root = document.createElement('div'); root.className = 'hub-notice' + (target ? ' n-embedded' : ''); if (!target) root.id = 'hub-notice';
    root.setAttribute('role', 'alertdialog'); root.style.setProperty('--n', v.accent);
    function add(parent, tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; e.textContent = text; parent.appendChild(e); return e; }
    var card = add(root, 'div', 'n-card', '');
    add(card, 'div', 'n-icon', v.icon); add(card, 'div', 'n-tag', v.tag);
    add(card, 'h1', '', cfg.title || v.title); add(card, 'p', '', cfg.message || v.message);
    if (cfg.details) add(card, 'p', '', cfg.details);
    if (cfg.eta) add(card, 'p', 'n-eta', (cfg.mode === 'maintenance' ? 'Expected back: ' : '') + cfg.eta);
    var l = cfg.link;
    if (l && typeof l.url === 'string' && /^https?:\/\//i.test(l.url)) { var a = add(card, 'a', 'n-btn', l.label || 'Learn more'); a.href = l.url; a.target = '_blank'; a.rel = 'noopener noreferrer'; }
    if (cfg.contact) add(card, 'p', 'n-contact', cfg.contact);
    add(card, 'p', 'n-note', v.note);
    if (cfg.updated) add(card, 'div', 'n-updated', 'Updated ' + cfg.updated);
    if (cfg.dismissible) { var b = add(card, 'button', 'n-btn n-ghost', 'Continue anyway'); b.type = 'button'; b.addEventListener('click', function () { root.remove(); if (!target) document.documentElement.style.overflow = ''; }); }
    if (target) { target.appendChild(root); return root; }
    document.body.appendChild(root); document.documentElement.style.overflow = 'hidden';
    document.title = v.tag + ' · Switch Hub';
    if (!cfg.dismissible) { try { document.dispatchEvent(new Event('hub-notice-on')); } catch (e) {} }
    return root;
  }
  window.HubNotice = { VARIANTS: VARIANTS, show: show };
  if (window.HUB_NOTICE_MANUAL) return;
  var preview = null; try { preview = new URLSearchParams(location.search).get('preview-notice'); } catch (e) {}
  if (preview && VARIANTS[preview]) { show({ mode: preview, dismissible: true }); return; }
  try {
    fetch('status.json?t=' + Date.now(), { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (cfg) {
      if (cfg && typeof cfg === 'object' && VARIANTS[cfg.mode]) show(cfg);
    }).catch(function () {});
  } catch (e) {}
})();
