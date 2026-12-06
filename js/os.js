/* =========================================================================
   Retro desktop portfolio — window manager, desktop and apps.
   You normally don't need to edit this file: all content lives in js/data.js
   ========================================================================= */
(() => {
  'use strict';

  const D = window.PORTFOLIO;
  const ICONS = window.ICONS;
  const OWNER = D.owner;
  const OS_NAME = (D.os && D.os.name) || OWNER.name;
  const OS_VER = (D.os && D.os.version) || '98';
  const OS_FULL = `${OS_NAME}OS ${OS_VER}`;
  const YEAR = new Date().getFullYear();
  const TASKBAR_H = 32; // keep in sync with --tb-h in style.css

  ['about', 'facts', 'interests', 'links', 'experience', 'projects', 'skills', 'education', 'certificates', 'journey', 'recycleBin', 'tips']
    .forEach(k => { if (!Array.isArray(D[k])) D[k] = []; });

  /* ---------------------------------------------------------------------
     Helpers
     --------------------------------------------------------------------- */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const h = html => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const compact = arr => (arr || []).filter(Boolean);
  const icon = (name, size = 32) => `<span class="ico ico-${size}" aria-hidden="true">${ICONS[name] || ICONS.file}</span>`;
  const brand = () => `<b>${esc(OS_NAME)}</b>OS <span class="ver">${esc(OS_VER)}</span>`;
  const chips = arr => (arr || []).map(t => `<span class="chip">${esc(t)}</span>`).join('');
  const stripExt = s => s.replace(/\.[^.]+$/, '');
  // Escaped file name that wraps before the extension instead of mid-word
  const fname = s => esc(s).replace(/\.(\w+)$/, '<wbr>.$1');
  const deskSize = () => ({ w: window.innerWidth, h: window.innerHeight - TASKBAR_H });
  const isSmall = () => window.innerWidth < 640;

  const store = {
    get(k, d) { try { const v = localStorage.getItem(`pf.${k}`); return v === null ? d : JSON.parse(v); } catch { return d; } },
    set(k, v) { try { localStorage.setItem(`pf.${k}`, JSON.stringify(v)); } catch { /* private mode */ } },
  };

  // Mouse users double-click; touch / pen users single-tap.
  let lastPointer = 'mouse';
  window.addEventListener('pointerdown', e => { lastPointer = e.pointerType || 'mouse'; }, true);
  const tapOpens = () => lastPointer !== 'mouse' || settings.singleClick;

  // The element that launched the next window (for the zoom-outline effect)
  let launchRect = null;
  const launching = el => { launchRect = el ? el.getBoundingClientRect() : null; };

  /* ---------------------------------------------------------------------
     Settings & sound
     --------------------------------------------------------------------- */
  const THEMES = [
    { id: 'classic', label: 'Classic', desc: 'Silver windows and navy title bars — the original look.' },
    { id: 'midnight', label: 'Midnight', desc: 'A dark theme with violet accents. Easy on the eyes at night.' },
    { id: 'spruce', label: 'Spruce', desc: 'Calm mint-green windows with forest title bars.' },
    { id: 'desert', label: 'Desert', desc: 'Warm sand-colored windows with rust accents.' },
    { id: 'ocean', label: 'Ocean', desc: 'Cool steel-blue windows with deep-sea title bars.' },
    { id: 'rose', label: 'Rose', desc: 'Soft pink windows with berry accents.' },
    { id: 'slate', label: 'Slate', desc: 'A modern dark gray theme with bright blue accents.' },
    { id: 'terminal', label: 'Terminal', desc: 'Green phosphor on black, like an old monochrome monitor.' },
    { id: 'contrast', label: 'High Contrast', desc: 'Bold white on black with bright highlights, for maximum readability.' },
  ];
  const WALLPAPERS = [
    { id: 'teal', label: 'Classic Teal' },
    { id: 'clouds', label: 'Clouds' },
    { id: 'sunset', label: 'Sunset Grid' },
    { id: 'night', label: 'Starry Night' },
    { id: 'aurora', label: 'Aurora' },
    { id: 'blueprint', label: 'Blueprint' },
    { id: 'ripples', label: 'Ripples' },
    { id: 'plum', label: 'Plum Weave' },
    { id: 'solid', label: 'Solid Color' },
  ];
  // w/h = grid cell in px, ico = icon size in px
  const ICON_SIZES = {
    small: { label: 'Small', w: 70, h: 66, ico: 24 },
    medium: { label: 'Medium', w: 84, h: 84, ico: 32 },
    large: { label: 'Large', w: 104, h: 106, ico: 48 },
  };
  const DEFAULTS = {
    theme: 'classic', wallpaper: 'teal', wpColor: '#008080',
    iconSize: 'medium', iconSort: 'default', snap: true, singleClick: false, hero: true,
    clock24: false, clockSec: false, crt: true, anim: true, sound: true, welcome: true,
  };
  const settings = Object.assign({}, DEFAULTS, store.get('settings', {}));
  if (!THEMES.some(t => t.id === settings.theme)) settings.theme = DEFAULTS.theme;
  if (!WALLPAPERS.some(w => w.id === settings.wallpaper)) settings.wallpaper = DEFAULTS.wallpaper;
  if (!ICON_SIZES[settings.iconSize]) settings.iconSize = DEFAULTS.iconSize;
  if (!/^#[0-9a-f]{6}$/i.test(settings.wpColor)) settings.wpColor = DEFAULTS.wpColor;
  const saveSettings = () => store.set('settings', settings);
  const setSetting = (k, v) => { settings[k] = v; saveSettings(); applySettings(); };

  const Sound = {
    ctx: null,
    unlock() {
      if (!settings.sound) return;
      try {
        if (!this.ctx) { const C = window.AudioContext || window.webkitAudioContext; if (C) this.ctx = new C(); }
        if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
      } catch { /* no audio */ }
    },
    tone(freq, dur, type = 'sine', vol = 0.05, delay = 0) {
      const c = this.ctx;
      if (!settings.sound || !c || c.state !== 'running') return;
      const t = c.currentTime + delay;
      const o = c.createOscillator(), g = c.createGain();
      o.type = type; o.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(vol, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g).connect(c.destination);
      o.start(t); o.stop(t + dur + 0.05);
    },
    ding() { this.tone(880, 0.18, 'sine', 0.06); this.tone(1320, 0.3, 'sine', 0.05, 0.08); },
    error() { this.tone(220, 0.2, 'square', 0.035); this.tone(165, 0.3, 'square', 0.035, 0.13); },
    startup() {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => this.tone(f, 1.1 - i * 0.12, 'sine', 0.045, i * 0.17));
      this.tone(261.63, 1.6, 'triangle', 0.035);
    },
    shutdown() { [1046.5, 783.99, 659.25, 523.25].forEach((f, i) => this.tone(f, 0.7, 'sine', 0.045, i * 0.16)); },
  };
  window.addEventListener('pointerdown', () => Sound.unlock(), true);
  window.addEventListener('keydown', () => Sound.unlock(), true);

  function applySettings() {
    document.documentElement.dataset.theme = settings.theme;
    if (FS) buildStartMenu(); // refresh the theme check marks
    const desk = $('#desktop');
    desk.className = `desktop wp-${settings.wallpaper}`;
    desk.style.setProperty('--wp-color', settings.wpColor);
    document.body.classList.toggle('crt-on', !!settings.crt);
    document.body.classList.toggle('no-anim', !settings.anim);
    document.body.classList.toggle('single-click', !!settings.singleClick);
    $('#desk-hero').hidden = !settings.hero;
    const verb = $('.hero-verb');
    if (verb) verb.textContent = window.matchMedia('(pointer: coarse)').matches ? 'Tap' : settings.singleClick ? 'Click' : 'Double-click';
    applyIconLayout();
    const vol = $('#vol-btn');
    vol.innerHTML = settings.sound ? ICONS.sound : ICONS.mute;
    vol.title = settings.sound ? 'Sound on' : 'Sound off';
    tickClock();
  }

  /* ---------------------------------------------------------------------
     Window manager
     --------------------------------------------------------------------- */
  const GLYPH = {
    min: '<svg viewBox="0 0 8 7"><rect x="1" y="5" width="6" height="2"/></svg>',
    max: '<svg viewBox="0 0 9 9"><path fill-rule="evenodd" d="M0 0h9v9H0zM1 2v6h7V2z"/></svg>',
    restore: '<svg viewBox="0 0 9 9"><path fill-rule="evenodd" d="M2 0h7v6H7V5h1V2H3v1H2zM0 3h7v6H0zm1 2v3h5V5z"/></svg>',
    close: '<svg viewBox="0 0 8 7"><path d="M0 0h2l2 2 2-2h2L5 3.5 8 7H6L4 5 2 7H0l3-3.5z"/></svg>',
  };

  function zoomRect(from, to, done) {
    if (!settings.anim || !from || !to) { if (done) done(); return; }
    const z = document.createElement('div');
    z.className = 'zoom-rect';
    const set = r => Object.assign(z.style, { left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px` });
    set(from);
    document.body.appendChild(z);
    z.getBoundingClientRect(); // force layout so the transition runs
    set(to);
    setTimeout(() => { z.remove(); if (done) done(); }, 190);
  }

  const WM = {
    wins: [], z: 10, seq: 0, cascade: 0, active: null, layer: null, bar: null,

    find(key) { return this.wins.find(w => w.key === key); },

    create(o) {
      const { w: dw, h: dh } = deskSize();
      const resizable = o.resizable !== false;
      const width = Math.min(o.width || 520, dw - 8);
      const height = Math.min(o.height || 380, dh - 8);
      let left, top;
      if (o.center) {
        left = (dw - width) / 2;
        top = (dh - (o.autoHeight ? 200 : height)) / 2.4;
      } else {
        const step = (this.cascade++ % 6) * 26;
        left = (dw - width) / 2 - 80 + step;
        top = (dh - height) / 2 - 50 + step;
      }
      left = clamp(left, 4, Math.max(4, dw - width - 4));
      top = clamp(top, 4, Math.max(4, dh - height - 4));

      const win = { id: ++this.seq, key: o.key || null, icon: o.icon || 'exe', minimized: false, maximized: false, dialog: !!o.dialog, onClose: o.onClose };
      const el = h(`<section class="window ${o.className || ''}" role="dialog" aria-label="${esc(o.title)}">
        <header class="title-bar">
          <div class="title-bar-text"><span class="ico ico-16 t-ico"></span><span class="tt"></span></div>
          <div class="title-bar-controls">
            ${o.dialog ? '' : `<button class="tb-btn" data-act="min" aria-label="Minimize">${GLYPH.min}</button>`}
            ${o.dialog || !resizable ? '' : `<button class="tb-btn" data-act="max" aria-label="Maximize">${GLYPH.max}</button>`}
            <button class="tb-btn tb-close" data-act="close" aria-label="Close">${GLYPH.close}</button>
          </div>
        </header>
        <div class="window-body"></div>
        ${o.status !== undefined ? '<footer class="status-bar"></footer>' : ''}
        ${resizable ? '<div class="resize-handle" aria-hidden="true"></div>' : ''}
      </section>`);
      Object.assign(el.style, { left: `${left}px`, top: `${top}px`, width: `${width}px`, height: o.autoHeight ? 'auto' : `${height}px` });

      win.el = el;
      win.body = $('.window-body', el);
      win.statusEl = $('.status-bar', el);
      if (typeof o.body === 'string') win.body.innerHTML = o.body;
      else if (o.body) win.body.appendChild(o.body);
      if (o.menu) el.insertBefore(buildMenuBar(o.menu), win.body);

      win.task = h('<button class="task-btn"><span class="ico ico-16"></span><span class="task-label"></span></button>');
      win.task.addEventListener('click', () => {
        if (this.active === win && !win.minimized) this.minimize(win); else this.show(win);
      });
      this.bar.appendChild(win.task);

      win.setTitle = (title, ic) => {
        if (ic) win.icon = ic;
        win.title = title;
        const svg = ICONS[win.icon] || ICONS.exe;
        $('.tt', el).textContent = title;
        $('.t-ico', el).innerHTML = svg;
        el.setAttribute('aria-label', title);
        $('.task-label', win.task).textContent = title;
        $('.ico', win.task).innerHTML = svg;
        win.task.title = title;
      };
      win.setStatus = (...parts) => { if (win.statusEl) win.statusEl.innerHTML = parts.map(p => `<span>${p}</span>`).join(''); };
      win.close = () => this.close(win);
      win.setTitle(o.title, win.icon);
      if (o.status !== undefined) win.setStatus(o.status);

      el.addEventListener('pointerdown', () => this.focus(win), true);
      $$('.tb-btn', el).forEach(b => b.addEventListener('click', e => {
        e.stopPropagation();
        const act = b.dataset.act;
        if (act === 'close') this.close(win);
        else if (act === 'min') this.minimize(win);
        else this.toggleMax(win);
      }));
      const bar = $('.title-bar', el);
      this.makeDraggable(win, bar);
      if (resizable) {
        this.makeResizable(win, $('.resize-handle', el), o.minW || 260, o.minH || 160);
        bar.addEventListener('dblclick', e => { if (!e.target.closest('.tb-btn')) this.toggleMax(win); });
      }

      this.wins.push(win);
      this.layer.appendChild(el);
      if (resizable && isSmall()) this.setMax(win, true, false);
      this.focus(win);

      const from = launchRect;
      launchRect = null;
      el.addEventListener('animationend', e => { if (e.target === el) el.classList.remove('win-open'); });
      if (from && settings.anim) {
        el.style.visibility = 'hidden';
        zoomRect(from, el.getBoundingClientRect(), () => { el.style.visibility = ''; el.classList.add('win-open'); });
      } else {
        el.classList.add('win-open');
      }
      return win;
    },

    focus(win) {
      if (!win || win.closing) return;
      if (this.active !== win) win.el.style.zIndex = ++this.z;
      this.active = win;
      this.wins.forEach(w => {
        w.el.classList.toggle('inactive', w !== win);
        w.task.classList.toggle('active', w === win);
      });
    },

    blur() {
      this.active = null;
      this.wins.forEach(w => { w.el.classList.add('inactive'); w.task.classList.remove('active'); });
    },

    focusTop() {
      const vis = this.wins.filter(w => !w.minimized && !w.closing).sort((a, b) => b.el.style.zIndex - a.el.style.zIndex);
      if (vis.length) { this.active = null; this.focus(vis[0]); } else this.blur();
    },

    minimize(win) {
      if (win.minimized) return;
      const from = win.el.getBoundingClientRect();
      win.minimized = true;
      win.el.classList.add('minimized');
      zoomRect(from, win.task.getBoundingClientRect());
      if (this.active === win) this.focusTop();
    },

    show(win) {
      if (win.minimized) {
        win.minimized = false;
        win.el.classList.remove('minimized');
        if (settings.anim) {
          win.el.style.visibility = 'hidden';
          zoomRect(win.task.getBoundingClientRect(), win.el.getBoundingClientRect(), () => { win.el.style.visibility = ''; });
        }
      }
      this.active = null;
      this.focus(win);
    },

    setMax(win, on, animate = true) {
      win.maximized = on;
      if (animate && settings.anim) {
        win.el.classList.add('anim-geom');
        setTimeout(() => win.el.classList.remove('anim-geom'), 220);
      }
      win.el.classList.toggle('maximized', on);
      const b = $('[data-act="max"]', win.el);
      if (b) { b.innerHTML = on ? GLYPH.restore : GLYPH.max; b.setAttribute('aria-label', on ? 'Restore' : 'Maximize'); }
    },
    toggleMax(win) { this.setMax(win, !win.maximized); },

    close(win) {
      if (win.closing) return;
      if (win.onClose && win.onClose() === false) return;
      win.closing = true;
      win.task.remove();
      this.wins = this.wins.filter(w => w !== win);
      win.el.classList.add('win-close');
      setTimeout(() => win.el.remove(), settings.anim ? 130 : 0);
      if (this.active === win) { this.active = null; this.focusTop(); }
    },

    makeDraggable(win, handle) {
      handle.addEventListener('pointerdown', e => {
        if (e.button !== 0 || e.target.closest('.tb-btn') || win.maximized) return;
        const el = win.el, sx = e.clientX, sy = e.clientY, ox = el.offsetLeft, oy = el.offsetTop;
        handle.setPointerCapture(e.pointerId);
        const move = ev => {
          const { w: dw, h: dh } = deskSize();
          el.style.left = `${clamp(ox + ev.clientX - sx, 80 - el.offsetWidth, dw - 80)}px`;
          el.style.top = `${clamp(oy + ev.clientY - sy, 0, dh - 24)}px`;
        };
        const up = () => {
          handle.removeEventListener('pointermove', move);
          handle.removeEventListener('pointerup', up);
          handle.removeEventListener('pointercancel', up);
        };
        handle.addEventListener('pointermove', move);
        handle.addEventListener('pointerup', up);
        handle.addEventListener('pointercancel', up);
      });
    },

    makeResizable(win, grip, minW, minH) {
      grip.addEventListener('pointerdown', e => {
        if (e.button !== 0 || win.maximized) return;
        e.stopPropagation();
        const el = win.el, sx = e.clientX, sy = e.clientY, ow = el.offsetWidth, oh = el.offsetHeight;
        grip.setPointerCapture(e.pointerId);
        const move = ev => {
          const { w: dw, h: dh } = deskSize();
          el.style.width = `${clamp(ow + ev.clientX - sx, minW, dw - el.offsetLeft)}px`;
          el.style.height = `${clamp(oh + ev.clientY - sy, minH, dh - el.offsetTop)}px`;
        };
        const up = () => {
          grip.removeEventListener('pointermove', move);
          grip.removeEventListener('pointerup', up);
          grip.removeEventListener('pointercancel', up);
        };
        grip.addEventListener('pointermove', move);
        grip.addEventListener('pointerup', up);
        grip.addEventListener('pointercancel', up);
      });
    },
  };

  // Focus an already-open window instead of opening a duplicate.
  function reuse(key, onReuse) {
    const ex = key && WM.find(key);
    if (!ex) return null;
    launchRect = null;
    if (onReuse) onReuse(ex);
    WM.show(ex);
    return ex;
  }

  /* ---------------------------------------------------------------------
     Menus (start menu, context menus, window menu bars)
     --------------------------------------------------------------------- */
  function buildMenu(items, cls = '') {
    const ul = document.createElement('ul');
    ul.className = `menu ${cls}`;
    ul.setAttribute('role', 'menu');
    items.forEach(it => {
      if (it === '-') { ul.appendChild(h('<li class="menu-sep" role="separator"></li>')); return; }
      const slot = it.checked !== undefined
        ? `<span class="menu-check">${it.checked ? '✔' : ''}</span>`
        : it.icon ? icon(it.icon, it.big ? 24 : 16) : '<span class="ico ico-16"></span>';
      const li = h(`<li class="menu-item" role="menuitem" tabindex="-1">${slot}<span class="menu-label">${esc(it.label)}</span>${it.sub ? '<span class="menu-arrow"></span>' : ''}</li>`);
      if (it.disabled) li.classList.add('disabled');
      if (it.bold) li.classList.add('bold');
      if (it.sub) { li.classList.add('has-sub'); li.appendChild(buildMenu(it.sub, 'submenu')); }
      const openSub = () => [...ul.children].forEach(s => s.classList.toggle('open', s === li && !!it.sub));
      li.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') openSub(); });
      li.addEventListener('click', e => {
        e.stopPropagation();
        if (it.disabled) return;
        if (it.sub) { openSub(); return; }
        closeMenus();
        if (it.action) it.action();
      });
      ul.appendChild(li);
    });
    return ul;
  }

  function showMenu(x, y, items) {
    const ctx = $('#ctx-menu');
    ctx.innerHTML = '';
    ctx.appendChild(buildMenu(items));
    ctx.classList.remove('flip');
    ctx.hidden = false;
    const r = ctx.getBoundingClientRect();
    const left = clamp(x, 0, window.innerWidth - r.width - 2);
    const top = y + r.height > window.innerHeight - 2 ? Math.max(0, y - r.height) : y;
    Object.assign(ctx.style, { left: `${left}px`, top: `${top}px` });
    if (left + r.width * 2 > window.innerWidth) ctx.classList.add('flip');
  }

  function closeMenus() {
    const ctx = $('#ctx-menu');
    ctx.hidden = true;
    ctx.innerHTML = '';
    $('#start-menu').hidden = true;
    $('#start-btn').classList.remove('active');
    $('#start-btn').setAttribute('aria-expanded', 'false');
    $$('.mb-item.open').forEach(b => b.classList.remove('open'));
    $$('#start-menu .menu-item.open').forEach(li => li.classList.remove('open'));
  }

  function buildMenuBar(menus) {
    const nav = h('<nav class="menu-bar"></nav>');
    menus.forEach(m => {
      const b = h(`<button class="mb-item" type="button">${esc(m.label)}</button>`);
      b.addEventListener('click', e => {
        e.stopPropagation();
        const wasOpen = b.classList.contains('open');
        closeMenus();
        if (wasOpen) return;
        const r = b.getBoundingClientRect();
        b.classList.add('open');
        showMenu(r.left, r.bottom, typeof m.items === 'function' ? m.items() : m.items);
      });
      nav.appendChild(b);
    });
    return nav;
  }

  const helpMenu = () => [
    { label: 'Help Topics', icon: 'help', action: () => openApp('help') },
    '-',
    { label: `About ${OS_NAME}OS`, icon: 'computer', action: () => openApp('about') },
  ];

  /* ---------------------------------------------------------------------
     Message boxes & links
     --------------------------------------------------------------------- */
  function msgBox({ title = OS_FULL, text = '', type = 'info', buttons = ['OK'] }) {
    return new Promise(resolve => {
      let answered = false;
      const body = h(`<div class="msgbox">
        <div class="msgbox-main">${icon(type, 32)}<div class="msgbox-text">${text}</div></div>
        <div class="btn-row">${buttons.map((b, i) => `<button class="btn${i === 0 ? ' default' : ''}" data-i="${i}">${esc(b)}</button>`).join('')}</div>
      </div>`);
      const win = WM.create({
        title, icon: type, body, width: 380, autoHeight: true, resizable: false, dialog: true, center: true,
        onClose: () => { if (!answered) { answered = true; resolve(-1); } },
      });
      $$('.btn', body).forEach(b => b.addEventListener('click', () => {
        answered = true;
        resolve(+b.dataset.i);
        win.close();
      }));
      setTimeout(() => $('.btn', body).focus(), 60);
      if (type === 'error') Sound.error(); else Sound.ding();
    });
  }

  const isPlaceholder = url => !url || url === '#' || /your-username|example\.com/i.test(url);

  function openLink(url) {
    if (isPlaceholder(url)) {
      msgBox({ type: 'info', title: 'Link', text: '<p>This link hasn\'t been set up yet.</p><p class="muted">Owner tip: add the real URL in <b>js/data.js</b>.</p>' });
      return;
    }
    if (/^mailto:/i.test(url)) openApp('mail');
    else if (/^tel:/i.test(url)) window.location.href = url;
    else window.open(url, '_blank', 'noopener,noreferrer');
  }

  /* ---------------------------------------------------------------------
     Text builders (resume, documents, txt files)
     --------------------------------------------------------------------- */
  function resumeHTML() {
    const contacts = compact([
      OWNER.email && `<a href="mailto:${esc(OWNER.email)}">${esc(OWNER.email)}</a>`,
      OWNER.phone && esc(OWNER.phone),
      OWNER.location && esc(OWNER.location),
      ...D.links.filter(l => !isPlaceholder(l.url)).map(l => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`),
    ]).join(' &nbsp;·&nbsp; ');
    const section = (title, html) => (html ? `<h2>${title}</h2>${html}` : '');
    return `
      <header class="r-head">
        <h1>${esc(OWNER.fullName || OWNER.name)}</h1>
        <p class="r-role">${esc(OWNER.role)}</p>
        <p class="r-contact">${contacts}</p>
      </header>
      ${section('Summary', OWNER.summary ? `<p>${esc(OWNER.summary)}</p>` : '')}
      ${section('Experience', D.experience.map(j => `
        <div class="r-item">
          <div class="r-row"><strong>${esc(j.role)} — ${esc(j.company)}</strong><span>${esc(j.period)}</span></div>
          ${j.location ? `<p class="r-sub">${esc(j.location)}</p>` : ''}
          ${j.points && j.points.length ? `<ul>${j.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul>` : ''}
        </div>`).join(''))}
      ${section('Projects', D.projects.map(p => `
        <div class="r-item">
          <div class="r-row"><strong>${esc(p.name)}</strong><span>${esc(p.year || '')}</span></div>
          <p class="r-sub">${esc(compact([p.tagline, (p.tech || []).join(', ')]).join(' · '))}</p>
        </div>`).join(''))}
      ${section('Skills', D.skills.map(c => `<p><strong>${esc(c.category)}:</strong> ${c.items.map(s => esc(s.name)).join(', ')}</p>`).join(''))}
      ${section('Education', D.education.map(e => `
        <div class="r-item">
          <div class="r-row"><strong>${esc(e.degree)}</strong><span>${esc(e.period)}</span></div>
          <p class="r-sub">${esc(compact([e.school, e.location]).join(', '))}</p>
          ${e.details && e.details.length ? `<ul>${e.details.map(d => `<li>${esc(d)}</li>`).join('')}</ul>` : ''}
        </div>`).join(''))}
      ${section('Certifications', D.certificates.length ? `<ul>${D.certificates.map(c => `<li>${esc(c.name)} — ${esc(compact([c.issuer, c.year]).join(', '))}</li>`).join('')}</ul>` : '')}`;
  }

  const experienceHTML = j => `
    <h1>${esc(j.role)}</h1>
    <p class="r-sub"><strong>${esc(j.company)}</strong>${j.location ? ` · ${esc(j.location)}` : ''} · ${esc(j.period)}</p>
    ${j.summary ? `<p>${esc(j.summary)}</p>` : ''}
    ${j.points && j.points.length ? `<h2>What I did</h2><ul>${j.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul>` : ''}
    ${j.tech && j.tech.length ? `<h2>Tech used</h2><div class="chips">${chips(j.tech)}</div>` : ''}`;

  const aboutText = () => [
    `ABOUT ${(OWNER.fullName || OWNER.name).toUpperCase()}`,
    '='.repeat(40),
    '',
    D.about.join('\n\n'),
    '',
    `Role:      ${OWNER.role}`,
    OWNER.location ? `Location:  ${OWNER.location}` : '',
    OWNER.status ? `Status:    ${OWNER.status}` : '',
  ].join('\n');

  const educationText = e => [
    e.degree, e.school, compact([e.period, e.location]).join(' · '), '',
    ...(e.details || []).map(d => `- ${d}`),
  ].join('\n');

  const readmeText = () => [
    `Welcome to ${OS_FULL}!`,
    '',
    `This computer belongs to ${OWNER.fullName || OWNER.name}, ${OWNER.role}.`,
    '',
    'Where to look:',
    '  My Documents\\Resume.doc      - the resume',
    '  My Documents\\Experience      - where I have worked',
    '  My Documents\\Projects        - things I have built',
    '  My Documents\\My Journey.exe  - my story as a setup wizard',
    '',
    'Power users: open Command Prompt and type HELP.',
  ].join('\n');

  /* ---------------------------------------------------------------------
     Virtual file system (built from data.js)
     --------------------------------------------------------------------- */
  let FS = null;

  function buildFS() {
    const F = (name, ic, open, extra = {}) => ({ type: 'file', name, icon: ic, open, ...extra });
    const Dir = (name, ic, children, extra = {}) => ({ type: 'folder', name, icon: ic, children, ...extra });
    const txt = (key, name, text) => F(name, 'txt', () => openApp('notepad', { key, title: name, text }), { text });

    const experience = Dir('Experience', 'folder', D.experience.map((j, i) =>
      F(`${j.company}.doc`, 'doc', () => openApp('doc', { key: `exp${i}`, title: `${j.company}.doc - WritePad`, html: experienceHTML(j) }), { desc: `${j.role} · ${j.period}` })));
    const projects = Dir('Projects', 'folder', D.projects.map((p, i) =>
      F(`${p.name}.exe`, p.icon || 'exe', () => openApp('project', { index: i }), { desc: p.tagline })));
    const education = Dir('Education', 'folder', D.education.map((e, i) => txt(`edu${i}`, `${e.school}.txt`, educationText(e))));
    const certificates = Dir('Certificates', 'folder', D.certificates.map((c, i) => (c.url
      ? F(`${c.name}.url`, 'cert', () => openLink(c.url), { desc: compact([c.issuer, c.year]).join(' · ') })
      : txt(`cert${i}`, `${c.name}.txt`, `${c.name}\n${compact([c.issuer, c.year]).join(' — ')}`))));
    const links = Dir('Links', 'folder', D.links.map(l => F(`${l.label}.url`, l.icon || 'globe', () => openLink(l.url), { desc: l.url })));

    const docs = Dir('My Documents', 'docs', compact([
      experience, projects, education, certificates, links,
      F('Resume.doc', 'doc', () => openApp('resume'), { desc: 'My resume' }),
      OWNER.resumePdf && F('Resume.pdf', 'pdf', () => openLink(OWNER.resumePdf), { desc: 'Resume (PDF)' }),
      txt('about-txt', 'About Me.txt', aboutText()),
      F('My Journey.exe', 'journey', () => openApp('journey'), { desc: 'Journey Setup Wizard' }),
      F('Skills.cpl', 'skills', () => openApp('skills'), { desc: 'Skills Properties' }),
    ]));
    const games = Dir('Games', 'games', [
      F('Snake.exe', 'snake', () => openApp('snake'), { desc: 'Eat, grow, don\'t bite yourself' }),
      F('Pairs.exe', 'cards', () => openApp('pairs'), { desc: 'Memory card matching game' }),
    ]);
    const programs = Dir('Program Files', 'programs', [
      games,
      F('Command Prompt.exe', 'terminal', () => openApp('cmd')),
      F('Journey Setup.exe', 'journey', () => openApp('journey')),
      F('Mail.exe', 'mail', () => openApp('mail')),
      F('Notepad.exe', 'txt', () => openApp('notepad')),
    ]);
    const cdrive = Dir('Local Disk (C:)', 'drive', [docs, programs, txt('readme', 'README.txt', readmeText())], { addr: 'C:\\' });
    const control = Dir('Control Panel', 'settings', [
      F('Display.cpl', 'display', () => openApp('display')),
      F('Skills.cpl', 'skills', () => openApp('skills')),
      F('System.cpl', 'computer', () => openApp('about')),
    ], { addr: 'Control Panel' });
    const floppy = F('3½ Floppy (A:)', 'floppy', () => msgBox({ type: 'error', title: 'A:\\', text: '<p>A:\\ is not accessible.</p><p>The device is not ready.</p>' }));
    const root = Dir('My Computer', 'computer', [floppy, cdrive, control], { addr: 'My Computer' });
    const recycle = Dir('Recycle Bin', D.recycleBin.length ? 'recycleFull' : 'recycle',
      D.recycleBin.map((r, i) => txt(`bin${i}`, r.name, r.content)), { addr: 'Recycle Bin' });

    const walk = (n, parent) => {
      n.parent = parent;
      if (!n.addr) n.addr = parent.addr.endsWith('\\') ? parent.addr + n.name : `${parent.addr}\\${n.name}`;
      (n.children || []).forEach(c => walk(c, n));
    };
    walk(root, null);
    walk(recycle, null);
    return { root, cdrive, docs, programs, games, control, recycle, experience, projects, education, certificates, links };
  }

  const allNodes = () => {
    const out = [];
    const walk = n => { out.push(n); (n.children || []).forEach(walk); };
    walk(FS.root); walk(FS.recycle);
    return out;
  };
  const openNode = n => (n.type === 'folder' ? openExplorer(n) : n.open());
  const nodeItem = n => (n.type === 'folder'
    ? { label: n.name, icon: n.icon, sub: n.children.length ? n.children.map(nodeItem) : [{ label: '(Empty)', disabled: true }] }
    : { label: n.name, icon: n.icon, action: () => openNode(n) });

  // Turn a typed name ("resume", "cmd", "projects", a URL...) into an action.
  function resolveTarget(q) {
    const raw = q.trim();
    const s = raw.toLowerCase();
    const bare = s.replace(/\.(exe|doc|txt|cpl)$/, '');
    const apps = {
      cmd: 'cmd', command: 'cmd', terminal: 'cmd', 'command prompt': 'cmd', dos: 'cmd',
      resume: 'resume', cv: 'resume', notepad: 'notepad', mail: 'mail', contact: 'mail', email: 'mail', hire: 'mail',
      journey: 'journey', 'my journey': 'journey', 'journey setup': 'journey', skills: 'skills',
      about: 'about', 'about me': 'about', system: 'about', winver: 'about', whoami: 'about',
      display: 'display', settings: 'display', help: 'help', welcome: 'welcome', shutdown: 'shutdown',
      snake: 'snake', pairs: 'pairs', memory: 'pairs', cards: 'pairs',
    };
    if (apps[bare]) return () => openApp(apps[bare]);
    const folders = {
      explorer: FS.root, 'my computer': FS.root, computer: FS.root, 'c:': FS.cdrive, 'c:\\': FS.cdrive,
      documents: FS.docs, 'my documents': FS.docs, projects: FS.projects, experience: FS.experience,
      education: FS.education, certificates: FS.certificates, links: FS.links,
      games: FS.games, game: FS.games,
      control: FS.control, 'control panel': FS.control, 'recycle bin': FS.recycle, trash: FS.recycle,
    };
    if (folders[s]) return () => openExplorer(folders[s]);
    const node = allNodes().find(n => n.addr.toLowerCase() === s || n.name.toLowerCase() === s || stripExt(n.name).toLowerCase() === bare);
    if (node) return () => openNode(node);
    if (/^(https?:\/\/|www\.)/i.test(raw)) return () => openLink(/^www\./i.test(raw) ? `https://${raw}` : raw);
    return null;
  }

  /* ---------------------------------------------------------------------
     Apps
     --------------------------------------------------------------------- */
  const APPS = {
    explorer: a => openExplorer((a && a.node) || FS.root),
    notepad: a => openNotepad(a),
    doc: a => openDoc(a),
    resume: () => openDoc({ key: 'resume', title: 'Resume.doc - WritePad', html: resumeHTML(), pdf: OWNER.resumePdf, width: 760, height: 580 }),
    project: a => openProject(a),
    skills: () => openSkills(),
    journey: () => openJourney(),
    about: () => openAbout(),
    mail: () => openMail(),
    cmd: () => openCmd(),
    display: () => openDisplay(),
    run: () => openRun(),
    help: () => openHelp(),
    welcome: () => openWelcome(),
    shutdown: () => openShutdown(),
    snake: () => openSnake(),
    pairs: () => openPairs(),
  };

  function openApp(id, args = {}) {
    closeMenus();
    const fn = APPS[id];
    if (!fn) return msgBox({ type: 'error', title: 'Error', text: `Cannot find '${esc(id)}'.` });
    return fn(args || {});
  }

  /* ---------- tabs (used by several dialogs) ---------- */
  function tabs(list, onChange) {
    const root = h(`<div class="tabs">
      <div class="tab-strip" role="tablist">${list.map((t, i) => `<button class="tab${i === 0 ? ' active' : ''}" role="tab" data-i="${i}">${esc(t.label)}</button>`).join('')}</div>
      <div class="tab-panel" role="tabpanel"></div>
    </div>`);
    const panel = $('.tab-panel', root);
    const select = i => {
      $$('.tab', root).forEach((b, j) => { b.classList.toggle('active', i === j); b.setAttribute('aria-selected', String(i === j)); });
      let c = list[i].content;
      if (typeof c === 'function') c = c();
      panel.innerHTML = '';
      if (typeof c === 'string') panel.innerHTML = `<div>${c}</div>`; else panel.appendChild(c);
      panel.scrollTop = 0;
      if (onChange) onChange(i, panel);
    };
    $('.tab-strip', root).addEventListener('click', e => { const b = e.target.closest('.tab'); if (b) select(+b.dataset.i); });
    select(0);
    return root;
  }

  /* ---------- File explorer ---------- */
  function openExplorer(start) {
    const ex = reuse(`explorer:${start.addr}`);
    if (ex) return ex;
    let node = start, back = [], fwd = [], sel = null, win;

    const body = h(`<div class="explorer">
      <div class="toolbar">
        <button class="tool" data-nav="back" title="Back">${icon('back', 16)}<span>Back</span></button>
        <button class="tool" data-nav="fwd" title="Forward">${icon('forward', 16)}<span>Forward</span></button>
        <button class="tool" data-nav="up" title="Up one level">${icon('up', 16)}<span>Up</span></button>
      </div>
      <form class="address-bar">
        <span>Address</span>
        <div class="address-field field"><span class="ico ico-16 addr-ico"></span><input aria-label="Address" spellcheck="false" autocomplete="off"></div>
        <button class="btn btn-sm" type="submit">Go</button>
      </form>
      <div class="explorer-main">
        <nav class="tree field" aria-label="Folders"></nav>
        <div class="files field" role="listbox" tabindex="0" aria-label="Files"></div>
      </div>
    </div>`);
    const files = $('.files', body), tree = $('.tree', body), input = $('input', body);

    const select = (item, el) => {
      sel = item;
      $$('.file-item', files).forEach(x => x.classList.toggle('selected', x === el));
      if (item) win.setStatus(esc(item.name), esc(item.desc || ''));
      else win.setStatus(`${node.children.length} object(s)`, esc(node.addr));
    };
    const openItem = (item, el) => {
      if (item.type === 'folder') go(item);
      else { launching(el); item.open(); }
    };
    const go = n => {
      if (!n || n === node) return;
      back.push(node); fwd = [];
      node = n; render();
    };
    const goBack = () => { if (!back.length) return; fwd.push(node); node = back.pop(); render(); };
    const goFwd = () => { if (!fwd.length) return; back.push(node); node = fwd.pop(); render(); };

    const renderTree = () => {
      tree.innerHTML = '';
      const add = (n, lvl) => {
        if (n.type !== 'folder') return;
        const b = h(`<button class="tree-item${n === node ? ' active' : ''}" style="--lvl:${lvl}">${icon(n.icon, 16)}<span>${esc(n.name)}</span></button>`);
        b.addEventListener('click', () => go(n));
        tree.appendChild(b);
        n.children.forEach(c => add(c, lvl + 1));
      };
      add(FS.root, 0);
      add(FS.recycle, 0);
    };

    const render = () => {
      win.key = `explorer:${node.addr}`;
      win.setTitle(node.name, node.icon);
      input.value = node.addr;
      $('.addr-ico', body).innerHTML = ICONS[node.icon] || ICONS.folder;
      $('[data-nav="back"]', body).disabled = !back.length;
      $('[data-nav="fwd"]', body).disabled = !fwd.length;
      $('[data-nav="up"]', body).disabled = !node.parent;
      files.innerHTML = node.children.length ? '' : '<p class="empty">This folder is empty.</p>';
      node.children.forEach(c => {
        const el = h(`<button class="file-item" role="option" title="${esc(c.desc || c.name)}">${icon(c.icon, 32)}<span>${fname(c.name)}</span></button>`);
        el.addEventListener('click', e => { select(c, el); if (e.detail === 0 || tapOpens()) openItem(c, el); });
        el.addEventListener('dblclick', () => openItem(c, el));
        files.appendChild(el);
      });
      select(null);
      renderTree();
      files.classList.remove('fade-in');
      void files.offsetWidth;
      files.classList.add('fade-in');
    };

    $('.toolbar', body).addEventListener('click', e => {
      const b = e.target.closest('[data-nav]');
      if (!b || b.disabled) return;
      if (b.dataset.nav === 'back') goBack();
      if (b.dataset.nav === 'fwd') goFwd();
      if (b.dataset.nav === 'up') go(node.parent);
    });
    $('form', body).addEventListener('submit', e => {
      e.preventDefault();
      const v = input.value.trim(), q = v.toLowerCase();
      const target = allNodes().find(n => n.type === 'folder' && (n.addr.toLowerCase() === q || n.name.toLowerCase() === q));
      if (target) { go(target); return; }
      const fn = resolveTarget(v);
      input.value = node.addr;
      if (fn) fn();
      else msgBox({ type: 'error', title: 'Address', text: `Cannot find '${esc(v)}'. Make sure the path is correct.` });
    });
    files.addEventListener('pointerdown', e => { if (e.target === files) select(null); });
    files.addEventListener('keydown', e => {
      if (e.key === 'Backspace') { e.preventDefault(); goBack(); }
    });

    win = WM.create({
      title: start.name, icon: start.icon, width: 640, height: 440, body, status: '',
      menu: [
        { label: 'File', items: () => compact([sel && { label: 'Open', bold: true, action: () => openItem(sel) }, sel && '-', { label: 'Close', action: () => win.close() }]) },
        { label: 'View', items: [{ label: 'Refresh', action: () => render() }] },
        { label: 'Go', items: () => [
          { label: 'Back', icon: 'back', disabled: !back.length, action: goBack },
          { label: 'Forward', icon: 'forward', disabled: !fwd.length, action: goFwd },
          { label: 'Up One Level', icon: 'up', disabled: !node.parent, action: () => go(node.parent) },
          '-',
          { label: 'My Computer', icon: 'computer', action: () => go(FS.root) },
          { label: 'My Documents', icon: 'docs', action: () => go(FS.docs) },
          { label: 'Recycle Bin', icon: FS.recycle.icon, action: () => go(FS.recycle) },
        ] },
        { label: 'Help', items: helpMenu },
      ],
    });
    render();
    return win;
  }

  /* ---------- Notepad ---------- */
  function openNotepad({ key, title, text = '' } = {}) {
    if (key) { const ex = reuse(`np:${key}`); if (ex) return ex; }
    const name = title || 'Untitled';
    const ta = h(`<textarea class="notepad" spellcheck="false" aria-label="${esc(name)}"></textarea>`);
    ta.value = text;
    let wrap = true, win;
    win = WM.create({
      key: key ? `np:${key}` : null, title: `${name} - Notepad`, icon: 'txt', width: 560, height: 420, body: ta,
      menu: [
        { label: 'File', items: [{ label: 'New', action: () => openNotepad() }, '-', { label: 'Exit', action: () => win.close() }] },
        { label: 'Edit', items: [
          { label: 'Select All', action: () => { ta.focus(); ta.select(); } },
          { label: 'Time/Date', action: () => { ta.focus(); ta.setRangeText(new Date().toLocaleString(), ta.selectionStart, ta.selectionEnd, 'end'); } },
        ] },
        { label: 'Format', items: () => [{ label: 'Word Wrap', checked: wrap, action: () => { wrap = !wrap; ta.classList.toggle('nowrap', !wrap); } }] },
        { label: 'Help', items: helpMenu },
      ],
    });
    if (!text) setTimeout(() => ta.focus(), 220);
    return win;
  }

  /* ---------- WritePad (documents, resume, help) ---------- */
  function printPaper(paper) {
    const root = $('#print-root');
    root.innerHTML = '';
    root.appendChild(paper.cloneNode(true));
    document.body.classList.add('printing');
    const done = () => { document.body.classList.remove('printing'); root.innerHTML = ''; window.removeEventListener('afterprint', done); };
    window.addEventListener('afterprint', done);
    window.print();
  }

  function openDoc({ key, title = 'Document - WritePad', html = '', pdf = '', width = 700, height = 540, icon: ic = 'doc' } = {}) {
    if (key) { const ex = reuse(`doc:${key}`); if (ex) return ex; }
    const body = h(`<div class="writepad">
      <div class="toolbar">
        <button class="tool" data-act="print" title="Print">${icon('print', 16)}<span>Print</span></button>
        ${pdf ? `<button class="tool" data-act="pdf" title="Download PDF">${icon('pdf', 16)}<span>Download PDF</span></button>` : ''}
        <span class="tool-sep"></span>
        <button class="tool" data-act="zout" title="Smaller text" aria-label="Smaller text">A−</button>
        <button class="tool" data-act="zin" title="Bigger text" aria-label="Bigger text">A+</button>
      </div>
      <div class="ruler" aria-hidden="true"></div>
      <div class="doc-scroll"><article class="paper">${html}</article></div>
    </div>`);
    const paper = $('.paper', body);
    let zoom = 1, win;
    const setZoom = d => { zoom = clamp(Math.round((zoom + d) * 10) / 10, 0.7, 1.6); paper.style.setProperty('--zoom', zoom); };
    $('.toolbar', body).addEventListener('click', e => {
      const b = e.target.closest('.tool');
      if (!b) return;
      const act = b.dataset.act;
      if (act === 'print') printPaper(paper);
      if (act === 'pdf') openLink(pdf);
      if (act === 'zin') setZoom(0.1);
      if (act === 'zout') setZoom(-0.1);
    });
    win = WM.create({
      key: key ? `doc:${key}` : null, title, icon: ic, width, height, body, status: 'For Help, press F1',
      menu: [
        { label: 'File', items: () => compact([
          { label: 'Print...', icon: 'print', action: () => printPaper(paper) },
          pdf && { label: 'Download PDF', icon: 'pdf', action: () => openLink(pdf) },
          '-',
          { label: 'Exit', action: () => win.close() },
        ]) },
        { label: 'View', items: [{ label: 'Zoom In', action: () => setZoom(0.1) }, { label: 'Zoom Out', action: () => setZoom(-0.1) }, { label: 'Actual Size', action: () => setZoom(1 - zoom) }] },
        { label: 'Help', items: helpMenu },
      ],
    });
    return win;
  }

  function openHelp() {
    return openDoc({
      key: 'help', title: 'Help Topics', icon: 'help', width: 600, height: 520,
      html: `
        <h1>Welcome to ${brand()}</h1>
        <p>This portfolio works like a classic desktop computer. Here's how to find your way around.</p>
        <h2>The basics</h2>
        <ul>
          <li><b>Double-click</b> an icon to open it. On a phone or tablet, just <b>tap</b>.</li>
          <li>Drag a window by its <b>title bar</b>. Resize it from the bottom-right corner.</li>
          <li>The buttons at the top-right of a window minimize, maximize and close it.</li>
          <li>Every open window gets a button on the <b>taskbar</b>. Click it to switch.</li>
        </ul>
        <h2>Where to look</h2>
        <ul>
          <li><b>Resume.doc</b> — my full resume (you can print it).</li>
          <li><b>My Documents</b> — experience, projects, education and more.</li>
          <li><b>My Journey</b> — my story, told as a setup wizard.</li>
          <li><b>Contact Me</b> — send me a message.</li>
        </ul>
        <h2>Power users</h2>
        <ul>
          <li>Open <b>Command Prompt</b> and type <code>help</code>.</li>
          <li><b>Start → Run...</b> understands names like <code>resume</code>, <code>projects</code> or <code>cmd</code>.</li>
          <li>Right-click the desktop for more options. The <b>Settings</b> icon changes the theme, wallpaper, icon size, clock and effects.</li>
        </ul>`,
    });
  }

  /* ---------- Project viewer ---------- */
  function openProject({ index = 0 } = {}) {
    const n = D.projects.length;
    if (!n) return msgBox({ text: 'No projects yet. Add some in <b>js/data.js</b>.' });
    const ex = reuse('project', w => w.api.show(index));
    if (ex) return ex;
    let i = clamp(index, 0, n - 1), win;
    const body = h(`<div class="pad-app">
      <div class="tabs-host" style="display:flex;flex:1;min-height:0"></div>
      <div class="btn-row">
        <button class="btn btn-sm" data-act="prev">&lt; Prev</button>
        <button class="btn btn-sm" data-act="next">Next &gt;</button>
        <span class="spacer"></span>
        <button class="btn" data-act="src">${icon('code', 16)} Source</button>
        <button class="btn default" data-act="live">${icon('globe', 16)} Live demo</button>
      </div>
    </div>`);
    const host = $('.tabs-host', body);

    const render = () => {
      const p = D.projects[i];
      win.setTitle(`${p.name}.exe`, p.icon || 'exe');
      win.setStatus(`Project ${i + 1} of ${n}`, esc(compact([p.type, p.year]).join(' · ')));
      const props = [['Type', p.type], ['Year', p.year], ['My role', p.role], ['Status', p.status]].filter(r => r[1]);
      const general = `
        <div class="proj-head">${icon(p.icon || 'exe', 32)}<div><h3>${esc(p.name)}</h3><p>${esc(p.tagline || '')}</p></div></div>
        <div class="proj-shot field">${p.image
          ? `<img src="${esc(p.image)}" alt="Screenshot of ${esc(p.name)}" loading="lazy">`
          : `<div class="no-preview">${icon('image', 32)}<span>No preview available</span></div>`}</div>
        <p class="desc selectable">${esc(p.description || '')}</p>
        ${props.length ? `<table class="props">${props.map(([k, v]) => `<tr><td>${k}:</td><td>${esc(v)}</td></tr>`).join('')}</table>` : ''}`;
      const linkBtns = compact([
        p.github && `<a class="btn btn-sm" href="${esc(p.github)}" target="_blank" rel="noopener">${icon('code', 16)} Source code</a>`,
        p.live && `<a class="btn btn-sm" href="${esc(p.live)}" target="_blank" rel="noopener">${icon('globe', 16)} Live demo</a>`,
      ]).join('');
      const details = `
        ${p.highlights && p.highlights.length ? `<fieldset class="group"><legend>Highlights</legend><ul class="selectable">${p.highlights.map(x => `<li>${esc(x)}</li>`).join('')}</ul></fieldset>` : ''}
        ${p.tech && p.tech.length ? `<fieldset class="group"><legend>Built with</legend><div class="chips">${chips(p.tech)}</div></fieldset>` : ''}
        <fieldset class="group"><legend>Links</legend>${linkBtns ? `<div class="link-list">${linkBtns}</div>` : '<span class="muted">No public links for this project.</span>'}</fieldset>`;
      host.innerHTML = '';
      host.appendChild(tabs([{ label: 'General', content: general }, { label: 'Details', content: details }]));
      $('[data-act="prev"]', body).disabled = n < 2;
      $('[data-act="next"]', body).disabled = n < 2;
      $('[data-act="src"]', body).disabled = !p.github;
      $('[data-act="live"]', body).disabled = !p.live;
    };

    $('.btn-row', body).addEventListener('click', e => {
      const b = e.target.closest('.btn');
      if (!b) return;
      const p = D.projects[i];
      if (b.dataset.act === 'prev') { i = (i - 1 + n) % n; render(); }
      if (b.dataset.act === 'next') { i = (i + 1) % n; render(); }
      if (b.dataset.act === 'src') openLink(p.github);
      if (b.dataset.act === 'live') openLink(p.live);
    });

    win = WM.create({ key: 'project', title: 'Project', icon: 'exe', width: 560, height: 580, body, status: '' });
    win.api = { show: idx => { i = clamp(idx, 0, n - 1); render(); } };
    render();
    return win;
  }

  /* ---------- Skills ---------- */
  const levelLabel = v => (v >= 85 ? 'Expert' : v >= 70 ? 'Advanced' : v >= 50 ? 'Intermediate' : 'Learning');

  /* ---------- Skill logos ----------
     Logos come from the Devicon set (pinned version) and are picked from the
     skill name: "HTML & CSS" -> html5 + css3. Set `icon: "slug"` (or a list in
     `icons`, or an image URL) on a skill in data.js to choose one yourself. */
  const DEVICON = 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons';
  const DEVICON_VARIANT = { django: 'plain', graphql: 'plain', jest: 'plain', amazonwebservices: 'original-wordmark' };
  const SKILL_RULES = [
    ['reactnative', /\breact[\s-]*native\b/], ['react', /\breact(\.?js)?\b/], ['nextjs', /\bnext(\.?js)?\b/],
    ['vuejs', /\bvue(\.?js)?\b/], ['angular', /\bangular/], ['svelte', /\bsvelte/], ['redux', /\bredux/],
    ['typescript', /\btypescript\b|^ts$/], ['javascript', /\bjavascript\b|^js$|\becmascript/], ['java', /\bjava\b/],
    ['python', /\bpython/], ['cplusplus', /c\+\+|\bcpp\b/], ['csharp', /c#|\bc\s*sharp\b/], ['dot-net', /\.net\b|\bdotnet\b/],
    ['c', /^c$/], ['go', /^go$|\bgolang\b/], ['rust', /\brust\b/], ['kotlin', /\bkotlin/], ['swift', /\bswift/],
    ['php', /\bphp\b/], ['ruby', /\bruby/], ['dart', /\bdart\b/], ['flutter', /\bflutter/],
    ['tailwindcss', /\btailwind/], ['sass', /\bs[ac]ss\b/], ['bootstrap', /\bbootstrap/], ['jquery', /\bjquery/],
    ['html5', /\bhtml/], ['css3', /\bcss3?\b/],
    ['nodejs', /\bnode(\.?js)?\b/], ['express', /\bexpress/], ['django', /\bdjango/], ['flask', /\bflask/],
    ['fastapi', /\bfastapi/], ['spring', /\bspring/], ['graphql', /\bgraphql/],
    ['mongodb', /\bmongo/], ['postgresql', /\bpostgres/], ['mysql', /\bmysql/], ['sqlite', /\bsqlite/],
    ['redis', /\bredis/], ['firebase', /\bfirebase/], ['supabase', /\bsupabase/],
    ['githubactions', /\bgithub actions/], ['azuredevops', /\bazure devops/], ['terraform', /\bterraform/],
    ['helm', /\bhelm\b/], ['maven', /\bmaven/], ['gradle', /\bgradle/],
    ['amazonwebservices', /\baws\b|amazon web services/], ['googlecloud', /\bgcp\b|google cloud/], ['azure', /\bazure/],
    ['docker', /\bdocker/], ['kubernetes', /\bkubernetes|\bk8s\b/], ['github', /\bgithub/], ['gitlab', /\bgitlab/],
    ['git', /^git\b|\bgit$/], ['linux', /\blinux|\bubuntu/], ['bash', /\bbash\b|\bshell\b/], ['vscode', /\bvs ?code/],
    ['figma', /\bfigma/], ['jest', /\bjest\b/], ['webpack', /\bwebpack/], ['vite', /\bvite\b/], ['npm', /\bnpm\b/],
    ['nginx', /\bnginx/], ['android', /\bandroid/], ['jira', /\bjira/], ['postman', /\bpostman/],
    ['tensorflow', /\btensorflow/], ['pytorch', /\bpytorch/], ['pandas', /\bpandas/], ['numpy', /\bnumpy/],
    ['vercel', /\bvercel/], ['netlify', /\bnetlify/],
  ];
  const DEVICON_SLUGS = new Set(SKILL_RULES.map(r => r[0]));

  function skillLogoIds(s) {
    const given = s.icons || (s.icon ? [s.icon] : null);
    let ids = given || String(s.name || '').split(/\s*(?:\/|,|&|\band\b)\s*/i).map(part => {
      const p = part.trim().toLowerCase();
      const r = SKILL_RULES.find(([, re]) => re.test(p));
      return r && r[0];
    }).filter(Boolean);
    ids = [...new Set(ids)].slice(0, 2);
    if (!ids.length) ids = [/sql|database|\bdb\b/i.test(s.name) ? 'database' : /\bapi|rest\b|http/i.test(s.name) ? 'api' : 'code'];
    return ids;
  }

  function logoHTML(id) {
    if (ICONS[id] && !DEVICON_SLUGS.has(id)) return `<span class="skill-logo">${ICONS[id]}</span>`;
    const src = /[/.]/.test(id) ? id : `${DEVICON}/${id}/${id}-${DEVICON_VARIANT[id] || 'original'}.svg`;
    return `<span class="skill-logo"><img class="skill-img" src="${esc(src)}" alt="" loading="lazy" draggable="false" referrerpolicy="no-referrer"></span>`;
  }

  function openSkills() {
    const ex = reuse('skills');
    if (ex) return ex;
    if (!D.skills.length) return msgBox({ text: 'No skills listed yet. Add them in <b>js/data.js</b>.' });
    const body = h(`<div class="pad-app">
      <div class="tabs-host" style="display:flex;flex:1;min-height:0"></div>
      <div class="btn-row"><button class="btn default" data-act="ok">OK</button></div>
    </div>`);
    // A logo that fails to load (offline, unknown name) falls back to a built-in icon
    body.addEventListener('error', e => {
      if (e.target.classList && e.target.classList.contains('skill-img')) e.target.parentElement.innerHTML = ICONS.code;
    }, true);
    const overview = () => `<div class="skill-grid">${D.skills.flatMap(c => c.items).map(s =>
      `<div class="skill-tile" title="${esc(s.name)}"><div class="skill-logos">${skillLogoIds(s).map(logoHTML).join('')}</div><span>${esc(s.name)}</span></div>`).join('')}</div>`;
    $('.tabs-host', body).appendChild(tabs([
      { label: 'Overview', content: overview },
      ...D.skills.map(c => ({
        label: c.category,
        content: () => `${c.note ? `<p>${esc(c.note)}</p>` : ''}${c.items.map(s => {
          const v = clamp(+s.level || 0, 0, 100);
          return `<div class="skill">
            <div class="skill-logos">${skillLogoIds(s).map(logoHTML).join('')}</div>
            <div class="skill-main">
              <div class="skill-top"><span>${esc(s.name)}</span><span class="muted">${esc(s.label || levelLabel(v))}</span></div>
              <div class="progress field" role="progressbar" aria-valuenow="${v}" aria-valuemin="0" aria-valuemax="100" aria-label="${esc(s.name)}"><div class="progress-fill grow" style="--v:${v}"></div></div>
            </div>
          </div>`;
        }).join('')}`,
      })),
    ]));
    let win;
    $('[data-act="ok"]', body).addEventListener('click', () => win.close());
    win = WM.create({ key: 'skills', title: 'Skills Properties', icon: 'skills', width: 500, height: 490, body });
    return win;
  }

  /* ---------- Journey Setup Wizard ---------- */
  function openJourney() {
    const ex = reuse('journey');
    if (ex) return ex;
    const J = D.journey;
    const total = J.length + 2; // welcome + milestones + finish
    let i = 0, win;
    const body = h(`<div class="wizard">
      <div class="wizard-main">
        <aside class="wizard-art">
          <div class="wizard-logo">${icon('journey', 32)}<span>${esc(OWNER.name)}'s<br>Journey</span></div>
          <ol class="wizard-steps">${J.map((s, k) => `<li data-k="${k + 1}"><span class="mark"></span><span><b>${esc(s.year)}</b> · ${esc(s.title)}</span></li>`).join('')}</ol>
        </aside>
        <div class="wizard-content"></div>
      </div>
      <div class="wizard-foot">
        <div class="wizard-progress"><div class="progress field"><div class="progress-fill"></div></div><span class="wizard-count"></span></div>
        <div class="btn-row">
          <button class="btn" data-act="back">&lt; Back</button>
          <button class="btn default" data-act="next">Next &gt;</button>
          <button class="btn" data-act="cancel">Cancel</button>
        </div>
      </div>
    </div>`);
    const content = $('.wizard-content', body);

    const render = () => {
      if (i === 0) {
        content.innerHTML = `
          <h2>Welcome to the ${esc(OWNER.name)} Journey Setup Wizard</h2>
          <p>This wizard will walk you through the milestones that turned me into the ${esc(OWNER.role.toLowerCase())} I am today.</p>
          <p>It is strongly recommended that you grab a coffee before continuing.</p>
          <p>Click <b>Next</b> to continue.</p>`;
      } else if (i === total - 1) {
        content.innerHTML = `
          <h2>Completing the Journey Setup Wizard</h2>
          <p><b>${esc(OWNER.name)}</b> has been installed successfully — but the journey isn't over. The next chapter could be with <b>your team</b>.</p>
          <label class="check"><input type="checkbox" data-opt="resume" checked> Open my resume</label>
          <label class="check"><input type="checkbox" data-opt="mail"> Send me a message</label>
          <p class="muted">Click <b>Finish</b> to close this wizard.</p>`;
      } else {
        const s = J[i - 1];
        content.innerHTML = `
          <div class="step-year">${esc(s.year)}</div>
          <h2>${esc(s.title)}</h2>
          <p class="selectable">${esc(s.text)}</p>
          ${s.highlights && s.highlights.length ? `<ul>${s.highlights.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
          ${s.unlocked && s.unlocked.length ? `<div class="install"><div>Installing components: <b>${esc(s.unlocked.join(', '))}</b></div><div class="progress small field"><div class="progress-fill grow" style="--v:100"></div></div></div>` : ''}`;
      }
      content.classList.remove('step-in');
      void content.offsetWidth;
      content.classList.add('step-in');
      content.scrollTop = 0;
      $('.wizard-progress .progress-fill', body).style.setProperty('--v', Math.round((i / (total - 1)) * 100));
      $('.wizard-count', body).textContent = `Step ${i + 1} of ${total}`;
      $('[data-act="back"]', body).disabled = i === 0;
      $('[data-act="next"]', body).innerHTML = i === total - 1 ? 'Finish' : 'Next &gt;';
      $$('.wizard-steps li', body).forEach(li => {
        const k = +li.dataset.k;
        li.classList.toggle('done', k < i);
        li.classList.toggle('current', k === i);
      });
    };

    const cancel = async () => {
      if (i === total - 1) { win.close(); return; }
      const r = await msgBox({
        title: 'Exit Setup', type: 'question', buttons: ['Yes', 'No'],
        text: '<p>The journey is not complete.</p><p>Are you sure you want to exit? You\'ll miss the best part.</p>',
      });
      if (r === 0) win.close();
    };

    body.addEventListener('click', e => {
      const li = e.target.closest('.wizard-steps li');
      if (li) { i = +li.dataset.k; render(); return; }
      const b = e.target.closest('.btn');
      if (!b || b.disabled) return;
      if (b.dataset.act === 'back' && i > 0) { i--; render(); }
      if (b.dataset.act === 'cancel') cancel();
      if (b.dataset.act === 'next') {
        if (i < total - 1) { i++; render(); return; }
        const want = o => { const x = $(`[data-opt="${o}"]`, content); return x && x.checked; };
        const r = want('resume'), m = want('mail');
        win.close();
        if (r) openApp('resume');
        if (m) openApp('mail');
      }
    });

    win = WM.create({ key: 'journey', title: 'Journey Setup Wizard', icon: 'journey', width: 660, height: 450, minW: 320, minH: 300, body });
    render();
    return win;
  }

  /* ---------- About (System Properties) ---------- */
  function contactEntries() {
    return compact([
      OWNER.email && { label: 'Email', url: `mailto:${OWNER.email}`, icon: 'mail', text: OWNER.email },
      OWNER.phone && { label: 'Phone', url: `tel:${OWNER.phone.replace(/\s+/g, '')}`, icon: 'phone', text: OWNER.phone },
      ...D.links.filter(l => l.url).map(l => ({ ...l, text: l.url.replace(/^https?:\/\/(www\.)?/, '') })),
    ]);
  }

  function contactPanel() {
    const list = contactEntries();
    const el = h(`<div class="contact-list">
      ${list.map((l, k) => `<button class="contact-row" data-k="${k}">${icon(l.icon || 'globe', 24)}<span><b>${esc(l.label)}</b><br><span class="muted">${esc(l.text)}</span></span></button>`).join('')}
      <div class="btn-row" style="justify-content:flex-start;margin-top:6px"><button class="btn" data-act="mail">${icon('mail', 16)} Write me a message</button></div>
    </div>`);
    el.addEventListener('click', e => {
      const row = e.target.closest('.contact-row');
      if (row) {
        const item = list[+row.dataset.k];
        if (/^mailto:/i.test(item.url)) openApp('mail'); else openLink(item.url);
      }
      if (e.target.closest('[data-act="mail"]')) openApp('mail');
    });
    return el;
  }

  function openAbout() {
    const ex = reuse('about');
    if (ex) return ex;
    const art = OWNER.avatar
      ? `<img class="avatar field" src="${esc(OWNER.avatar)}" alt="${esc(OWNER.fullName || OWNER.name)}">`
      : `<div class="sys-monitor">${icon('computer', 32)}</div>`;
    const general = `<div class="sys-general">${art}
      <div class="sys-info selectable">
        <p><span class="muted">System:</span><br>${brand()}<br>${esc((D.os && D.os.edition) || 'Portfolio Edition')}<br>4.10.${YEAR}</p>
        <p><span class="muted">Registered to:</span><br><b>${esc(OWNER.fullName || OWNER.name)}</b><br>${esc(OWNER.role)}${OWNER.location ? `<br>${esc(OWNER.location)}` : ''}</p>
        ${D.facts.length ? `<p><span class="muted">Computer:</span><br>${D.facts.map(f => `${esc(f.label)}: ${esc(f.value)}`).join('<br>')}</p>` : ''}
      </div></div>`;
    const about = `<div class="about-text selectable">
      ${OWNER.status ? `<p><span class="status-pill">● ${esc(OWNER.status)}</span></p>` : ''}
      ${D.about.map(p => `<p>${esc(p)}</p>`).join('')}
      ${D.interests.length ? `<fieldset class="group"><legend>When I'm not coding</legend><div class="chips">${chips(D.interests)}</div></fieldset>` : ''}
    </div>`;
    const body = h(`<div class="pad-app">
      <div class="tabs-host" style="display:flex;flex:1;min-height:0"></div>
      <div class="btn-row"><button class="btn default" data-act="ok">OK</button><button class="btn" data-act="ok">Cancel</button></div>
    </div>`);
    $('.tabs-host', body).appendChild(tabs([
      { label: 'General', content: general },
      { label: 'About Me', content: about },
      { label: 'Contact', content: contactPanel },
    ]));
    let win;
    $$('[data-act="ok"]', body).forEach(b => b.addEventListener('click', () => win.close()));
    win = WM.create({ key: 'about', title: 'System Properties', icon: 'computer', width: 500, height: 470, body });
    return win;
  }

  /* ---------- Mail (contact form) ----------
     - With a Web3Forms key in data.js, messages are delivered straight to
       your inbox from the portfolio itself.
     - Without one, Send opens Gmail's compose screen in a new tab. */
  const FORM_KEY = ((D.contactForm && D.contactForm.web3formsKey) || '').trim();
  const isEmail = s => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);
  const gmailUrl = (subject, text) =>
    `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(OWNER.email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;

  function openMail() {
    const ex = reuse('mail');
    if (ex) return ex;
    const body = h(`<div class="mail-app">
      <div class="toolbar">
        <button class="tool tool-big" data-act="send" title="${FORM_KEY ? 'Send the message' : 'Open this message in Gmail'}">${icon('send', 24)}<span>Send</span></button>
        <span class="tool-sep"></span>
        ${FORM_KEY ? `<button class="tool tool-big" data-act="gmail" title="Write from your Gmail instead">${icon('globe', 24)}<span>Use Gmail</span></button>` : ''}
        <button class="tool tool-big" data-act="copy" title="Copy my email address">${icon('mail', 24)}<span>Copy address</span></button>
      </div>
      <form class="mail-fields" autocomplete="on">
        <label>To:</label><input class="field" value="${esc(OWNER.email)}" readonly aria-label="To">
        <label>Name:</label><input class="field" data-f="name" name="name" autocomplete="name" placeholder="Your name / company" aria-label="Your name">
        ${FORM_KEY ? '<label>Email:</label><input class="field" data-f="email" name="email" type="email" autocomplete="email" placeholder="you@company.com (so I can reply)" aria-label="Your email">' : ''}
        <label>Subject:</label><input class="field" data-f="subject" value="Let's work together" aria-label="Subject">
        <input type="checkbox" name="botcheck" class="hp" tabindex="-1" aria-hidden="true">
      </form>
      <textarea class="field mail-body" data-f="msg" aria-label="Message" placeholder="Hi ${esc(OWNER.name)}, ..."></textarea>
      ${D.links.length ? `<div class="mail-links"><span class="muted">Also find me on:</span>${D.links.map((l, k) => `<button class="btn btn-sm" data-link="${k}">${icon(l.icon || 'globe', 16)} ${esc(l.label)}</button>`).join('')}</div>` : ''}
    </div>`);
    let win, sending = false;
    const f = k => { const el = $(`[data-f="${k}"]`, body); return el ? el.value.trim() : ''; };
    const fullText = () => f('msg') + (f('name') ? `\n\n— ${f('name')}` : '') + (f('email') ? `\n${f('email')}` : '');

    const openGmail = () => {
      window.open(gmailUrl(f('subject'), fullText()), '_blank', 'noopener,noreferrer');
      win.setStatus('Opened Gmail in a new tab.');
    };

    const sendDirect = async () => {
      if (!isEmail(f('email'))) {
        msgBox({ type: 'warning', title: 'Mail', text: '<p>Please enter your email address so I can reply to you.</p>' });
        return;
      }
      sending = true;
      const btn = $('[data-act="send"]', body);
      btn.disabled = true;
      win.setStatus('Sending...');
      try {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: FORM_KEY,
            subject: `[Portfolio] ${f('subject') || 'New message'}`,
            from_name: f('name') || 'Portfolio visitor',
            name: f('name'),
            email: f('email'),
            message: f('msg'),
            botcheck: $('.hp', body).checked,
          }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data.success) throw new Error(data.message || `HTTP ${res.status}`);
        $('[data-f="msg"]', body).value = '';
        win.setStatus('Message sent.');
        msgBox({ title: 'Mail', text: `<p><b>Message sent!</b></p><p>Thanks for reaching out. I'll reply to <b>${esc(f('email'))}</b> soon.</p>` });
      } catch (err) {
        win.setStatus('Sending failed.');
        const r = await msgBox({
          type: 'error', title: 'Mail', buttons: ['Open Gmail', 'Close'],
          text: `<p>Sorry, the message could not be sent right now.</p><p class="muted">${esc(err.message)}</p><p>You can send it from Gmail instead.</p>`,
        });
        if (r === 0) openGmail();
      } finally {
        sending = false;
        btn.disabled = false;
      }
    };

    const send = () => {
      if (sending) return;
      if (!f('msg')) {
        msgBox({ type: 'warning', title: 'Mail', text: '<p>Your message is empty.</p><p>Write a few words first :)</p>' });
        return;
      }
      if (FORM_KEY) sendDirect(); else openGmail();
    };

    body.addEventListener('click', e => {
      const t = e.target.closest('[data-act], [data-link]');
      if (!t) return;
      if (t.dataset.act === 'send') send();
      if (t.dataset.act === 'gmail') openGmail();
      if (t.dataset.act === 'copy') {
        const ok = () => win.setStatus(`Copied ${esc(OWNER.email)} to the clipboard.`);
        if (navigator.clipboard) navigator.clipboard.writeText(OWNER.email).then(ok, () => win.setStatus(esc(OWNER.email)));
        else win.setStatus(esc(OWNER.email));
      }
      if (t.dataset.link !== undefined) openLink(D.links[+t.dataset.link].url);
    });
    $('form', body).addEventListener('submit', e => e.preventDefault());
    win = WM.create({
      key: 'mail', title: 'New Message', icon: 'mail', width: 560, height: 500, body,
      status: FORM_KEY ? 'Your message goes straight to my inbox.' : 'Send opens Gmail in a new tab.',
    });
    setTimeout(() => $('[data-f="msg"]', body).focus(), 250);
    return win;
  }

  /* ---------- Command Prompt ---------- */
  const DOS_COLORS = { 1: '#0000aa', 2: '#00aa00', 3: '#00aaaa', 4: '#aa0000', 5: '#aa00aa', 6: '#aa5500', 7: '#c0c0c0', 8: '#808080', 9: '#5555ff', a: '#55ff55', b: '#55ffff', c: '#ff5555', d: '#ff55ff', e: '#ffff55', f: '#ffffff' };

  function openCmd() {
    const body = h(`<div class="cmd">
      <div class="cmd-out" aria-live="polite"></div>
      <div class="cmd-line"><span class="cmd-prompt"></span><input class="cmd-input" aria-label="Command" spellcheck="false" autocomplete="off" autocapitalize="off"></div>
    </div>`);
    const out = $('.cmd-out', body), input = $('.cmd-input', body), promptEl = $('.cmd-prompt', body);
    let cwd = FS.cdrive, hist = [], hi = 0, win;
    const prompt = () => `${cwd.addr}>`;
    const print = (t = '') => { out.append(`${t}\n`); body.scrollTop = body.scrollHeight; };
    const findChild = (name, dir = cwd) => {
      const q = name.toLowerCase().replace(/^"|"$/g, '');
      return (dir.children || []).find(c => c.name.toLowerCase() === q || stripExt(c.name).toLowerCase() === q);
    };

    const cmds = {
      help: () => print([
        'Available commands:',
        '',
        '  ABOUT        Who am I?',
        '  SKILLS       What I work with',
        '  EXPERIENCE   Where I have worked',
        '  PROJECTS     Things I have built',
        '  EDUCATION    Where I studied',
        '  CONTACT      How to reach me',
        '  RESUME       Open my resume',
        '  JOURNEY      Run the Journey Setup Wizard',
        '  HIRE         The best command',
        '  SNAKE, PAIRS Take a break and play a game',
        '  THEME <name> Switch theme (type THEME to list them)',
        '  WALLPAPER    Change the wallpaper (type WALLPAPER to list)',
        '  ICONS <size> Desktop icon size: small, medium or large',
        '',
        '  DIR, CD      Browse the file system',
        '  TYPE <file>  Show a text file',
        '  START <x>    Open a file, folder, program or project number',
        '  COLOR <x>    Change text color, e.g. COLOR A',
        '  CLS          Clear the screen',
        '  EXIT         Close this window',
      ].join('\n')),
      about: () => print(`${OWNER.fullName || OWNER.name} — ${OWNER.role}${OWNER.location ? `\n${OWNER.location}` : ''}\n\n${D.about.join('\n\n')}`),
      whoami: () => print(`visitor  (browsing ${OWNER.name}'s portfolio)`),
      skills: () => print(D.skills.map(c => `${c.category.toUpperCase()}\n  ${c.items.map(s => s.name).join(', ')}`).join('\n\n')),
      experience: () => print(D.experience.map(j => `${j.period}\n  ${j.role} @ ${j.company}\n${(j.points || []).map(p => `    - ${p}`).join('\n')}`).join('\n\n')),
      projects: () => print(`${D.projects.map((p, k) => `  ${k + 1}. ${p.name}${p.tagline ? ` — ${p.tagline}` : ''}`).join('\n')}\n\nType START <number> to open a project.`),
      education: () => print(D.education.map(e => `${e.degree}\n  ${e.school}, ${e.period}`).join('\n\n')),
      contact: () => print(contactEntries().map(l => `  ${l.label.padEnd(10)} ${l.text}`).join('\n')),
      resume: () => { print('Opening Resume.doc...'); openApp('resume'); },
      journey: () => { print('Launching Journey Setup Wizard...'); openApp('journey'); },
      hire: () => { print('Excellent decision. Opening a new message...'); openApp('mail'); },
      theme: arg => {
        const t = THEMES.find(x => x.id === (arg || '').toLowerCase());
        if (!t) { print(`Usage: THEME <name>\nThemes: ${THEMES.map(x => x.id).join(', ')}  (current: ${settings.theme})`); return; }
        settings.theme = t.id;
        saveSettings();
        applySettings();
        print(`Theme changed to ${t.label}.`);
      },
      wallpaper: arg => {
        const w = WALLPAPERS.find(x => x.id === (arg || '').toLowerCase());
        if (!w) { print(`Usage: WALLPAPER <name>
Wallpapers: ${WALLPAPERS.map(x => x.id).join(', ')}  (current: ${settings.wallpaper})`); return; }
        setSetting('wallpaper', w.id);
        print(`Wallpaper changed to ${w.label}.`);
      },
      icons: arg => {
        const k = (arg || '').toLowerCase();
        if (!ICON_SIZES[k]) { print(`Usage: ICONS <size>
Sizes: ${Object.keys(ICON_SIZES).join(', ')}  (current: ${settings.iconSize})`); return; }
        setSetting('iconSize', k);
        print(`Desktop icons are now ${ICON_SIZES[k].label.toLowerCase()}.`);
      },
      snake: () => { print('Loading Snake...'); openApp('snake'); },
      pairs: () => { print('Loading Pairs...'); openApp('pairs'); },
      games: () => print('Games installed:\n  SNAKE   Eat, grow, don\'t bite yourself\n  PAIRS   Find all the matching cards'),
      mail: () => openApp('mail'),
      sudo: () => print('Nice try. This incident will be reported. ;)'),
      dir: () => {
        const kids = cwd.children || [];
        print(` Directory of ${cwd.addr}\n`);
        kids.forEach(k => print(`  ${k.type === 'folder' ? '<DIR>   ' : '        '}  ${k.name}`));
        print(`\n        ${kids.filter(k => k.type !== 'folder').length} file(s)    ${kids.filter(k => k.type === 'folder').length} dir(s)`);
      },
      cd: arg => {
        if (!arg) { print(cwd.addr); return; }
        if (/^[\\/]$/.test(arg) || /^c:\\?$/i.test(arg)) { cwd = FS.cdrive; return; }
        let dir = cwd;
        for (const part of arg.split(/[\\/]+/).filter(Boolean)) {
          if (part === '..') { if (dir !== FS.cdrive && dir.parent) dir = dir.parent; continue; }
          if (part === '.') continue;
          const t = findChild(part, dir);
          if (!t || t.type !== 'folder') { print('The system cannot find the path specified.'); return; }
          dir = t;
        }
        cwd = dir;
      },
      type: arg => {
        const t = arg && findChild(arg);
        if (!t) { print('The system cannot find the file specified.'); return; }
        if (t.type === 'folder') { print('Access is denied.'); return; }
        print(t.text || `${t.name} is not a text file. Try: START ${t.name}`);
      },
      start: arg => {
        if (!arg) { print('Usage: START <file | folder | program | project number>'); return; }
        if (/^\d+$/.test(arg) && D.projects[+arg - 1]) { print(`Starting ${D.projects[+arg - 1].name}.exe...`); openApp('project', { index: +arg - 1 }); return; }
        const t = findChild(arg);
        if (t) { print(`Starting ${t.name}...`); openNode(t); return; }
        const fn = resolveTarget(arg);
        if (fn) { print(`Starting ${arg}...`); fn(); return; }
        print(`Cannot find '${arg}'.`);
      },
      cls: () => { out.textContent = ''; },
      ver: () => print(`${OS_FULL} [Version 4.10.${YEAR}]`),
      date: () => print(`The current date is: ${new Date().toDateString()}`),
      time: () => print(`The current time is: ${new Date().toLocaleTimeString()}`),
      echo: arg => print(arg),
      color: arg => {
        const c = DOS_COLORS[(arg || '7').toLowerCase().slice(-1)];
        if (!c) { print('Usage: COLOR <1-9 or A-F>, e.g. COLOR A for green'); return; }
        body.style.color = c;
      },
      exit: () => win.close(),
    };
    const ALIAS = { ls: 'dir', clear: 'cls', open: 'start', cv: 'resume', '?': 'help', exp: 'experience', work: 'experience' };

    const run = line => {
      print(prompt() + line);
      const trimmed = line.trim();
      if (!trimmed) return;
      hist.push(trimmed);
      hi = hist.length;
      if (trimmed.toLowerCase() === 'cd..') { cmds.cd('..'); print(); return; }
      const m = trimmed.match(/^(\S+)\s*(.*)$/);
      const name = m[1].toLowerCase();
      const fn = cmds[ALIAS[name] || name];
      if (fn) { fn(m[2].trim()); if (name !== 'cls' && name !== 'clear') print(); return; }
      const t = findChild(trimmed);
      if (t) { openNode(t); print(); return; }
      print(`'${m[1]}' is not recognized as an internal or external command,\noperable program or batch file. Type HELP for a list of commands.\n`);
    };

    input.addEventListener('keydown', e => {
      if (e.key === 'Enter') {
        const v = input.value;
        input.value = '';
        run(v);
        promptEl.textContent = prompt();
        body.scrollTop = body.scrollHeight;
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (hi > 0) input.value = hist[--hi];
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (hi < hist.length - 1) input.value = hist[++hi]; else { hi = hist.length; input.value = ''; }
      } else if (e.key === 'Tab') {
        e.preventDefault();
        const m = input.value.match(/^(.*?)(\S*)$/);
        const hit = (cwd.children || []).find(c => c.name.toLowerCase().startsWith(m[2].toLowerCase()));
        if (m[2] && hit) input.value = m[1] + hit.name;
      }
    });
    body.addEventListener('click', () => { if (!String(window.getSelection())) input.focus(); });

    win = WM.create({ title: 'Command Prompt', icon: 'terminal', width: 640, height: 400, body });
    print(`${OS_FULL} [Version 4.10.${YEAR}]\n(C) Copyright ${OWNER.name} 1998-${YEAR}.\n\nType HELP and press Enter to see what you can do.\n`);
    promptEl.textContent = prompt();
    setTimeout(() => input.focus(), 250);
    return win;
  }

  /* ---------- Games: shared helpers ---------- */
  const pad = (n, len) => String(n).padStart(len, '0');

  // Keyboard input reaches a game only while its window is the active one.
  function gameKeys(getWin, handler) {
    const fn = e => {
      const w = getWin();
      if (w && WM.active === w && !w.minimized && !e.target.closest('input, textarea')) handler(e);
    };
    window.addEventListener('keydown', fn);
    return () => window.removeEventListener('keydown', fn);
  }

  /* ---------- Snake ---------- */
  function openSnake() {
    const ex = reuse('snake');
    if (ex) return ex;
    const N = 20, CELL = 16, SIZE = N * CELL;
    const DIRS = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
    const body = h(`<div class="game">
      <div class="game-bar">
        <div class="lcd" title="Score"><span>SCORE</span><b data-v="score">0000</b></div>
        <button class="btn btn-sm" data-act="new">New game</button>
        <div class="lcd" title="Best score"><span>BEST</span><b data-v="best">0000</b></div>
      </div>
      <div class="game-stage field"><canvas width="${SIZE}" height="${SIZE}" aria-label="Snake game board"></canvas></div>
      <div class="dpad">
        <button class="btn" data-dir="up" aria-label="Up">▲</button>
        <button class="btn" data-dir="left" aria-label="Left">◀</button>
        <button class="btn" data-act="pause" aria-label="Pause or resume">❚❚</button>
        <button class="btn" data-dir="right" aria-label="Right">▶</button>
        <button class="btn" data-dir="down" aria-label="Down">▼</button>
      </div>
    </div>`);
    const canvas = $('canvas', body), ctx = canvas.getContext('2d');
    const scoreEl = $('[data-v="score"]', body), bestEl = $('[data-v="best"]', body);
    let snake, dir, queue, food, score, state, won, timer = null, win;
    let best = store.get('snakeBest', 0);
    bestEl.textContent = pad(best, 4);

    const placeFood = () => {
      const free = [];
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
        if (!snake.some(s => s.x === x && s.y === y)) free.push({ x, y });
      }
      food = free.length ? free[Math.floor(Math.random() * free.length)] : null;
    };

    const draw = () => {
      ctx.fillStyle = '#000';
      ctx.fillRect(0, 0, SIZE, SIZE);
      ctx.fillStyle = '#0d260d';
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) ctx.fillRect(x * CELL + 7, y * CELL + 7, 2, 2);
      if (food) {
        ctx.fillStyle = '#ff5555';
        ctx.fillRect(food.x * CELL + 3, food.y * CELL + 4, CELL - 6, CELL - 7);
        ctx.fillStyle = '#55ff55';
        ctx.fillRect(food.x * CELL + 7, food.y * CELL + 1, 2, 3);
      }
      snake.forEach((s, i) => {
        ctx.fillStyle = i === 0 ? '#c8ffc8' : i % 2 ? '#22cc55' : '#33ff66';
        ctx.fillRect(s.x * CELL + 1, s.y * CELL + 1, CELL - 2, CELL - 2);
      });
      const hd = snake[0], [dx, dy] = DIRS[dir];
      ctx.fillStyle = '#000';
      const cx = hd.x * CELL + 8 + dx * 3, cy = hd.y * CELL + 8 + dy * 3;
      ctx.fillRect(cx - 1 - dy * 3, cy - 1 - dx * 3, 2, 2);
      ctx.fillRect(cx - 1 + dy * 3, cy - 1 + dx * 3, 2, 2);
      if (state !== 'running') {
        ctx.fillStyle = 'rgba(0,0,0,.65)';
        ctx.fillRect(0, SIZE / 2 - 42, SIZE, 80);
        ctx.textAlign = 'center';
        ctx.fillStyle = state === 'over' && !won ? '#ff5555' : '#ffffff';
        ctx.font = '34px VT323, monospace';
        ctx.fillText({ ready: 'SNAKE', paused: 'PAUSED', over: won ? 'YOU WIN!' : 'GAME OVER' }[state], SIZE / 2, SIZE / 2 - 8);
        ctx.fillStyle = '#c0c0c0';
        ctx.font = '17px VT323, monospace';
        ctx.fillText(state === 'over' ? `Score ${score} · Space or tap to retry` : 'Arrows or swipe to move · Space to start', SIZE / 2, SIZE / 2 + 20);
      }
    };

    const reset = () => {
      clearTimeout(timer);
      snake = [{ x: 8, y: 10 }, { x: 7, y: 10 }, { x: 6, y: 10 }];
      dir = 'right'; queue = []; score = 0; state = 'ready'; won = false;
      scoreEl.textContent = pad(0, 4);
      placeFood();
      draw();
    };
    const speed = () => Math.max(55, 150 - Math.floor(score / 10) * 4);

    const gameOver = didWin => {
      state = 'over'; won = didWin; clearTimeout(timer);
      if (score > best) { best = score; store.set('snakeBest', best); bestEl.textContent = pad(best, 4); }
      if (didWin) Sound.ding(); else Sound.error();
      draw();
    };

    const tick = () => {
      if (state !== 'running') return;
      if (WM.active !== win || win.minimized) { pause(); return; }
      if (queue.length) dir = queue.shift();
      const [dx, dy] = DIRS[dir];
      const head = { x: snake[0].x + dx, y: snake[0].y + dy };
      const eating = food && head.x === food.x && head.y === food.y;
      const solid = eating ? snake : snake.slice(0, -1); // the tail moves away unless we grow
      if (head.x < 0 || head.y < 0 || head.x >= N || head.y >= N || solid.some(s => s.x === head.x && s.y === head.y)) {
        gameOver(false);
        return;
      }
      snake.unshift(head);
      if (eating) {
        score += 10;
        scoreEl.textContent = pad(score, 4);
        Sound.tone(880, 0.06, 'square', 0.03);
        placeFood();
        if (!food) { gameOver(true); return; }
      } else {
        snake.pop();
      }
      draw();
      timer = setTimeout(tick, speed());
    };

    function start() {
      if (state === 'over') reset();
      if (state === 'running') return;
      state = 'running';
      draw();
      clearTimeout(timer);
      timer = setTimeout(tick, speed());
    }
    function pause() {
      if (state !== 'running') return;
      state = 'paused';
      clearTimeout(timer);
      draw();
    }
    const toggle = () => (state === 'running' ? pause() : start());
    const turn = d => {
      if (state === 'over') return;
      const last = queue.length ? queue[queue.length - 1] : dir;
      const [lx, ly] = DIRS[last], [dx, dy] = DIRS[d];
      const reverse = lx + dx === 0 && ly + dy === 0;
      if (d !== last && !reverse && queue.length < 3) queue.push(d);
      if (state !== 'running') start();
    };

    const unbind = gameKeys(() => win, e => {
      const k = e.key.toLowerCase();
      const map = { arrowup: 'up', w: 'up', arrowdown: 'down', s: 'down', arrowleft: 'left', a: 'left', arrowright: 'right', d: 'right' };
      if (map[k]) { e.preventDefault(); turn(map[k]); }
      else if (k === ' ' || k === 'p' || k === 'enter') { e.preventDefault(); toggle(); }
    });

    // Touch: swipe to steer, tap to start / pause
    let sx = 0, sy = 0;
    canvas.addEventListener('pointerdown', e => { sx = e.clientX; sy = e.clientY; });
    canvas.addEventListener('pointerup', e => {
      const dx = e.clientX - sx, dy = e.clientY - sy;
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 20) { toggle(); return; }
      turn(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up'));
    });
    body.addEventListener('click', e => {
      const b = e.target.closest('[data-dir], [data-act]');
      if (!b) return;
      if (b.dataset.dir) turn(b.dataset.dir);
      if (b.dataset.act === 'pause') toggle();
      if (b.dataset.act === 'new') { reset(); b.blur(); }
    });

    const howTo = () => msgBox({
      title: 'Snake', type: 'info',
      text: '<p>Steer with the <b>arrow keys</b> or <b>WASD</b> (on a phone: swipe or use the buttons).</p><p>Eat the red food to grow. Don\'t hit the walls or your own tail!</p><p><b>Space</b> pauses the game.</p>',
    });
    reset();
    win = WM.create({
      key: 'snake', title: 'Snake', icon: 'snake', width: 380, height: 480, minW: 260, minH: 320, body,
      onClose: () => { clearTimeout(timer); unbind(); },
      menu: [
        { label: 'Game', items: () => [
          { label: 'New Game', action: reset },
          { label: state === 'running' ? 'Pause' : 'Play', action: toggle },
          '-',
          { label: 'Exit', action: () => win.close() },
        ] },
        { label: 'Help', items: [{ label: 'How to Play', icon: 'help', action: howTo }] },
      ],
    });
    // Redraw once the canvas is on the page and the pixel font is ready
    requestAnimationFrame(draw);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (state !== 'running') draw(); });
    return win;
  }

  /* ---------- Pairs (memory card game) ---------- */
  function openPairs() {
    const ex = reuse('pairs');
    if (ex) return ex;
    const FACES = ['computer', 'mail', 'terminal', 'journey', 'skills', 'globe', 'rocket', 'cert'];
    const body = h(`<div class="game">
      <div class="game-bar">
        <div class="lcd" title="Moves"><span>MOVES</span><b data-v="moves">000</b></div>
        <button class="btn btn-sm" data-act="new">New game</button>
        <div class="lcd" title="Seconds"><span>TIME</span><b data-v="time">000</b></div>
      </div>
      <div class="game-stage pairs-stage field"><div class="pairs-grid"></div></div>
      <div class="game-status"></div>
    </div>`);
    const grid = $('.pairs-grid', body), movesEl = $('[data-v="moves"]', body), timeEl = $('[data-v="time"]', body), statusEl = $('.game-status', body);
    let first, lock, moves, matched, secs, clock = null, win;

    const best = () => store.get('pairsBest', null);
    const showBest = () => {
      const b = best();
      statusEl.textContent = b ? `Best: ${b.moves} moves in ${b.secs}s` : 'Find all 8 pairs in as few moves as you can.';
    };
    const stopClock = () => { clearInterval(clock); clock = null; };

    const newGame = () => {
      stopClock();
      first = null; lock = false; moves = 0; matched = 0; secs = 0;
      movesEl.textContent = '000';
      timeEl.textContent = '000';
      const deck = [...FACES, ...FACES];
      for (let i = deck.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [deck[i], deck[j]] = [deck[j], deck[i]]; }
      grid.innerHTML = deck.map(f => `<button class="card" data-f="${f}" aria-label="Hidden card">
        <span class="card-inner"><span class="card-back"></span><span class="card-front">${icon(f, 32)}</span></span>
      </button>`).join('');
      showBest();
    };

    const finished = () => {
      stopClock();
      const b = best();
      const isBest = !b || moves < b.moves || (moves === b.moves && secs < b.secs);
      if (isBest) store.set('pairsBest', { moves, secs });
      showBest();
      setTimeout(() => {
        msgBox({
          title: 'Pairs', type: 'info', buttons: ['Play again', 'Close'],
          text: `<p>You found all the pairs in <b>${moves}</b> moves and <b>${secs}</b> seconds!</p>${isBest ? '<p><b>New best score!</b></p>' : ''}`,
        }).then(r => { if (r === 0 && !win.closing) newGame(); });
      }, 450);
    };

    grid.addEventListener('click', e => {
      const card = e.target.closest('.card');
      if (!card || lock || card.classList.contains('flipped')) return;
      if (!clock) clock = setInterval(() => { secs++; timeEl.textContent = pad(Math.min(secs, 999), 3); }, 1000);
      card.classList.add('flipped');
      card.setAttribute('aria-label', card.dataset.f);
      Sound.tone(660, 0.05, 'square', 0.02);
      if (!first) { first = card; return; }
      moves++;
      movesEl.textContent = pad(Math.min(moves, 999), 3);
      const a = first;
      first = null;
      if (a.dataset.f === card.dataset.f) {
        a.classList.add('matched');
        card.classList.add('matched');
        matched += 2;
        Sound.tone(990, 0.15, 'sine', 0.05);
        if (matched === FACES.length * 2) finished();
      } else {
        lock = true;
        setTimeout(() => {
          [a, card].forEach(c => { c.classList.remove('flipped'); c.setAttribute('aria-label', 'Hidden card'); });
          lock = false;
        }, 750);
      }
    });
    $('[data-act="new"]', body).addEventListener('click', newGame);

    newGame();
    win = WM.create({
      key: 'pairs', title: 'Pairs', icon: 'cards', width: 380, height: 490, minW: 260, minH: 340, body,
      onClose: stopClock,
      menu: [
        { label: 'Game', items: [{ label: 'New Game', action: newGame }, '-', { label: 'Exit', action: () => win.close() }] },
        { label: 'Help', items: [{ label: 'How to Play', icon: 'help', action: () => msgBox({
          title: 'Pairs', type: 'info',
          text: '<p>Click two cards to turn them over. If they match, they stay face up.</p><p>Find all 8 pairs in as few moves (and seconds) as you can.</p>',
        }) }] },
      ],
    });
    return win;
  }

  /* ---------- Settings (Display Properties) ---------- */
  function openDisplay() {
    const ex = reuse('display');
    if (ex) return ex;
    const draft = { ...settings };
    const cb = (k, label) => `<label class="check"><input type="checkbox" data-k="${k}"${draft[k] ? ' checked' : ''}> ${label}</label>`;
    const radio = (k, v, label) => `<label class="radio"><input type="radio" name="${k}" data-r="${k}" value="${v}"${draft[k] === v ? ' checked' : ''}> ${label}</label>`;
    // Checkboxes (data-k) and radios (data-r) write straight into the draft
    const bindInputs = el => el.addEventListener('change', e => {
      const t = e.target;
      if (t.dataset.k) draft[t.dataset.k] = t.checked;
      if (t.dataset.r) draft[t.dataset.r] = t.value;
    });
    // Keep the chosen option visible in a scrolling list
    const scrollToSelected = el => requestAnimationFrame(() => {
      const o = $('.list-opt.selected', el), lb = o && o.parentElement;
      if (!o) return;
      if (o.offsetTop < lb.scrollTop) lb.scrollTop = o.offsetTop - 2;
      else if (o.offsetTop + o.offsetHeight > lb.scrollTop + lb.clientHeight) lb.scrollTop = o.offsetTop + o.offsetHeight - lb.clientHeight + 2;
    });
    const listbox = (items, current) =>
      `<div class="listbox tall field" role="listbox">${items.map(o => `<button class="list-opt${o.id === current ? ' selected' : ''}" role="option" data-id="${o.id}">${esc(o.label)}</button>`).join('')}</div>`;

    const appearance = () => {
      const preview = id => `<div class="theme-preview wp-${draft.wallpaper}" data-theme="${id}" style="--wp-color:${draft.wpColor}">
        <div class="tp-window tp-back"><div class="tp-title inactive"><span>Inactive window</span></div></div>
        <div class="tp-window">
          <div class="tp-title"><span>Active window</span><span class="tp-x">×</span></div>
          <div class="tp-body"><div class="tp-field">Some text <span class="tp-sel">selected</span></div><span class="btn btn-sm">OK</span></div>
        </div>
      </div>`;
      const el = h(`<div>
        <div class="tp-host"></div>
        <div class="surprise-row"><label>Theme:</label><button class="btn btn-sm" data-act="surprise">Surprise me!</button></div>
        ${listbox(THEMES, draft.theme)}
        <p class="theme-desc muted"></p>
      </div>`);
      const show = () => {
        $('.tp-host', el).innerHTML = preview(draft.theme);
        $('.theme-desc', el).textContent = THEMES.find(t => t.id === draft.theme).desc;
        $$('.list-opt', el).forEach(x => x.classList.toggle('selected', x.dataset.id === draft.theme));
        scrollToSelected(el);
      };
      show();
      el.addEventListener('click', e => {
        const o = e.target.closest('.list-opt');
        if (o) { draft.theme = o.dataset.id; show(); }
        if (e.target.closest('[data-act="surprise"]')) {
          const pick = (arr, not) => { const c = arr.filter(x => x.id !== not); return c[Math.floor(Math.random() * c.length)].id; };
          draft.theme = pick(THEMES, draft.theme);
          draft.wallpaper = pick(WALLPAPERS.filter(w => w.id !== 'solid'), draft.wallpaper);
          show();
          apply();
        }
      });
      return el;
    };

    const background = () => {
      const el = h(`<div>
        <div class="mini-monitor"><div class="mini-screen"></div></div>
        <label>Wallpaper:</label>
        ${listbox(WALLPAPERS, draft.wallpaper)}
        <div class="wp-color-row"><label for="wp-color">Color:</label><input id="wp-color" type="color" value="${esc(draft.wpColor)}"><span class="muted">Pick any color</span></div>
      </div>`);
      const paint = () => {
        const s = $('.mini-screen', el);
        s.className = `mini-screen wp-${draft.wallpaper}`;
        s.style.setProperty('--wp-color', draft.wpColor);
        $('.wp-color-row', el).hidden = draft.wallpaper !== 'solid';
      };
      paint();
      scrollToSelected(el);
      el.addEventListener('click', e => {
        const o = e.target.closest('.list-opt');
        if (!o) return;
        draft.wallpaper = o.dataset.id;
        $$('.list-opt', el).forEach(x => x.classList.toggle('selected', x === o));
        paint();
      });
      $('#wp-color', el).addEventListener('input', e => { draft.wpColor = e.target.value; paint(); });
      return el;
    };

    const desktop = () => {
      const el = h(`<div>
        <fieldset class="group" style="margin-top:0"><legend>Icon size</legend>
          <div class="size-pick">${Object.entries(ICON_SIZES).map(([id, s]) => `<label class="size-opt">
            <span class="size-demo" style="--di:${s.ico}px">${ICONS.computer}</span>
            <span><input type="radio" name="iconSize" data-r="iconSize" value="${id}"${draft.iconSize === id ? ' checked' : ''}> ${s.label}</span>
          </label>`).join('')}</div>
        </fieldset>
        <fieldset class="group"><legend>Icons</legend>
          ${cb('snap', 'Align icons to grid when moved')}
          ${cb('singleClick', 'Open items with a single click')}
          <div style="margin-top:6px">Sort by:</div>
          <div style="display:flex;gap:16px">${radio('iconSort', 'default', 'Default order')}${radio('iconSort', 'name', 'Name')}</div>
          <div class="btn-line"><button class="btn" data-act="arrange">Arrange icons now</button></div>
        </fieldset>
        <fieldset class="group"><legend>Desktop</legend>${cb('hero', 'Show my name on the desktop')}</fieldset>
      </div>`);
      bindInputs(el);
      $('[data-act="arrange"]', el).addEventListener('click', () => layoutIcons(true));
      return el;
    };

    const effects = () => {
      const el = h(`<div>
        <fieldset class="group" style="margin-top:0"><legend>Visual effects</legend>${cb('crt', 'CRT monitor scanlines')}${cb('anim', 'Animate windows and menus')}</fieldset>
        <fieldset class="group"><legend>Taskbar clock</legend>${cb('clock24', 'Use 24-hour time')}${cb('clockSec', 'Show seconds')}</fieldset>
        <fieldset class="group"><legend>Sound &amp; startup</legend>${cb('sound', 'Play system sounds')}${cb('welcome', 'Show the Welcome screen')}</fieldset>
        <div class="btn-line"><button class="btn" data-act="defaults">Restore all defaults</button></div>
      </div>`);
      bindInputs(el);
      $('[data-act="defaults"]', el).addEventListener('click', async () => {
        const r = await msgBox({ type: 'question', title: 'Settings', buttons: ['Yes', 'No'], text: '<p>Restore every setting to its default value?</p><p class="muted">Theme, wallpaper, icons, clock and effects will be reset.</p>' });
        if (r !== 0) return;
        Object.assign(settings, DEFAULTS);
        saveSettings();
        applySettings();
        layoutIcons(true);
        win.close();
      });
      return el;
    };

    const body = h(`<div class="pad-app">
      <div class="tabs-host" style="display:flex;flex:1;min-height:0"></div>
      <div class="btn-row foot"><button class="btn default" data-act="ok">OK</button><button class="btn" data-act="cancel">Cancel</button><button class="btn" data-act="apply">Apply</button></div>
    </div>`);
    $('.tabs-host', body).appendChild(tabs([
      { label: 'Appearance', content: appearance },
      { label: 'Background', content: background },
      { label: 'Desktop', content: desktop },
      { label: 'Effects', content: effects },
    ]));
    function apply() { Object.assign(settings, draft); saveSettings(); applySettings(); }
    let win;
    $('.foot', body).addEventListener('click', e => {
      const b = e.target.closest('.btn');
      if (!b) return;
      if (b.dataset.act === 'apply') apply();
      if (b.dataset.act === 'ok') { apply(); win.close(); }
      if (b.dataset.act === 'cancel') win.close();
    });
    win = WM.create({ key: 'display', title: 'Settings', icon: 'settings', width: 420, height: 520, body });
    return win;
  }

  /* ---------- Run dialog ---------- */
  const RUN_SUGGEST = ['resume', 'projects', 'experience', 'skills', 'journey', 'about', 'mail', 'cmd', 'notepad', 'display', 'explorer', 'help'];

  function openRun() {
    const ex = reuse('run');
    if (ex) return ex;
    const body = h(`<div class="run">
      <div class="run-top">${icon('run', 32)}<p>Type the name of a program, folder, document, or Internet resource, and ${esc(OS_NAME)}OS will open it for you.</p></div>
      <div class="run-field"><label for="run-input">Open:</label><input id="run-input" class="field" list="run-suggest" spellcheck="false" autocomplete="off" value="${esc(store.get('lastRun', 'resume'))}">
        <datalist id="run-suggest">${RUN_SUGGEST.map(s => `<option value="${s}"></option>`).join('')}</datalist></div>
      <div class="btn-row"><button class="btn default" data-act="ok">OK</button><button class="btn" data-act="cancel">Cancel</button></div>
    </div>`);
    const input = $('input', body);
    let win;
    const go = () => {
      const v = input.value.trim();
      if (!v) return;
      const fn = resolveTarget(v);
      if (!fn) {
        msgBox({ type: 'error', title: v, text: `<p>Cannot find '${esc(v)}'. Make sure you typed the name correctly, and then try again.</p><p class="muted">Try: ${RUN_SUGGEST.slice(0, 6).join(', ')}</p>` });
        return;
      }
      store.set('lastRun', v);
      win.close();
      fn();
    };
    input.addEventListener('keydown', e => { if (e.key === 'Enter') go(); });
    $('[data-act="ok"]', body).addEventListener('click', go);
    $('[data-act="cancel"]', body).addEventListener('click', () => win.close());
    win = WM.create({ key: 'run', title: 'Run', icon: 'run', width: 400, autoHeight: true, resizable: false, dialog: true, center: true, body });
    setTimeout(() => { input.focus(); input.select(); }, 80);
    return win;
  }

  /* ---------- Welcome ---------- */
  function openWelcome() {
    const ex = reuse('welcome');
    if (ex) return ex;
    const tips = D.tips.length ? D.tips : ['Double-click any icon on the desktop to open it.'];
    let t = Math.floor(Math.random() * tips.length);
    const hint = tapOpens() || window.matchMedia('(pointer: coarse)').matches ? 'Tap' : 'Double-click';
    const body = h(`<div class="welcome">
      <div class="welcome-title">Welcome to ${brand()}</div>
      <p class="welcome-intro">Hi, I'm <b>${esc(OWNER.fullName || OWNER.name)}</b> — ${esc(OWNER.role)}. ${esc(OWNER.tagline || '')}<br>
        This portfolio is a tiny operating system. ${hint} the icons to look around!</p>
      <div class="welcome-main">
        <div class="welcome-tip field"><div class="tip-head">${icon('help', 24)}<b>Did you know...</b></div><p class="tip-text"></p></div>
        <div class="welcome-actions">
          <button class="btn" data-act="resume">${icon('doc', 16)} Open my resume</button>
          <button class="btn" data-act="journey">${icon('journey', 16)} Take the journey</button>
          <button class="btn" data-act="projects">${icon('folder', 16)} Browse projects</button>
          <button class="btn" data-act="mail">${icon('mail', 16)} Contact me</button>
          <div class="sep-h"></div>
          <button class="btn" data-act="tip">Next tip</button>
          <button class="btn default" data-act="close">Close</button>
        </div>
      </div>
      <label class="check"><input type="checkbox"${settings.welcome ? ' checked' : ''}> Show this Welcome Screen next time</label>
    </div>`);
    const tipEl = $('.tip-text', body);
    const nextTip = () => {
      tipEl.innerHTML = tips[t++ % tips.length];
      tipEl.style.animation = 'none';
      void tipEl.offsetWidth;
      tipEl.style.animation = '';
    };
    nextTip();
    let win;
    $('input[type="checkbox"]', body).addEventListener('change', e => { settings.welcome = e.target.checked; saveSettings(); });
    $('.welcome-actions', body).addEventListener('click', e => {
      const b = e.target.closest('.btn');
      if (!b) return;
      const act = b.dataset.act;
      if (act === 'tip') { nextTip(); return; }
      win.close();
      if (act === 'resume') openApp('resume');
      if (act === 'journey') openApp('journey');
      if (act === 'projects') openExplorer(FS.projects);
      if (act === 'mail') openApp('mail');
    });
    win = WM.create({ key: 'welcome', title: 'Welcome', icon: 'help', width: 540, autoHeight: true, resizable: false, dialog: true, center: true, body });
    setTimeout(() => $('[data-act="close"]', body).focus(), 80);
    return win;
  }

  /* ---------- Shut down ---------- */
  function openShutdown() {
    const ex = reuse('shutdown');
    if (ex) return ex;
    const body = h(`<div class="msgbox">
      <div class="msgbox-main">${icon('shutdown', 32)}
        <div class="msgbox-text">
          <p>What do you want the computer to do?</p>
          <label class="radio"><input type="radio" name="sd-choice" value="shutdown" checked> Shut down the computer</label>
          <label class="radio"><input type="radio" name="sd-choice" value="restart"> Restart the computer</label>
          <label class="radio"><input type="radio" name="sd-choice" value="hire"> Hire ${esc(OWNER.name)} <span class="muted">(recommended)</span></label>
        </div>
      </div>
      <div class="btn-row"><button class="btn default" data-act="ok">OK</button><button class="btn" data-act="cancel">Cancel</button></div>
    </div>`);
    let win;
    $('[data-act="cancel"]', body).addEventListener('click', () => win.close());
    $('[data-act="ok"]', body).addEventListener('click', () => {
      const v = $('input[name="sd-choice"]:checked', body).value;
      win.close();
      if (v === 'hire') openApp('mail');
      else powerOff(v === 'restart');
    });
    win = WM.create({ key: 'shutdown', title: `Shut Down ${OS_NAME}OS`, icon: 'shutdown', width: 380, autoHeight: true, resizable: false, dialog: true, center: true, body });
    return win;
  }

  function powerOff(restart) {
    closeMenus();
    const sd = $('#shutdown');
    const reboot = () => { sessionStorage.removeItem('pf.booted'); window.location.reload(); };
    $('#screen').classList.add('shutting');
    Sound.shutdown();
    setTimeout(() => {
      sd.hidden = false;
      sd.innerHTML = `<p>${restart ? `${esc(OS_FULL)} is restarting...` : 'Please wait while your computer shuts down...'}</p>`;
      setTimeout(() => {
        if (restart) { reboot(); return; }
        sd.classList.add('safe');
        sd.innerHTML = '<p>It\'s now safe to turn off<br>your computer.</p><small>Click anywhere to turn it back on</small>';
        sd.addEventListener('click', reboot, { once: true });
      }, 1600);
    }, 1100);
  }

  /* ---------------------------------------------------------------------
     Desktop
     --------------------------------------------------------------------- */
  let ICON_W = ICON_SIZES[settings.iconSize].w, ICON_H = ICON_SIZES[settings.iconSize].h;
  let appliedSort = settings.iconSort;
  let iconPos = store.get('iconPos', {});
  let desktopItems = [];

  // Icon size / sort order changed in Settings: rescale saved positions, re-sort
  function applyIconLayout() {
    $('#icons').dataset.size = settings.iconSize;
    const s = ICON_SIZES[settings.iconSize];
    if (s.w !== ICON_W || s.h !== ICON_H) {
      const rx = s.w / ICON_W, ry = s.h / ICON_H;
      Object.keys(iconPos).forEach(k => {
        iconPos[k] = { x: Math.round(6 + (iconPos[k].x - 6) * rx), y: Math.round(6 + (iconPos[k].y - 6) * ry) };
      });
      store.set('iconPos', iconPos);
      ICON_W = s.w; ICON_H = s.h;
    }
    if (settings.iconSort !== appliedSort) {
      appliedSort = settings.iconSort;
      iconPos = {};
      store.set('iconPos', iconPos);
    }
    if (desktopItems.length) layoutIcons();
  }

  const sortedIcons = () => (settings.iconSort === 'name'
    ? [...desktopItems].sort((a, b) => a.label.localeCompare(b.label))
    : desktopItems);

  // Nearest free grid cell to (x, y), ignoring the icon being moved
  function snapToGrid(x, y, self) {
    const { w: dw, h: dh } = deskSize();
    const cols = Math.max(1, Math.floor((dw - 6) / ICON_W)), rows = Math.max(1, Math.floor((dh - 8) / ICON_H));
    const cell = (px, py) => [Math.round((px - 6) / ICON_W), Math.round((py - 6) / ICON_H)];
    const taken = new Set(desktopItems.filter(o => o !== self).map(o => cell(o.el.offsetLeft, o.el.offsetTop).join(',')));
    const [c0, r0] = cell(x, y);
    let best = [clamp(c0, 0, cols - 1), clamp(r0, 0, rows - 1)], bestD = Infinity;
    for (let c = 0; c < cols; c++) {
      for (let r = 0; r < rows; r++) {
        if (taken.has(`${c},${r}`)) continue;
        const d = (c - c0) ** 2 + (r - r0) ** 2;
        if (d < bestD) { bestD = d; best = [c, r]; }
      }
    }
    return { x: 6 + best[0] * ICON_W, y: 6 + best[1] * ICON_H };
  }

  function sortIcons(mode) {
    settings.iconSort = mode;
    appliedSort = mode;
    saveSettings();
    layoutIcons(true);
  }

  function layoutIcons(reset) {
    if (reset) { iconPos = {}; store.set('iconPos', iconPos); }
    const { w: dw, h: dh } = deskSize();
    const rows = Math.max(1, Math.floor((dh - 8) / ICON_H));
    sortedIcons().forEach((it, i) => {
      const def = { x: 6 + Math.floor(i / rows) * ICON_W, y: 6 + (i % rows) * ICON_H };
      const p = iconPos[it.id] || def;
      it.el.style.left = `${clamp(p.x, 0, Math.max(0, dw - ICON_W))}px`;
      it.el.style.top = `${clamp(p.y, 0, Math.max(0, dh - ICON_H))}px`;
    });
  }

  function selectIcons(items) {
    desktopItems.forEach(it => it.el.classList.toggle('selected', items.includes(it)));
  }

  function launch(it) {
    launching(it.el);
    it.open();
  }

  function renderDesktop() {
    desktopItems = [
      { id: 'computer', label: 'My Computer', icon: 'computer', open: () => openExplorer(FS.root) },
      { id: 'docs', label: 'My Documents', icon: 'docs', open: () => openExplorer(FS.docs) },
      { id: 'resume', label: 'Resume.doc', icon: 'doc', open: () => openApp('resume') },
      { id: 'projects', label: 'Projects', icon: 'folder', open: () => openExplorer(FS.projects) },
      { id: 'experience', label: 'Experience', icon: 'briefcase', open: () => openExplorer(FS.experience) },
      { id: 'journey', label: 'My Journey', icon: 'journey', open: () => openApp('journey') },
      { id: 'skills', label: 'Skills', icon: 'skills', open: () => openApp('skills') },
      { id: 'about', label: 'About Me', icon: 'user', open: () => openApp('about') },
      { id: 'mail', label: 'Contact Me', icon: 'mail', open: () => openApp('mail') },
      { id: 'cmd', label: 'Command Prompt', icon: 'terminal', open: () => openApp('cmd') },
      { id: 'games', label: 'Games', icon: 'games', open: () => openExplorer(FS.games) },
      { id: 'settings', label: 'Settings', icon: 'settings', open: () => openApp('display') },
      { id: 'recycle', label: 'Recycle Bin', icon: FS.recycle.icon, open: () => openExplorer(FS.recycle) },
    ];
    const layer = $('#icons');
    desktopItems.forEach((it, i) => {
      const el = h(`<button class="desk-icon" style="--d:${120 + i * 45}ms">${icon(it.icon, 32)}<span class="desk-label">${fname(it.label)}</span></button>`);
      it.el = el;
      let dragged = false;

      el.addEventListener('pointerdown', e => {
        if (e.button !== 0) return;
        e.stopPropagation();
        closeMenus();
        WM.blur();
        if (e.ctrlKey || e.metaKey) el.classList.toggle('selected');
        else if (!el.classList.contains('selected')) selectIcons([it]);
        dragged = false;
        if (e.pointerType !== 'mouse') return; // touch: taps only, no dragging
        const sx = e.clientX, sy = e.clientY, ox = el.offsetLeft, oy = el.offsetTop;
        el.setPointerCapture(e.pointerId);
        const move = ev => {
          const dx = ev.clientX - sx, dy = ev.clientY - sy;
          if (!dragged && Math.hypot(dx, dy) < 5) return;
          dragged = true;
          el.classList.add('dragging');
          const { w: dw, h: dh } = deskSize();
          el.style.left = `${clamp(ox + dx, 0, dw - ICON_W)}px`;
          el.style.top = `${clamp(oy + dy, 0, dh - ICON_H)}px`;
        };
        const up = () => {
          el.removeEventListener('pointermove', move);
          el.removeEventListener('pointerup', up);
          el.removeEventListener('pointercancel', up);
          if (!dragged) return;
          el.classList.remove('dragging');
          let p = { x: el.offsetLeft, y: el.offsetTop };
          if (settings.snap) {
            p = snapToGrid(p.x, p.y, it);
            el.style.left = `${p.x}px`;
            el.style.top = `${p.y}px`;
          }
          iconPos[it.id] = p;
          store.set('iconPos', iconPos);
        };
        el.addEventListener('pointermove', move);
        el.addEventListener('pointerup', up);
        el.addEventListener('pointercancel', up);
      });
      el.addEventListener('click', e => {
        if (dragged) { dragged = false; return; }
        if (e.detail === 0 || tapOpens()) launch(it);
      });
      el.addEventListener('dblclick', () => { if (!dragged) launch(it); });
      el.addEventListener('contextmenu', e => {
        e.preventDefault();
        e.stopPropagation();
        selectIcons([it]);
        showMenu(e.clientX, e.clientY, [{ label: 'Open', bold: true, action: () => launch(it) }]);
      });
      layer.appendChild(el);
    });
    layoutIcons();

    const coarse = window.matchMedia('(pointer: coarse)').matches;
    $('#desk-hero').innerHTML = `
      <div class="hero-hello">Hello, I'm</div>
      <div class="hero-name">${esc(OWNER.name)}</div>
      <div class="hero-role">${esc(OWNER.role)}</div>
      <div class="hero-hint"><span class="hero-verb">${coarse ? 'Tap' : settings.singleClick ? 'Click' : 'Double-click'}</span> an icon to start exploring<span class="blink">_</span></div>`;
  }

  function wireDesktop() {
    const desktop = $('#desktop'), layer = $('#icons'), marquee = $('#marquee');

    // Rubber-band selection on empty desktop space
    layer.addEventListener('pointerdown', e => {
      if (e.target !== layer) return;
      closeMenus();
      WM.blur();
      selectIcons([]);
      if (e.button !== 0 || e.pointerType !== 'mouse') return;
      const sx = e.clientX, sy = e.clientY;
      layer.setPointerCapture(e.pointerId);
      const move = ev => {
        const x = Math.min(sx, ev.clientX), y = Math.min(sy, ev.clientY);
        const w = Math.abs(ev.clientX - sx), hgt = Math.abs(ev.clientY - sy);
        if (w + hgt < 4) return;
        marquee.hidden = false;
        Object.assign(marquee.style, { left: `${x}px`, top: `${y}px`, width: `${w}px`, height: `${hgt}px` });
        selectIcons(desktopItems.filter(it => {
          const r = it.el.getBoundingClientRect();
          return r.right > x && r.left < x + w && r.bottom > y && r.top < y + hgt;
        }));
      };
      const up = () => {
        marquee.hidden = true;
        layer.removeEventListener('pointermove', move);
        layer.removeEventListener('pointerup', up);
        layer.removeEventListener('pointercancel', up);
      };
      layer.addEventListener('pointermove', move);
      layer.addEventListener('pointerup', up);
      layer.addEventListener('pointercancel', up);
    });

    desktop.addEventListener('contextmenu', e => {
      if (e.target.closest('.window')) return;
      e.preventDefault();
      showMenu(e.clientX, e.clientY, [
        { label: 'View', sub: [
          ...Object.entries(ICON_SIZES).map(([id, s]) => ({ label: `${s.label} icons`, checked: settings.iconSize === id, action: () => setSetting('iconSize', id) })),
          '-',
          { label: 'Align icons to grid', checked: settings.snap, action: () => { setSetting('snap', !settings.snap); if (settings.snap) layoutIcons(true); } },
          { label: 'Open with single click', checked: settings.singleClick, action: () => setSetting('singleClick', !settings.singleClick) },
          { label: 'Show desktop text', checked: settings.hero, action: () => setSetting('hero', !settings.hero) },
        ] },
        { label: 'Sort by', sub: [
          { label: 'Name', checked: settings.iconSort === 'name', action: () => sortIcons('name') },
          { label: 'Default order', checked: settings.iconSort === 'default', action: () => sortIcons('default') },
        ] },
        { label: 'Arrange Icons', action: () => layoutIcons(true) },
        { label: 'Refresh', action: () => desktopItems.forEach(it => { it.el.style.animation = 'none'; void it.el.offsetWidth; it.el.style.animation = ''; }) },
        '-',
        { label: 'Theme', sub: THEMES.map(t => ({ label: t.label, checked: settings.theme === t.id, action: () => setSetting('theme', t.id) })) },
        { label: 'Wallpaper', sub: WALLPAPERS.map(w => ({ label: w.label, checked: settings.wallpaper === w.id, action: () => setSetting('wallpaper', w.id) })) },
        '-',
        { label: 'New', sub: [
          { label: 'Text Document', icon: 'txt', action: () => openNotepad() },
          { label: 'Folder', icon: 'folder', action: () => msgBox({ type: 'warning', title: 'Error', text: '<p>Unable to create folder: the disk is write-protected.</p><p class="muted">(This portfolio is read-only ;)</p>' }) },
        ] },
        '-',
        { label: 'Properties', action: () => openApp('display') },
      ]);
    });
  }

  /* ---------------------------------------------------------------------
     Taskbar, start menu, clock, keyboard
     --------------------------------------------------------------------- */
  function buildStartMenu() {
    const sm = $('#start-menu');
    sm.innerHTML = `<div class="start-side"><span>${brand()}</span></div>`;
    sm.appendChild(buildMenu([
      { label: 'Programs', icon: 'programs', big: true, sub: [
        { label: 'Command Prompt', icon: 'terminal', action: () => openApp('cmd') },
        { label: 'File Explorer', icon: 'computer', action: () => openExplorer(FS.root) },
        { label: 'Journey Setup Wizard', icon: 'journey', action: () => openApp('journey') },
        { label: 'Mail', icon: 'mail', action: () => openApp('mail') },
        { label: 'Notepad', icon: 'txt', action: () => openApp('notepad') },
        '-',
        { label: 'Games', icon: 'games', sub: [
          { label: 'Snake', icon: 'snake', action: () => openApp('snake') },
          { label: 'Pairs', icon: 'cards', action: () => openApp('pairs') },
        ] },
      ] },
      { label: 'Documents', icon: 'docs', big: true, sub: FS.docs.children.map(nodeItem) },
      { label: 'Settings', icon: 'settings', big: true, sub: [
        { label: 'Control Panel', icon: 'settings', action: () => openExplorer(FS.control) },
        { label: 'Settings...', icon: 'display', action: () => openApp('display') },
        { label: 'Themes', icon: 'display', sub: THEMES.map(t => ({
          label: t.label, checked: settings.theme === t.id,
          action: () => setSetting('theme', t.id),
        })) },
        { label: 'Wallpaper', icon: 'image', sub: WALLPAPERS.map(w => ({
          label: w.label, checked: settings.wallpaper === w.id, action: () => setSetting('wallpaper', w.id),
        })) },
        { label: 'Icon Size', icon: 'computer', sub: Object.entries(ICON_SIZES).map(([id, sz]) => ({
          label: sz.label, checked: settings.iconSize === id, action: () => setSetting('iconSize', id),
        })) },
        { label: 'System Properties', icon: 'computer', action: () => openApp('about') },
      ] },
      { label: 'Help', icon: 'help', big: true, action: () => openApp('help') },
      { label: 'Run...', icon: 'run', big: true, action: () => openApp('run') },
      '-',
      { label: 'Shut Down...', icon: 'shutdown', big: true, action: () => openApp('shutdown') },
    ], 'start-list'));
  }

  function tickClock() {
    const d = new Date();
    const c = $('#clock');
    c.textContent = d.toLocaleTimeString([], {
      hour: settings.clock24 ? '2-digit' : 'numeric', minute: '2-digit',
      ...(settings.clockSec ? { second: '2-digit' } : {}), hour12: !settings.clock24,
    });
    c.title = d.toLocaleDateString([], { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  }

  function wireShell() {
    const startBtn = $('#start-btn'), sm = $('#start-menu');
    startBtn.innerHTML = `${icon('computer', 16)}<span>Start</span>`;
    startBtn.addEventListener('click', e => {
      e.stopPropagation();
      const opening = sm.hidden;
      closeMenus();
      if (!opening) return;
      sm.hidden = false;
      startBtn.classList.add('active');
      startBtn.setAttribute('aria-expanded', 'true');
    });

    // Email links (e.g. in the resume) open the built-in Mail window, not Outlook
    document.addEventListener('click', e => {
      const a = e.target.closest('a[href^="mailto:"]');
      if (!a) return;
      e.preventDefault();
      launching(a);
      openApp('mail');
    });

    // Click anywhere else closes open menus
    document.addEventListener('pointerdown', e => {
      if (e.target.closest('#start-menu, #start-btn, #ctx-menu, .mb-item')) return;
      closeMenus();
    }, true);

    $('#vol-btn').addEventListener('click', () => {
      settings.sound = !settings.sound;
      saveSettings();
      applySettings();
      if (settings.sound) { Sound.unlock(); setTimeout(() => Sound.ding(), 50); }
    });

    document.addEventListener('keydown', e => {
      if (e.key !== 'Escape') return;
      if (!$('#start-menu').hidden || !$('#ctx-menu').hidden) { closeMenus(); return; }
      if (WM.active && WM.active.dialog) WM.active.close();
    });

    window.addEventListener('resize', () => {
      const { w: dw, h: dh } = deskSize();
      WM.wins.forEach(w => {
        const el = w.el;
        if (el.offsetLeft > dw - 60) el.style.left = `${Math.max(0, dw - el.offsetWidth)}px`;
        if (el.offsetTop > dh - 24) el.style.top = `${Math.max(0, dh - el.offsetHeight)}px`;
      });
      layoutIcons();
    });

    tickClock();
    setInterval(tickClock, 1000);
  }

  /* ---------------------------------------------------------------------
     Boot sequence
     --------------------------------------------------------------------- */
  let skipping = false;
  const waiters = new Set();
  const wait = ms => (skipping ? Promise.resolve() : new Promise(resolve => {
    const done = () => { clearTimeout(t); waiters.delete(done); resolve(); };
    const t = setTimeout(done, ms);
    waiters.add(done);
  }));
  const skip = () => { skipping = true; [...waiters].forEach(f => f()); };

  async function runBios(bios) {
    const line = (html = '') => bios.insertAdjacentHTML('beforeend', `${html}\n`);
    bios.innerHTML = `<div class="bios-logo">${ICONS.computer}</div>`;
    line(`<span class="hl">${esc(OS_NAME.toUpperCase())} Modular BIOS v4.51PG</span>, Ready to Ship`);
    line(`Copyright (C) 1998-${YEAR}, ${esc(OWNER.name)} Software, Inc.`);
    line();
    await wait(250);
    line(`${esc(OWNER.role.toUpperCase())} BIOS Revision 2.0`);
    line();
    await wait(200);
    line('Main Processor : Curious Brain @ 3.0 GHz (coffee cooled)');
    bios.insertAdjacentHTML('beforeend', 'Memory Testing : <span id="memtest">0K</span>\n');
    const mem = $('#memtest');
    for (let k = 0; k <= 65536; k += 4096) { mem.textContent = `${k}K`; await wait(35); }
    mem.innerHTML = '65536K <span class="ok">OK</span>';
    line();
    await wait(250);
    const drives = [
      ['Primary Master  ', `${OS_NAME.toUpperCase()}-PORTFOLIO HDD`],
      ['Primary Slave   ', 'RESUME.DOC'],
      ['Secondary Master', 'PROJECTS CD-ROM'],
      ['Secondary Slave ', 'None'],
    ];
    for (const [a, b] of drives) {
      bios.insertAdjacentHTML('beforeend', `Detecting IDE ${a} ... `);
      await wait(240);
      line(esc(b));
    }
    line();
    await wait(300);
    line(`Starting ${esc(OS_FULL)}...`);
    await wait(700);
  }

  async function boot() {
    const bootEl = $('#boot');
    const quick = sessionStorage.getItem('pf.booted') === '1';
    const onKey = e => { if (e.key !== 'Tab') skip(); };
    bootEl.addEventListener('pointerdown', skip);
    window.addEventListener('keydown', onKey);

    $('#splash-ico').innerHTML = ICONS.computer;
    $('#splash-name').innerHTML = `${esc(OS_NAME)}<span class="os">OS</span><sup>${esc(OS_VER)}</sup>`;
    $('#splash-sub').textContent = (D.os && D.os.edition) || 'Portfolio Edition';

    if (!quick) await runBios($('#bios'));
    $('#bios-wrap').hidden = true;
    $('#splash').hidden = false;
    await wait(quick ? 1000 : 2400);

    window.removeEventListener('keydown', onKey);
    sessionStorage.setItem('pf.booted', '1');
    $('#screen').hidden = false;
    layoutIcons();
    bootEl.classList.add('fade-out');
    setTimeout(() => bootEl.remove(), 600);
    Sound.startup();
    if (settings.welcome) setTimeout(() => openApp('welcome'), 700);
  }

  /* ---------------------------------------------------------------------
     Start
     --------------------------------------------------------------------- */
  document.title = `${OWNER.fullName || OWNER.name} — ${OWNER.role}`;
  FS = buildFS();
  WM.layer = $('#windows');
  WM.bar = $('#tasks');
  applySettings();
  renderDesktop();
  wireDesktop();
  buildStartMenu();
  wireShell();
  boot();
})();
