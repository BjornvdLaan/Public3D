/**
 * Lightweight i18n engine for Public3D
 * Loaded as a classic <script> before module scripts.
 */
window.I18N = {
  translations: {},
  currentLang: null,
  defaultLang: 'en',
  onLangChange: null,

  register(lang, data) {
    this.translations[lang] = data;
  },

  t(key, params) {
    const val = this._resolve(key, this.currentLang)
              ?? this._resolve(key, this.defaultLang);
    if (val == null) return key;
    if (typeof val !== 'string') return val;
    if (!params) return val;
    return val.replace(/\{\{(\w+)\}\}/g, (_, k) => params[k] ?? '');
  },

  _resolve(key, lang) {
    const obj = this.translations[lang];
    if (!obj) return undefined;
    const parts = key.split('.');
    let cur = obj;
    for (const p of parts) {
      if (cur == null) return undefined;
      cur = cur[p];
    }
    return cur;
  },

  setLang(lang) {
    if (!this.translations[lang]) lang = this.defaultLang;
    this.currentLang = lang;
    try { localStorage.setItem('public3d-lang', lang); } catch {}
    document.documentElement.lang = lang;
    if (this.onLangChange) this.onLangChange(lang);
  },

  getLang() {
    try {
      const saved = localStorage.getItem('public3d-lang');
      if (saved && this.translations[saved]) return saved;
    } catch {}
    for (const l of navigator.languages || [navigator.language || '']) {
      const code = String(l).slice(0, 2).toLowerCase();
      if (this.translations[code]) return code;
    }
    return this.defaultLang;
  }
};
