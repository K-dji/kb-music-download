/* Meting Player H5 runtime: wx API polyfill + Page/Component/App + WXML renderer */
(function () {
  'use strict';

  const TPL = {};
  const PAGE_DEFS = {};
  const COMP_DEFS = {};
  const COMPONENT_NAMES = {
    'app-bar': 'components/app-bar/index',
    'app-drawer': 'components/app-drawer/index',
    'empty-state': 'components/empty-state/index',
    'mini-player': 'components/mini-player/index',
    'song-item': 'components/song-item/index',
    'custom-tab-bar': 'custom-tab-bar/index',
  };
  window.__MP_TPL__ = TPL;
  window.__MP_PAGE__ = (k, def) => { PAGE_DEFS[k] = def; };
  window.__MP_COMP__ = (k, def) => { COMP_DEFS[k] = def; };

  /* ---------------------------- expression eval ---------------------------- */
  const evalCache = Object.create(null);
  function x(expr, data, scope) {
    try {
      let fn = evalCache[expr];
      if (!fn) {
        fn = new Function('data', 'scope',
          'with(data){with(scope){return (' + expr + ');}}');
        evalCache[expr] = fn;
      }
      return fn(data || {}, scope || {});
    } catch (e) {
      return undefined;
    }
  }
  function esc(v) {
    if (v === null || v === undefined) return '';
    return String(v)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function s(v) {
    return v === null || v === undefined ? '' : String(v);
  }
  function keys(v) {
    if (Array.isArray(v)) return v.map((_, i) => i);
    if (v && typeof v === 'object') return Object.keys(v);
    if (typeof v === 'number') return Array.from({ length: Math.max(0, v) }, (_, i) => i);
    if (typeof v === 'string' && v) return Array.from({ length: v.length }, (_, i) => i);
    return [];
  }
  function at(v, k) {
    if (v && typeof v === 'object' || typeof v === 'string') return v[k];
    return undefined;
  }
  function switchHtml(checked, color, evAttr) {
    const ck = checked === true || checked === 'true' || checked === 1 ? ' checked' : '';
    return '<input type="checkbox" class="mp-cb"' + ck + ' style="display:none">' +
      '<span class="mp-switch"' + (evAttr || '') +
      (color ? ' style="--mp-on:' + esc(color) + '"' : '') +
      '><span class="mp-switch__knob"></span></span>';
  }

  /* ------------------------------- data utils ------------------------------ */
  function setPath(obj, key, value) {
    const parts = key.split('.');
    let cur = obj;
    for (let i = 0; i < parts.length - 1; i++) {
      const p = parts[i];
      if (!cur[p] || typeof cur[p] !== 'object') cur[p] = /^\d+$/.test(parts[i + 1]) ? [] : {};
      cur = cur[p];
    }
    cur[parts[parts.length - 1]] = value;
  }
  function bindMethods(inst, def) {
    const src = Object.assign({}, def, def.methods || {}, def.lifetimes || {});
    for (const k of Object.keys(src)) {
      if (typeof src[k] === 'function' && !['setData', 'triggerEvent', 'render', 'updateProps'].includes(k)) {
        if (!(k in inst)) inst[k] = src[k].bind(inst);
      }
    }
    return src;
  }
  function makeSetData(inst) {
    return function (patch, cb) {
      if (!patch) return;
      for (const k of Object.keys(patch)) setPath(inst.data, k, patch[k]);
      if (inst.__onData) inst.__onData(patch);
      inst.render();
      if (typeof cb === 'function') cb();
    };
  }

  /* --------------------------- render + components ------------------------- */
  let renderStack = [];
  const compInstances = new Map();
  let compSeq = 0;

  const rt = {
    x, s, e: esc, esc, keys, at, switch: switchHtml,
    comp(tagName, props, binds, dataset) {
      const path = COMPONENT_NAMES[tagName] || tagName;
      const stackTop = renderStack[renderStack.length - 1];
      const id = (stackTop ? stackTop.id + '_' : 'cmp_') + tagName + '_' + (stackTop ? stackTop.pending.length : 0);
      if (stackTop) {
        stackTop.pending.push({ id, path, props, binds, dataset, owner: stackTop.owner });
      }
      let hostAttrs = '';
      for (const k of Object.keys(dataset || {})) {
        hostAttrs += ' data-' + k.replace(/[A-Z]/g, (c) => '-' + c.toLowerCase()) + '="' + esc(dataset[k]) + '"';
      }
      return '<div data-mp-comp-id="' + id + '"' + hostAttrs + '></div>';
    },
  };

  function createComponent(path, owner, defOverride, compId) {
    const def = defOverride || COMP_DEFS[path];
    if (!def) return null;
    const inst = {
      __path: path, __compId: compId || path, __owner: owner, __pending: [], __binds: {}, __dataset: {},
      data: Object.assign({}, def.data || {}),
      properties: Object.assign({}, def.properties || {}),
    };
    for (const k of Object.keys(inst.properties)) {
      const p = inst.properties[k];
      if (!(k in inst.data)) inst.data[k] = p && typeof p === 'object' && 'value' in p ? p.value : undefined;
    }
    const src = bindMethods(inst, def);
    inst.setData = makeSetData(inst);
    inst.triggerEvent = function (name, detail, options) {
      const handler = inst.__binds && inst.__binds[name];
      if (!handler || !owner || typeof owner[handler] !== 'function') return;
      const host = inst.__el;
      const dataset = {};
      if (host) {
        for (const attr of host.attributes) {
          if (attr.name.startsWith('data-')) {
            const dn = attr.name.slice(5).replace(/-([a-z])/g, (_, c) => c.toUpperCase());
            dataset[dn] = attr.value;
          }
        }
      }
      owner[handler]({
        type: name,
        detail: detail === undefined ? {} : detail,
        currentTarget: { dataset, id: host ? host.id : '' },
        target: { dataset, id: host ? host.id : '' },
      });
    };
    inst.render = function () {
      const tpl = TPL[path];
      if (!tpl) return;
      const frame = { id: inst.__compId || ('page_' + (inst.__path || '')), owner: inst, pending: [] };
      renderStack.push(frame);
      let html = '';
      try { html = tpl(inst.data, rt, {}); }
      catch (e) { console.error('[mp] render ' + path, e); }
      renderStack.pop();
      if (inst.__el) {
        // Preserve focus/caret if an input inside this component is active
        const active = document.activeElement;
        const caret = active && inst.__el.contains(active) && typeof active.selectionStart === 'number'
          ? { el: active, start: active.selectionStart, end: active.selectionEnd } : null;
        inst.__el.innerHTML = html;
        if (caret) {
          const same = inst.__el.querySelector('input[data-focus="1"], textarea[data-focus="1"]');
          if (same) { same.focus(); try { same.setSelectionRange(caret.start, caret.end); } catch (_) {} }
        }
        mountComponents(frame.pending);
      }
      return frame.pending;
    };
    inst.updateProps = function (props) {
      let changed = false;
      for (const k of Object.keys(props || {})) {
        const v = props[k];
        if (inst.data[k] !== v) { inst.data[k] = v; changed = true; }
      }
      if (changed && def.observers) {
        for (const key of Object.keys(def.observers)) {
          if (key.indexOf('.') >= 0) {
            const [root] = key.split('.');
            if (Object.prototype.hasOwnProperty.call(props || {}, root) && typeof def.observers[key] === 'function') {
              def.observers[key].call(inst);
            }
          } else if (Object.prototype.hasOwnProperty.call(props || {}, key) && typeof def.observers[key] === 'function') {
            def.observers[key].call(inst);
          }
        }
        if (inst.__el) inst.render();
      }
    };
    if (src.attached) try { src.attached.call(inst); } catch (e) { console.warn('[mp] attached', e); }
    return inst;
  }

  function mountComponents(list, container) {
    for (const desc of list) {
      const host = (container || document).querySelector('[data-mp-comp-id="' + desc.id + '"]');
      if (!host) continue;
      let inst = compInstances.get(desc.id);
      if (!inst || inst.__path !== desc.path) {
        inst = createComponent(desc.path, desc.owner, null, desc.id);
        compInstances.set(desc.id, inst);
      }
      if (!inst) continue;
      inst.__el = host;
      inst.__binds = desc.binds || {};
      inst.__dataset = desc.dataset || {};
      inst.updateProps(desc.props || {});
      if (!host.hasChildNodes() || host.__mpDirty) {
        host.__mpDirty = false;
        inst.render();
      }
    }
  }

  /* --------------------------------- router -------------------------------- */
  const TAB_PATHS = ['/pages/index/index', '/pages/search/search', '/pages/me/me'];
  const pageStack = [];
  let currentPage = null;
  let tabBarInst = null;
  let appInst = null;

  window.__MP_APP__ = function (def) {
    appInst = Object.assign({ globalData: {} }, def);
    if (appInst.onLaunch) appInst.onLaunch();
  };
  window.App = window.__MP_APP__;
  window.getApp = () => appInst;
  window.getCurrentPages = () => pageStack.slice();

  function createPage(path, query) {
    const def = PAGE_DEFS[path];
    if (!def) { console.error('[mp] missing page', path); return null; }
    const inst = {
      __path: path, route: path, options: query || {},
      data: Object.assign({}, def.data || {}),
    };
    const src = bindMethods(inst, def);
    inst.setData = makeSetData(inst);
    inst.getTabBar = () => tabBarInst;
    inst.render = function () {
      const tpl = TPL[path];
      if (!tpl) return;
      const frame = { id: inst.__compId || ('page_' + (inst.__path || '')), owner: inst, pending: [] };
      renderStack.push(frame);
      let html = '';
      try { html = tpl(inst.data, rt, {}); }
      catch (e) { console.error('[mp] render page ' + path, e); }
      renderStack.pop();
      const root = document.getElementById('mp-page');
      if (root) {
        const active = document.activeElement;
        const caret = active && root.contains(active) && typeof active.selectionStart === 'number'
          ? { start: active.selectionStart, end: active.selectionEnd, id: active.id, cls: active.className } : null;
        root.innerHTML = html;
        if (caret) {
          const cand = root.querySelector('#' + caret.id) || root.querySelector('.' + String(caret.cls).split(' ')[0]);
          if (cand && cand.tagName === 'INPUT') {
            cand.focus();
            try { cand.setSelectionRange(caret.start, caret.end); } catch (_) {}
          }
        }
        mountComponents(frame.pending, root);
        mountTabBar();
      }
      return frame.pending;
    };
    if (typeof def.onLoad === 'function') def.onLoad.call(inst, query || {});
    return inst;
  }

  function mountTabBar() {
    const host = document.getElementById('mp-tabbar');
    if (!host) return;
    const idx = TAB_PATHS.indexOf('/' + (currentPage ? currentPage.__path : ''));
    if (idx < 0) { host.innerHTML = ''; host.style.display = 'none'; return; }
    host.style.display = '';
    if (!tabBarInst) {
      tabBarInst = createComponent('custom-tab-bar/index', currentPage, null, '__tabbar__');
      compInstances.set('__tabbar__', tabBarInst);
    }
    tabBarInst.__owner = currentPage;
    tabBarInst.__el = host;
    tabBarInst.setData({ selected: idx });
    if (!host.hasChildNodes()) tabBarInst.render();
  }

  function parseHash() {
    const h = (location.hash || '').replace(/^#\/?/, '');
    const qi = h.indexOf('?');
    const path = qi < 0 ? h : h.slice(0, qi);
    const query = {};
    if (qi >= 0) {
      for (const part of h.slice(qi + 1).split('&')) {
        const kv = part.split('=');
        if (kv[0]) query[decodeURIComponent(kv[0])] = decodeURIComponent(kv[1] || '');
      }
    }
    return { path: path || 'pages/index/index', query };
  }

  function navigate(url, mode) {
    const clean = String(url || '').replace(/^\//, '');
    const qi = clean.indexOf('?');
    const path = qi < 0 ? clean : clean.slice(0, qi);
    const query = {};
    if (qi >= 0) {
      for (const part of clean.slice(qi + 1).split('&')) {
        const kv = part.split('=');
        if (kv[0]) query[decodeURIComponent(kv[0])] = decodeURIComponent(kv[1] || '');
      }
    }
    if (mode === 'back') {
      location.hash = '#' + (pageStack.length > 1 ? '/' + pageStack[pageStack.length - 2].__path : '/pages/index/index');
      return;
    }
    if (mode === 'switchTab') {
      pageStack.length = 0;
      compInstances.clear();
      tabBarInst = null;
    } else if (mode === 'redirectTo' || mode === 'reLaunch') {
      pageStack.pop();
      if (mode === 'reLaunch') { pageStack.length = 0; compInstances.clear(); tabBarInst = null; }
    }
    location.hash = '#/' + path + (qi >= 0 ? '?' + clean.slice(qi + 1) : '');
    // hashchange will call route()
  }

  function route() {
    const { path, query } = parseHash();
    if (!PAGE_DEFS[path]) {
      document.getElementById('mp-page').innerHTML = '<div style="padding:40px;text-align:center">页面不存在：' + esc(path) + '</div>';
      return;
    }
    if (currentPage && currentPage.__path === path && currentPage.__optionsKey === location.hash) return;
    if (currentPage) {
      if (currentPage.onHide) currentPage.onHide();
      if (appInst && appInst.onHide) appInst.onHide();
    }
    const isBack = pageStack.length > 1 && pageStack[pageStack.length - 2].__path === path;
    if (isBack) {
      const gone = pageStack.pop();
      if (gone && gone.onUnload) gone.onUnload();
    } else {
      const existing = pageStack.find((p) => p.__path === path);
      if (existing && TAB_PATHS.indexOf('/' + path) >= 0) {
        pageStack.length = 0;
        pageStack.push(existing);
        currentPage = existing;
      } else {
        currentPage = null;
      }
    }
    if (!currentPage) {
      currentPage = createPage(path, query);
      if (currentPage) pageStack.push(currentPage);
    }
    if (currentPage) {
      currentPage.__optionsKey = location.hash;
      currentPage.options = query;
      currentPage.render();
      if (currentPage.onShow) currentPage.onShow();
    }
    if (appInst && appInst.onShow) appInst.onShow();
  }
  window.addEventListener('hashchange', route);

  /* ------------------------------- UI overlays ----------------------------- */
  let toastEl = null, modalEl = null, loadingEl = null;
  function ensure(id, html) {
    let el = document.getElementById(id);
    if (!el) {
      el = document.createElement('div');
      el.id = id;
      document.body.appendChild(el);
      if (html) el.innerHTML = html;
    }
    return el;
  }
  function showToast(o) {
    const el = ensure('mp-toast');
    el.textContent = o.title || '';
    el.className = 'mp-toast mp-toast--show' + (o.icon === 'error' ? ' mp-toast--error' : '');
    clearTimeout(el.__t);
    el.__t = setTimeout(() => { el.className = 'mp-toast'; }, (o.duration || 1800) + 60);
    if (o.success) setTimeout(() => o.success({}), 0);
  }
  function showLoading(o) {
    const el = ensure('mp-loading', '<div class="mp-loading__spin"></div><div class="mp-loading__txt"></div>');
    el.querySelector('.mp-loading__txt').textContent = o.title || '加载中';
    el.className = 'mp-loading mp-loading--show';
  }
  function hideLoading() {
    const el = document.getElementById('mp-loading');
    if (el) el.className = 'mp-loading';
  }
  function showModal(o) {
    const el = ensure('mp-modal');
    el.className = 'mp-modal mp-modal--show';
    el.innerHTML =
      '<div class="mp-modal__box">' +
      '<div class="mp-modal__title">' + esc(o.title || '提示') + '</div>' +
      '<div class="mp-modal__content">' + esc(o.content || '').replace(/\n/g, '<br>') + '</div>' +
      '<div class="mp-modal__btns">' +
      (o.showCancel === false ? '' : '<button class="mp-modal__btn mp-modal__btn--cancel">' + esc(o.cancelText || '取消') + '</button>') +
      '<button class="mp-modal__btn mp-modal__btn--confirm" style="color:' + esc(o.confirmColor || '#0e7d8c') + '">' + esc(o.confirmText || '确定') + '</button>' +
      '</div></div>';
    const done = (confirm) => {
      el.className = 'mp-modal';
      el.innerHTML = '';
      if (o.success) o.success({ confirm, cancel: !confirm });
    };
    el.querySelector('.mp-modal__btn--confirm').onclick = () => done(true);
    const c = el.querySelector('.mp-modal__btn--cancel');
    if (c) c.onclick = () => done(false);
  }

  /* ------------------------------- audio API ------------------------------- */
  function createAudioManager() {
    const el = new Audio();
    el.setAttribute('playsinline', '');
    el.preload = 'auto';
    const handlers = {};
    const emit = (name, arg) => {
      const list = handlers[name] || [];
      for (const fn of list) { try { fn(arg); } catch (e) { console.warn('[audio] cb', e); } }
    };
    const nativeMap = {
      play: 'play', pause: 'pause', ended: 'ended', timeupdate: 'timeupdate',
      error: 'error', waiting: 'waiting', canplay: 'canplay',
      seeking: 'seeking', seeked: 'seeked', loadedmetadata: 'canplay',
    };
    for (const [ev, ne] of Object.entries(nativeMap)) {
      el.addEventListener(ne, () => {
        if (ev === 'error') emit('error', { errMsg: '音频加载或播放失败', code: el.error ? el.error.code : 0 });
        else emit(ev, {});
      });
    }
    const api = {
      src: '', title: '', singer: '', epname: '', coverImgUrl: '', startTime: 0,
      get duration() { return Number.isFinite(el.duration) ? el.duration : 0; },
      get currentTime() { return el.currentTime || 0; },
      set currentTime(v) { try { el.currentTime = v; } catch (_) {} },
      get paused() { return el.paused; },
      get buffered() { return el.buffered && el.buffered.length ? el.buffered.end(el.buffered.length - 1) : 0; },
      play() {
        if (!el.src && api.src) el.src = api.src;
        try { el.play(); } catch (e) { emit('error', { errMsg: String(e) }); }
      },
      pause() { el.pause(); },
      stop() {
        el.pause();
        try { el.currentTime = 0; } catch (_) {}
        emit('stop', {});
      },
      seek(t) {
        try { el.currentTime = Number(t) || 0; } catch (_) {}
        emit('seeking', {}); emit('seeked', {});
      },
      onPlay(fn) { (handlers.play = handlers.play || []).push(fn); },
      onPause(fn) { (handlers.pause = handlers.pause || []).push(fn); },
      onStop(fn) { (handlers.stop = handlers.stop || []).push(fn); },
      onEnded(fn) { (handlers.ended = handlers.ended || []).push(fn); },
      onTimeUpdate(fn) { (handlers.timeupdate = handlers.timeupdate || []).push(fn); },
      onError(fn) { (handlers.error = handlers.error || []).push(fn); },
      onWaiting(fn) { (handlers.waiting = handlers.waiting || []).push(fn); },
      onCanplay(fn) { (handlers.canplay = handlers.canplay || []).push(fn); },
      onSeeking(fn) { (handlers.seeking = handlers.seeking || []).push(fn); },
      onSeeked(fn) { (handlers.seeked = handlers.seeked || []).push(fn); },
      onNext(fn) { (handlers.next = handlers.next || []).push(fn); },
      onPrev(fn) { (handlers.prev = handlers.prev || []).push(fn); },
      offPlay(fn) { handlers.play = (handlers.play || []).filter((f) => f !== fn); },
      offTimeUpdate(fn) { handlers.timeupdate = (handlers.timeupdate || []).filter((f) => f !== fn); },
      offError(fn) { handlers.error = (handlers.error || []).filter((f) => f !== fn); },
    };
    Object.defineProperty(api, 'src', {
      get() { return el.getAttribute('src') || ''; },
      set(v) {
        v = v || '';
        el.src = v;
        el.load();
        if (api.startTime > 0) {
          const st = api.startTime;
          el.addEventListener('loadedmetadata', () => { try { el.currentTime = st; } catch (_) {} }, { once: true });
        }
        if ('mediaSession' in navigator) {
          try {
            navigator.mediaSession.metadata = new MediaMetadata({
              title: api.title || 'Meting Player',
              artist: api.singer || '',
              album: api.epname || '',
              artwork: api.coverImgUrl ? [{ src: api.coverImgUrl }] : [],
            });
          } catch (_) {}
        }
      },
    });
    if ('mediaSession' in navigator) {
      try {
        navigator.mediaSession.setActionHandler('nexttrack', () => emit('next', {}));
        navigator.mediaSession.setActionHandler('previoustrack', () => emit('prev', {}));
        navigator.mediaSession.setActionHandler('play', () => api.play());
        navigator.mediaSession.setActionHandler('pause', () => api.pause());
      } catch (_) {}
    }
    window.__MP_AUDIO__ = el;
    return api;
  }
  let bgAudio = null;
  function createInnerAudioContext() { return createAudioManager(); }

  /* ---------------------------------- wx ---------------------------------- */
  function request(o) {
    const method = (o.method || 'GET').toUpperCase();
    let url = o.url;
    const headers = Object.assign({}, o.header || {});
    let body;
    if (o.data !== undefined && o.data !== null) {
      if (method === 'GET' || method === 'HEAD') {
        const q = typeof o.data === 'string' ? o.data : new URLSearchParams(o.data).toString();
        if (q) url += (url.indexOf('?') >= 0 ? '&' : '?') + q;
      } else {
        if (typeof o.data === 'string') body = o.data;
        else { body = JSON.stringify(o.data); if (!headers['Content-Type'] && !headers['content-type']) headers['Content-Type'] = 'application/json'; }
      }
    }
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), o.timeout || 12000);
    const done = (fn, arg) => { clearTimeout(timer); if (fn) fn(arg); };
    const cap = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.CapacitorHttp;
    const runFetch = () => fetch(url, {
      method, headers, body, signal: ctrl.signal,
      redirect: 'follow', mode: 'cors', credentials: 'omit',
    }).then(async (res) => {
      const ct = res.headers.get('content-type') || '';
      let data;
      if (o.responseType === 'arraybuffer') data = await res.arrayBuffer();
      else if (ct.indexOf('json') >= 0) { try { data = await res.json(); } catch (_) { data = await res.text(); } }
      else data = await res.text();
      return { statusCode: res.status, data, header: {}, errMsg: 'request:ok' };
    });
    const promise = (cap && cap.request ? cap.request({ url, method, headers, data: typeof body === 'string' ? body : undefined, responseType: o.responseType === 'arraybuffer' ? 'arraybuffer' : undefined })
      .then((res) => {
        let data = res.data;
        if (typeof data === 'string' && o.responseType !== 'arraybuffer') {
          try { data = JSON.parse(data); } catch (_) {}
        }
        return { statusCode: res.status, data, header: res.headers || {}, errMsg: 'request:ok' };
      })
      .catch(() => runFetch()) : runFetch());
    promise.then((res) => {
      done(o.success, res);
      if (o.complete) o.complete(res);
    }).catch((err) => {
      const e = { errMsg: 'request:fail ' + (err && err.message ? err.message : 'network error') };
      done(o.fail, e);
      if (o.complete) o.complete(e);
    });
    return { abort() { ctrl.abort(); } };
  }

  const storagePrefix = 'mp_';
  const wx = {
    request,
    getStorageSync(k) {
      try { const v = localStorage.getItem(storagePrefix + k); return v === null ? '' : JSON.parse(v); }
      catch (_) { return ''; }
    },
    setStorageSync(k, v) { try { localStorage.setItem(storagePrefix + k, JSON.stringify(v)); } catch (e) { console.warn('[storage] set', e); } },
    removeStorageSync(k) { try { localStorage.removeItem(storagePrefix + k); } catch (_) {} },
    getStorageInfoSync() {
      let n = 0, bytes = 0;
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (!key.startsWith(storagePrefix)) continue;
        n++; bytes += (localStorage.getItem(key) || '').length * 2;
      }
      return { keys: [], currentSize: Math.round(bytes / 1024), limitSize: 10240 };
    },
    getSystemInfoSync() {
      return {
        windowWidth: window.innerWidth, windowHeight: window.innerHeight,
        screenWidth: screen.width, screenHeight: screen.height,
        statusBarHeight: 24, platform: 'android', system: 'Android',
        brand: 'MetingPlayer', model: 'Android', pixelRatio: window.devicePixelRatio || 1,
      };
    },
    getWindowInfo() { return wx.getSystemInfoSync(); },
    getDeviceInfo() { return { brand: 'MetingPlayer', model: 'Android', platform: 'android', system: 'Android' }; },
    getMenuButtonBoundingClientRect() { return { width: 0, height: 0, top: 0, right: 0, bottom: 0, left: 0 }; },
    onThemeChange(cb) { return cb; },
    offThemeChange() {},
    onWindowResize(cb) { window.addEventListener('resize', cb); },
    offWindowResize(cb) { window.removeEventListener('resize', cb); },
    setBackgroundColor(o) {
      const bg = o.backgroundColor || '';
      document.body.style.backgroundColor = bg;
      document.body.classList.remove('theme-light', 'theme-dark');
      document.body.classList.add(bg === '#0a1317' ? 'theme-dark' : 'theme-light');
    },
    setNavigationBarTitle(o) { document.title = o.title || 'Meting Player'; },
    showToast, showModal, showLoading, hideLoading,
    navigateTo(o) { navigate(o.url, 'navigateTo'); if (o.success) o.success({}); },
    redirectTo(o) { navigate(o.url, 'redirectTo'); if (o.success) o.success({}); },
    reLaunch(o) { navigate(o.url, 'reLaunch'); if (o.success) o.success({}); },
    switchTab(o) { navigate(o.url, 'switchTab'); if (o.success) o.success({}); },
    navigateBack(o) { navigate('', 'back'); if (o.success) o.success({}); },
    stopPullDownRefresh() {},
    pageScrollTo(o) {
      const top = o.scrollTop || 0;
      let y = top;
      if (o.selector) {
        const el = document.querySelector(o.selector);
        if (el) y = el.getBoundingClientRect().top + window.scrollY - 10;
      }
      window.scrollTo({ top: y, behavior: o.duration ? 'smooth' : 'auto' });
    },
    setClipboardData(o) {
      if (navigator.clipboard) navigator.clipboard.writeText(o.data || '').catch(() => {});
      showToast({ title: '已复制', icon: 'none' });
      if (o.success) o.success({});
    },
    getNetworkType(o) { const r = { networkType: navigator.onLine ? 'wifi' : 'none' }; if (o.success) o.success(r); },
    vibrateShort() {},
    getBackgroundAudioManager() { return bgAudio || (bgAudio = createAudioManager()); },
    createInnerAudioContext,
    downloadFile(o) { setTimeout(() => o.fail && o.fail({ errMsg: 'downloadFile unsupported' }), 0); },
    getFileSystemManager() { return {}; },
  };
  window.wx = wx;

  /* ------------------------------ event binding ---------------------------- */
  const EV_MAP = {
    tap: 'click', longtap: 'contextmenu', input: 'input', confirm: 'keydown',
    change: 'change', changing: 'input', touchstart: 'touchstart',
    touchmove: 'touchmove', touchend: 'touchend', error: 'error', load: 'load',
    scrolltolower: 'scroll', scroll: 'scroll',
  };
  function findInstance(el) {
    const comp = el.closest('[data-mp-comp-id]');
    if (comp) {
      const inst = compInstances.get(comp.getAttribute('data-mp-comp-id'));
      if (inst) return { inst, host: comp };
    }
    return { inst: currentPage, host: el };
  }
  function datasetOf(el) {
    const d = {};
    for (const a of el.attributes) {
      if (a.name.startsWith('data-') && !a.name.startsWith('data-mp-') && !a.name.startsWith('data-ev-')) {
        const k = a.name.slice(5).replace(/-([a-z])/g, (_, c) => c.toUpperCase());
        d[k] = a.value;
      }
    }
    return d;
  }
  function handleEvent(ev) {
    const type = ev.type;
    let el = ev.target;
    if (!el || !el.closest) return;
    if (type === 'keydown' && ev.key !== 'Enter') return;
    let bound = null;
    while (el && el !== document.body) {
      for (const attr of el.attributes || []) {
        if (!attr.name.startsWith('data-ev-')) continue;
        const evName = attr.name.slice(7);
        if (evName === 'confirm' && type !== 'keydown') continue;
        if (evName !== 'confirm' && EV_MAP[evName] !== type &&
            !(evName === 'changing' && type === 'input') &&
            !(evName === 'scrolltolower' && type === 'scroll')) continue;
        bound = { el, evName, handler: attr.value };
        break;
      }
      if (bound) break;
      el = el.parentElement;
    }
    if (!bound) return;
    const { inst, host } = findInstance(bound.el);
    if (!inst || typeof inst[bound.handler] !== 'function') return;
    if (bound.evName === 'tap' && bound.el.hasAttribute('data-ev-catchtap')) ev.stopPropagation();
    let detail = {};
    if (type === 'input' || type === 'change') {
      detail = { value: ev.target.type === 'checkbox' ? ev.target.checked : bound.el.value };
    }
    const evObj = {
      type, detail,
      currentTarget: { dataset: datasetOf(bound.el), id: bound.el.id || '' },
      target: { dataset: datasetOf(ev.target), id: ev.target.id || '' },
      touches: ev.touches, changedTouches: ev.changedTouches,
    };
    inst[bound.handler](evObj);
  }
  for (const domEv of ['click', 'contextmenu', 'input', 'change', 'keydown', 'touchstart', 'touchmove', 'touchend', 'error']) {
    document.addEventListener(domEv, handleEvent, true);
  }

  /* ---------------------------------- boot -------------------------------- */
  function boot() {
    const root = document.getElementById('mp-app');
    if (!root) return;
    document.body.classList.add('theme-light');
    root.innerHTML = '<div id="mp-page"></div><div id="mp-tabbar"></div>';
    route();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
