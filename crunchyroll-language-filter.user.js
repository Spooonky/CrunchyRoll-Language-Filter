// ==UserScript==
// @name         Crunchyroll Language Filter
// @namespace    https://github.com/Spooonky/CrunchyRoll-Language-Filter
// @version      1.0.0
// @description  Filter Crunchyroll anime by audio language (dub)
// @author       Spooonky
// @match        https://www.crunchyroll.com/*
// @run-at       document-start
// @updateURL    https://raw.githubusercontent.com/Spooonky/CrunchyRoll-Language-Filter/main/crunchyroll-language-filter.user.js
// @downloadURL  https://raw.githubusercontent.com/Spooonky/CrunchyRoll-Language-Filter/main/crunchyroll-language-filter.user.js
// @grant        none
// ==/UserScript==

(function () {
  'use strict';

  const STORAGE_KEY = 'cr-lang-filter';
  const LANGUAGES = [
    { label: 'Alle', code: null },
    { label: 'Deutsch', code: 'de-DE' },
    { label: 'English', code: 'en-US' },
    { label: 'Japanese', code: 'ja-JP' },
    { label: 'Français', code: 'fr-FR' },
    { label: 'Español (ES)', code: 'es-ES' },
    { label: 'Español (LA)', code: 'es-419' },
    { label: 'Português', code: 'pt-BR' },
    { label: 'Italiano', code: 'it-IT' },
    { label: 'Arabic', code: 'ar-SA' },
    { label: 'Hindi', code: 'hi-IN' },
    { label: 'Russian', code: 'ru-RU' },
  ];

  const INTERCEPTED_PATHS = [
    '/content/v2/discover/browse',
    '/content/v2/discover/search',
    '/content/v2/discover/home',
  ];

  function getSelectedLocale() {
    return localStorage.getItem(STORAGE_KEY);
  }

  function setSelectedLocale(code) {
    if (code === null) {
      localStorage.removeItem(STORAGE_KEY);
    } else {
      localStorage.setItem(STORAGE_KEY, code);
    }
  }

  function shouldIntercept(url) {
    try {
      const { pathname } = new URL(url, location.origin);
      return INTERCEPTED_PATHS.some((p) => pathname.startsWith(p));
    } catch {
      return false;
    }
  }

  function getAudioLocales(item) {
    if (item && item.type) {
      const meta = item[item.type + '_metadata'];
      if (meta && Array.isArray(meta.audio_locales)) return meta.audio_locales;
    }
    for (const key of ['series_metadata', 'movie_listing_metadata', 'episode_metadata']) {
      if (item?.[key]?.audio_locales && Array.isArray(item[key].audio_locales)) {
        return item[key].audio_locales;
      }
    }
    return [];
  }

  // ── XHR Interceptor ───────────────────────────────────────────────────

  const XHROpen = XMLHttpRequest.prototype.open;
  const XHRSend = XMLHttpRequest.prototype.send;

  XMLHttpRequest.prototype.open = function (method, url, ...rest) {
    this._crUrl = typeof url === 'string' ? url : String(url);
    this._crIntercept = shouldIntercept(this._crUrl);
    return XHROpen.call(this, method, url, ...rest);
  };

  XMLHttpRequest.prototype.send = function (...args) {
    if (this._crIntercept) {
      const locale = getSelectedLocale();
      if (locale) {
        const xhr = this;
        this.addEventListener('readystatechange', function () {
          if (xhr.readyState === 4 && xhr.status === 200) {
            try {
              const json = JSON.parse(xhr.responseText);
              if (Array.isArray(json.data)) {
                json.data = json.data.filter((item) => getAudioLocales(item).includes(locale));
                const newText = JSON.stringify(json);
                Object.defineProperty(xhr, 'responseText', { value: newText, configurable: true });
                Object.defineProperty(xhr, 'response', { value: newText, configurable: true });
              }
            } catch { /* pass through */ }
          }
        });
      }
    }
    return XHRSend.apply(this, args);
  };

  // ── UI ────────────────────────────────────────────────────────────────

  function createDropdown() {
    if (document.getElementById('cr-lang-filter-dropdown')) return;

    const container = document.querySelector('ul.browse-dropdowns');
    if (!container) return;

    const current = getSelectedLocale();
    const currentLabel = (LANGUAGES.find((l) => l.code === current) || LANGUAGES[0]).label;

    const li = document.createElement('li');
    li.className = 'dropdown-item';
    li.id = 'cr-lang-filter-dropdown';

    const wrapper = document.createElement('div');
    wrapper.className = 'dropdown--cacSP';
    wrapper.setAttribute('role', 'presentation');
    wrapper.style.position = 'relative';

    const trigger = document.createElement('div');
    trigger.setAttribute('role', 'button');
    trigger.setAttribute('aria-label', 'Audio Language');
    trigger.setAttribute('tabindex', '0');
    trigger.className = 'dropdown-trigger--P--FX dropdown-trigger--is-styled--Q3nCd';
    trigger.style.cssText = 'cursor:pointer;display:flex;align-items:center;gap:6px;';

    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('width', '20');
    svg.setAttribute('height', '20');
    svg.setAttribute('fill', 'currentColor');
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', 'M12.87 15.07l-2.54-2.51.03-.03A17.52 17.52 0 0 0 14.07 6H17V4h-7V2H8v2H1v2h11.17C11.5 7.92 10.44 9.75 9 11.35 8.07 10.32 7.3 9.19 6.69 8h-2c.73 1.63 1.73 3.17 2.98 4.56l-5.09 5.02L4 19l5-5 3.11 3.11.76-2.04zM18.5 10h-2L12 22h2l1.12-3h4.75L21 22h2l-4.5-12zm-2.62 7l1.62-4.33L19.12 17h-3.24z');
    svg.appendChild(path);
    trigger.appendChild(svg);

    const label = document.createElement('span');
    label.className = 'call-to-action--PEidl call-to-action--is-m--RVdkI trigger-title';
    label.textContent = currentLabel;
    trigger.appendChild(label);

    const list = document.createElement('ul');
    list.id = 'cr-lang-filter-list';
    list.setAttribute('role', 'listbox');
    list.style.cssText = 'display:none;position:absolute;top:100%;z-index:9999;background:#23252b;border:1px solid #3a3c42;border-radius:4px;min-width:160px;box-shadow:0 4px 12px rgba(0,0,0,.4);list-style:none;padding:0;margin:0;';

    LANGUAGES.forEach((lang) => {
      const option = document.createElement('li');
      option.setAttribute('role', 'option');
      option.style.cssText = `padding:8px 16px;cursor:pointer;color:${lang.code === current ? '#f47521' : '#a0a0a0'};`;
      option.textContent = lang.label;

      option.addEventListener('mouseenter', () => { option.style.background = '#2f3137'; });
      option.addEventListener('mouseleave', () => { option.style.background = ''; });
      option.addEventListener('click', (e) => {
        e.stopPropagation();
        setSelectedLocale(lang.code);
        location.reload();
      });

      list.appendChild(option);
    });

    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      list.style.display = list.style.display === 'none' ? 'block' : 'none';
    });

    if (window._crLangFilterAbort) window._crLangFilterAbort.abort();
    window._crLangFilterAbort = new AbortController();
    document.addEventListener('click', () => { list.style.display = 'none'; }, { signal: window._crLangFilterAbort.signal });

    wrapper.appendChild(trigger);
    wrapper.appendChild(list);
    li.appendChild(wrapper);
    container.appendChild(li);
  }

  function createFallbackUI() {
    if (document.getElementById('cr-lang-filter-floating')) return;

    const current = getSelectedLocale();

    const box = document.createElement('div');
    box.id = 'cr-lang-filter-floating';
    box.style.cssText = 'position:fixed;top:70px;right:20px;z-index:99999;background:#23252b;border:1px solid #3a3c42;border-radius:8px;padding:8px 12px;box-shadow:0 4px 12px rgba(0,0,0,.4);display:flex;align-items:center;gap:8px;';

    const lbl = document.createElement('span');
    lbl.textContent = 'Audio:';
    lbl.style.color = '#a0a0a0';
    box.appendChild(lbl);

    const select = document.createElement('select');
    select.style.cssText = 'background:#1a1c20;color:#f47521;border:1px solid #3a3c42;border-radius:4px;padding:4px 8px;cursor:pointer;';

    LANGUAGES.forEach((lang) => {
      const opt = document.createElement('option');
      opt.value = lang.code === null ? '' : lang.code;
      opt.textContent = lang.label;
      if (lang.code === current) opt.selected = true;
      select.appendChild(opt);
    });

    select.addEventListener('change', () => {
      setSelectedLocale(select.value || null);
      location.reload();
    });

    box.appendChild(select);
    document.body.appendChild(box);
  }

  // ── Bootstrap ─────────────────────────────────────────────────────────

  function initUI() {
    createDropdown();

    let pendingFrame = null;
    const observer = new MutationObserver(() => {
      if (pendingFrame) return;
      pendingFrame = requestAnimationFrame(() => {
        pendingFrame = null;
        createDropdown();
      });
    });
    observer.observe(document.documentElement, { childList: true, subtree: true });

    setTimeout(() => {
      if (!document.getElementById('cr-lang-filter-dropdown')) createFallbackUI();
    }, 3000);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initUI);
  } else {
    initUI();
  }
})();
