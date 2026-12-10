(function () {
  'use strict';

  const PLUGIN_ID = 'tth-theater';
  const PLUGIN_VERSION = '1.0.0';
  const SCHEMA_VERSION = 1;
  const ROOT_ID = 'tth-root';
  const TOP_BTN_ID = 'tth-top-btn';
  const LS_KEY = 'tth_theater_store_v1';
  const LS_PREV_KEY = 'tth_theater_store_prev_v1';
  const LS_HIGH_KEY = 'tth_theater_store_high_v1';

  const CHANGELOG = [
    {
      version: '1.0.0',
      date: '2026-12-09',
      items: [
        '全局小剧场库完整上线：localStorage 与 extension_settings 双写持久化 + 启动骤减数据保护快照。',
        '支持悬浮球（可拖拽/贴边限位/大小调节）与顶栏按钮双入口（独立开关、找不到顶栏自动降级）。',
        '支持搜索（标题+正文）、多维度排序、标签多选与 AND/OR 模式切换。',
        '支持单击填入酒馆输入栏（原样保留中间格式、仅首尾 trim、只填不发、非空弹覆盖/追加/取消、无输入框剪贴板兜底）。',
        '支持随机抽取（跟随当前筛选范围、尽量不连抽重复）、空行切条批量导入（预览可合并上一条/改标题/统一标签）。',
        '支持快捷短语库（编辑正文光标处插入 + 批量插头/尾预览确认）与整套 JSON 备份导出/导入（重复标红默认不勾、同标题自动加(1)、设置以文件为准覆盖）。',
      ],
    },
  ];

  const DEFAULT_SETTINGS = {
    enableFab: true,
    enableTopButton: true,
    fabSize: 52,
    panelWidth: 700,
    panelHeight: 620,
    defaultSort: 'time_desc',
    tagFilterMode: 'and',
    fabPos: null,
  };

  const ICONS = {
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><path d="M8 7h8"/><path d="M8 11h6"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.35-4.35"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14"/><path d="M5 12h14"/></svg>',
    upload: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>',
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
    shuffle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/></svg>',
    phrase: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M8 9h8"/><path d="M8 13h5"/></svg>',
    tag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>',
    backup: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>',
    settings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09c-.66 0-1.25.4-1.51 1z"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
    edit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>',
    trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    refresh: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>',
    mergeUp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="17 11 12 6 7 11"/><line x1="12" y1="6" x2="12" y2="18"/><line x1="5" y1="19" x2="19" y2="19"/></svg>',
    copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
    filter: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>',
    alert: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
  };

  /* -------------------- 上下文与工具函数 -------------------- */

  function tthCtx() {
    try {
      const st = window.SillyTavern;
      const ctx = st && typeof st.getContext === 'function' ? st.getContext() : null;
      return {
        raw: ctx,
        eventSource: ctx?.eventSource || window.eventSource || null,
        event_types: ctx?.event_types || window.event_types || null,
        extensionSettings: ctx?.extensionSettings || window.extension_settings || null,
        saveSettingsDebounced:
          (typeof ctx?.saveSettingsDebounced === 'function' && ctx.saveSettingsDebounced) ||
          (typeof window.saveSettingsDebounced === 'function' && window.saveSettingsDebounced) ||
          null,
        saveSettings:
          (typeof ctx?.saveSettings === 'function' && ctx.saveSettings) ||
          (typeof window.saveSettings === 'function' && window.saveSettings) ||
          null,
      };
    } catch (e) {
      console.warn('[tth-theater] tthCtx failed:', e);
      return {
        raw: null,
        eventSource: null,
        event_types: null,
        extensionSettings: null,
        saveSettingsDebounced: null,
        saveSettings: null,
      };
    }
  }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function genId(prefix) {
    return (
      prefix +
      '_' +
      Date.now().toString(36) +
      '_' +
      Math.random().toString(36).slice(2, 8)
    );
  }

  function deepClone(obj) {
    try {
      return JSON.parse(JSON.stringify(obj));
    } catch (e) {
      return obj;
    }
  }

  function clamp(val, min, max) {
    return Math.min(Math.max(val, min), max);
  }

  function ensureUniqueTitle(rawTitle, existingTitlesSet) {
    const base = String(rawTitle || '').trim() || '未命名小剧场';
    if (!existingTitlesSet.has(base)) {
      return base;
    }
    let idx = 1;
    let candidate = base + ' (' + idx + ')';
    while (existingTitlesSet.has(candidate)) {
      idx += 1;
      candidate = base + ' (' + idx + ')';
    }
    return candidate;
  }

  function getTitleSet(excludeId) {
    const set = new Set();
    for (let i = 0; i < store.dramas.length; i += 1) {
      const d = store.dramas[i];
      if (excludeId && d.id === excludeId) continue;
      set.add(String(d.title || '').trim());
    }
    return set;
  }

  function formatTimeStamp(ts) {
    try {
      const d = new Date(ts || Date.now());
      const p = (n) => String(n).padStart(2, '0');
      return (
        d.getFullYear() +
        '-' +
        p(d.getMonth() + 1) +
        '-' +
        p(d.getDate()) +
        ' ' +
        p(d.getHours()) +
        ':' +
        p(d.getMinutes())
      );
    } catch (e) {
      return '';
    }
  }

  /* -------------------- 数据层与双重持久化 -------------------- */

  function createEmptyStore() {
    return {
      schemaVersion: SCHEMA_VERSION,
      dramas: [],
      tags: [],
      phrases: [],
      settings: deepClone(DEFAULT_SETTINGS),
    };
  }

  function normalizeStore(raw) {
    const base = createEmptyStore();
    if (!raw || typeof raw !== 'object') return base;

    const tags = Array.isArray(raw.tags)
      ? raw.tags
          .filter((t) => t && typeof t === 'object' && String(t.name || '').trim())
          .map((t) => ({
            id: String(t.id || genId('tag')),
            name: String(t.name).trim(),
            createdAt: Number(t.createdAt) || Date.now(),
          }))
      : [];

    const validTagIds = new Set(tags.map((t) => t.id));
    const titleSet = new Set();

    const dramas = Array.isArray(raw.dramas)
      ? raw.dramas
          .filter((d) => d && typeof d === 'object' && (d.title || d.content))
          .map((d) => {
            const title = ensureUniqueTitle(d.title || '未命名小剧场', titleSet);
            titleSet.add(title);
            const dramaTags = Array.isArray(d.tags)
              ? Array.from(new Set(d.tags.map(String).filter((id) => validTagIds.has(id))))
              : [];
            return {
              id: String(d.id || genId('drm')),
              title,
              content: String(d.content == null ? '' : d.content),
              tags: dramaTags,
              createdAt: Number(d.createdAt) || Date.now(),
              updatedAt: Number(d.updatedAt) || Number(d.createdAt) || Date.now(),
            };
          })
      : [];

    const phrases = Array.isArray(raw.phrases)
      ? raw.phrases
          .filter((p) => p && typeof p === 'object' && String(p.text || '').trim())
          .map((p) => ({
            id: String(p.id || genId('phr')),
            text: String(p.text),
            createdAt: Number(p.createdAt) || Date.now(),
          }))
      : [];

    const rawSettings = raw.settings && typeof raw.settings === 'object' ? raw.settings : {};
    const settings = Object.assign({}, deepClone(DEFAULT_SETTINGS), rawSettings);
    settings.fabSize = clamp(Number(settings.fabSize) || DEFAULT_SETTINGS.fabSize, 40, 88);
    settings.panelWidth = clamp(Number(settings.panelWidth) || DEFAULT_SETTINGS.panelWidth, 360, 960);
    settings.panelHeight = clamp(Number(settings.panelHeight) || DEFAULT_SETTINGS.panelHeight, 400, 880);
    settings.tagFilterMode = settings.tagFilterMode === 'or' ? 'or' : 'and';
    if (!['time_desc', 'time_asc', 'title_asc', 'title_desc'].includes(settings.defaultSort)) {
      settings.defaultSort = 'time_desc';
    }
    settings.enableFab = settings.enableFab !== false;
    settings.enableTopButton = settings.enableTopButton !== false;

    return {
      schemaVersion: SCHEMA_VERSION,
      dramas,
      tags,
      phrases,
      settings,
    };
  }

  function safeParseJson(str) {
    if (!str || typeof str !== 'string') return null;
    try {
      return JSON.parse(str);
    } catch (e) {
      return null;
    }
  }

  let store = createEmptyStore();
  let pendingRecovery = null;

  function loadStore() {
    let loaded = null;

    // 读优先级：localStorage -> extension_settings
    try {
      const lsRaw = window.localStorage.getItem(LS_KEY);
      if (lsRaw) {
        loaded = safeParseJson(lsRaw);
      }
    } catch (e) {
      console.warn('[tth-theater] localStorage read failed:', e);
    }

    if (!loaded) {
      try {
        const ctx = tthCtx();
        if (ctx.extensionSettings && ctx.extensionSettings[PLUGIN_ID]) {
          loaded = deepClone(ctx.extensionSettings[PLUGIN_ID]);
        }
      } catch (e) {
        console.warn('[tth-theater] extension_settings read failed:', e);
      }
    }

    store = normalizeStore(loaded);

    // 数据保护检查：对比上一版快照与高水位快照
    try {
      const prevSnap = safeParseJson(window.localStorage.getItem(LS_PREV_KEY));
      const highSnap = safeParseJson(window.localStorage.getItem(LS_HIGH_KEY));
      const curCount = store.dramas.length;

      let candidate = null;
      const prevCount = Array.isArray(prevSnap?.dramas) ? prevSnap.dramas.length : 0;
      const highCount = Array.isArray(highSnap?.dramas) ? highSnap.dramas.length : 0;

      if (highCount >= prevCount && highCount > 0) {
        candidate = highSnap;
      } else if (prevCount > 0) {
        candidate = prevSnap;
      }

      if (candidate && Array.isArray(candidate.dramas)) {
        const snapCount = candidate.dramas.length;
        const droppedToZero = snapCount >= 3 && curCount === 0;
        const droppedSharply =
          snapCount >= 5 && curCount <= Math.floor(snapCount * 0.4) && snapCount - curCount >= 3;
        if (droppedToZero || droppedSharply) {
          pendingRecovery = {
            snapshot: normalizeStore(candidate),
            snapCount,
            curCount,
          };
        }
      }
    } catch (e) {
      console.warn('[tth-theater] snapshot check failed:', e);
    }
  }

  function saveStore(options) {
    const opts = options || {};
    const payload = deepClone(store);

    // 1. 先保留上一版快照，再写 localStorage
    try {
      const prevStr = window.localStorage.getItem(LS_KEY);
      if (prevStr) {
        const prevParsed = safeParseJson(prevStr);
        if (prevParsed && Array.isArray(prevParsed.dramas)) {
          window.localStorage.setItem(LS_PREV_KEY, prevStr);
        }
      }
      const nextStr = JSON.stringify(payload);
      window.localStorage.setItem(LS_KEY, nextStr);

      // 高水位快照更新（防止用户正常删除后误报骤减）
      const highParsed = safeParseJson(window.localStorage.getItem(LS_HIGH_KEY));
      const highCount = Array.isArray(highParsed?.dramas) ? highParsed.dramas.length : 0;
      if (opts.intentionalShrink || payload.dramas.length >= highCount) {
        window.localStorage.setItem(LS_HIGH_KEY, nextStr);
      }
    } catch (e) {
      console.warn('[tth-theater] localStorage write failed:', e);
    }

    // 2. 再写 extension_settings 并执行全部可用保存函数（不 break）
    try {
      const ctx = tthCtx();
      if (ctx.extensionSettings) {
        ctx.extensionSettings[PLUGIN_ID] = payload;
      } else if (window.extension_settings) {
        window.extension_settings[PLUGIN_ID] = payload;
      }
      if (typeof ctx.saveSettingsDebounced === 'function') {
        try {
          ctx.saveSettingsDebounced();
        } catch (e) {
          console.warn('[tth-theater] ctx.saveSettingsDebounced failed:', e);
        }
      }
      if (
        typeof window.saveSettingsDebounced === 'function' &&
        window.saveSettingsDebounced !== ctx.saveSettingsDebounced
      ) {
        try {
          window.saveSettingsDebounced();
        } catch (e) {
          console.warn('[tth-theater] window.saveSettingsDebounced failed:', e);
        }
      }
      if (typeof ctx.saveSettings === 'function') {
        try {
          ctx.saveSettings();
        } catch (e) {
          console.warn('[tth-theater] ctx.saveSettings failed:', e);
        }
      }
    } catch (e) {
      console.warn('[tth-theater] extension_settings write failed:', e);
    }
  }

  /* -------------------- 运行时 UI 状态 -------------------- */

  const uiState = {
    panelOpen: false,
    search: '',
    sort: 'time_desc',
    filterTagIds: [],
    tagFilterMode: 'and',
    selectedIds: new Set(),
    modal: null, // { type, ...data }
    lastRandomId: null,
    editorCursor: { start: 0, end: 0 },
    editorPhrasePickerOpen: false,
    topBarWarned: false,
  };

  let rootEl = null;
  let fabEl = null;
  let panelBackdropEl = null;
  let panelEl = null;
  let modalBackdropEl = null;
  let toastWrapEl = null;

  /* -------------------- Toast 提示 -------------------- */

  function showToast(msg, isError) {
    try {
      if (!toastWrapEl) return;
      const el = document.createElement('div');
      el.className = 'tth-toast' + (isError ? ' tth-toast-err' : '');
      el.textContent = String(msg || '');
      toastWrapEl.appendChild(el);
      setTimeout(() => {
        try {
          el.remove();
        } catch (e) {
          // ignore
        }
      }, 2800);
    } catch (e) {
      console.warn('[tth-theater] toast failed:', e);
    }
  }

  /* -------------------- 主题自适应检测 -------------------- */

  function syncThemeMode() {
    try {
      if (!rootEl) return;
      const bodyStyle = window.getComputedStyle(document.body);
      const bg = bodyStyle.backgroundColor || '';
      const m = bg.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
      if (m) {
        const r = Number(m[1]);
        const g = Number(m[2]);
        const b = Number(m[3]);
        const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
        rootEl.classList.toggle('tth-light', luminance > 0.62);
      }
    } catch (e) {
      // ignore
    }
  }

  /* -------------------- 筛选与排序 -------------------- */

  function getFilteredDramas() {
    const kw = uiState.search.trim().toLowerCase();
    const activeTags = uiState.filterTagIds;
    const mode = uiState.tagFilterMode;

    const list = store.dramas.filter((d) => {
      if (kw) {
        const inTitle = String(d.title || '').toLowerCase().includes(kw);
        const inContent = String(d.content || '').toLowerCase().includes(kw);
        if (!inTitle && !inContent) return false;
      }
      if (activeTags.length > 0) {
        const dTags = Array.isArray(d.tags) ? d.tags : [];
        if (mode === 'and') {
          for (let i = 0; i < activeTags.length; i += 1) {
            if (!dTags.includes(activeTags[i])) return false;
          }
        } else {
          let hit = false;
          for (let i = 0; i < activeTags.length; i += 1) {
            if (dTags.includes(activeTags[i])) {
              hit = true;
              break;
            }
          }
          if (!hit) return false;
        }
      }
      return true;
    });

    const sort = uiState.sort || store.settings.defaultSort || 'time_desc';
    list.sort((a, b) => {
      if (sort === 'time_asc') return (a.createdAt || 0) - (b.createdAt || 0);
      if (sort === 'title_asc') {
        return String(a.title || '').localeCompare(String(b.title || ''), 'zh-CN');
      }
      if (sort === 'title_desc') {
        return String(b.title || '').localeCompare(String(a.title || ''), 'zh-CN');
      }
      return (b.createdAt || 0) - (a.createdAt || 0);
    });

    return list;
  }

  function getTagMap() {
    const map = new Map();
    for (let i = 0; i < store.tags.length; i += 1) {
      map.set(store.tags[i].id, store.tags[i]);
    }
    return map;
  }

  /* -------------------- 7.1 填入酒馆输入栏（只填不发） -------------------- */

  function findTavernTextarea() {
    const selectors = [
      '#send_textarea',
      'textarea[name="text"]',
      '#chat_input',
      '#send_form textarea',
      'textarea.text_pole',
      'textarea:not([readonly]):not([disabled])',
    ];
    for (let i = 0; i < selectors.length; i += 1) {
      const nodes = document.querySelectorAll(selectors[i]);
      for (let j = 0; j < nodes.length; j += 1) {
        const el = nodes[j];
        if (!el || el.closest('#' + ROOT_ID)) continue;
        if (el.tagName !== 'TEXTAREA') continue;
        const rect = el.getBoundingClientRect();
        if (rect.width === 0 && rect.height === 0 && selectors[i] !== '#send_textarea') {
          continue;
        }
        return el;
      }
    }
    return null;
  }

  function copyTextFallback(text) {
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        navigator.clipboard.writeText(text).catch(() => {
          legacyCopy(text);
        });
        return true;
      }
      return legacyCopy(text);
    } catch (e) {
      return legacyCopy(text);
    }
  }

  function legacyCopy(text) {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      ta.style.pointerEvents = 'none';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      ta.remove();
      return ok;
    } catch (e) {
      return false;
    }
  }

  function writeToTextarea(el, value) {
    const nativeSetter = Object.getOwnPropertyDescriptor(
      window.HTMLTextAreaElement.prototype,
      'value'
    )?.set;
    if (nativeSetter) {
      nativeSetter.call(el, value);
    } else {
      el.value = value;
    }
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
    try {
      if (window.jQuery) {
        window.jQuery(el).trigger('input').trigger('change');
      }
    } catch (e) {
      // ignore
    }
    try {
      el.focus();
      el.selectionStart = value.length;
      el.selectionEnd = value.length;
    } catch (e) {
      // ignore
    }
  }

  function fillDramaToInput(drama, mode) {
    if (!drama) return;
    const text = String(drama.content || '').trim();
    const ta = findTavernTextarea();
    if (!ta) {
      copyTextFallback(text);
      showToast('未找到酒馆输入框，已将正文复制到剪贴板');
      return;
    }

    const currentVal = String(ta.value || '');
    if (!mode && currentVal.trim().length > 0) {
      openModal({
        type: 'fill-conflict',
        dramaId: drama.id,
        dramaTitle: drama.title,
        dramaContent: text,
        existingText: currentVal,
      });
      return;
    }

    let nextVal = text;
    if (mode === 'append') {
      if (currentVal.endsWith('\n\n')) {
        nextVal = currentVal + text;
      } else if (currentVal.endsWith('\n')) {
        nextVal = currentVal + '\n' + text;
      } else {
        nextVal = currentVal + '\n\n' + text;
      }
    }

    writeToTextarea(ta, nextVal);
    closeModal();
    closePanel();
    showToast(mode === 'append' ? '已追加到输入栏（未发送）' : '已填入输入栏（未发送）');
  }

  /* -------------------- 7.2 随机抽取 -------------------- */

  function openRandomDraw(isReroll) {
    const pool = getFilteredDramas();
    if (pool.length === 0) {
      showToast('当前范围没有小剧场', true);
      return;
    }

    let candidates = pool;
    if (isReroll && pool.length > 1 && uiState.lastRandomId) {
      const filtered = pool.filter((d) => d.id !== uiState.lastRandomId);
      if (filtered.length > 0) candidates = filtered;
    }

    const picked = candidates[Math.floor(Math.random() * candidates.length)];
    uiState.lastRandomId = picked.id;
    openModal({
      type: 'random-draw',
      dramaId: picked.id,
      poolSize: pool.length,
    });
  }

  /* -------------------- 7.3 批量导入解析 -------------------- */

  function parseBatchText(rawText) {
    const normalized = String(rawText || '').replace(/\r\n/g, '\n').trim();
    if (!normalized) return [];
    const blocks = normalized.split(/\n[ \t]*\n+/);
    const items = [];
    for (let i = 0; i < blocks.length; i += 1) {
      const block = blocks[i].trim();
      if (!block) continue;
      const lines = block.split('\n');
      let firstIdx = 0;
      while (firstIdx < lines.length && !lines[firstIdx].trim()) {
        firstIdx += 1;
      }
      if (firstIdx >= lines.length) continue;
      const firstLine = lines[firstIdx].trim();
      const rest = lines.slice(firstIdx + 1).join('\n').trim();
      if (rest) {
        items.push({
          tempId: genId('imp'),
          title: firstLine,
          content: rest,
        });
      } else {
        items.push({
          tempId: genId('imp'),
          title: firstLine.slice(0, 28),
          content: firstLine,
        });
      }
    }
    return items;
  }

  /* -------------------- 7.6 & 7.7 备份导出与导入 -------------------- */

  function buildBackupPayload() {
    return {
      schemaVersion: SCHEMA_VERSION,
      pluginVersion: PLUGIN_VERSION,
      exportedAt: new Date().toISOString(),
      dramas: deepClone(store.dramas),
      tags: deepClone(store.tags),
      phrases: deepClone(store.phrases),
      settings: deepClone(store.settings),
    };
  }

  function triggerBackupDownload() {
    try {
      const payload = buildBackupPayload();
      const jsonStr = JSON.stringify(payload, null, 2);
      const blob = new Blob([jsonStr], { type: 'application/json;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const now = new Date();
      const p = (n) => String(n).padStart(2, '0');
      const fileName =
        'tth-theater-backup-' +
        now.getFullYear() +
        p(now.getMonth() + 1) +
        p(now.getDate()) +
        '-' +
        p(now.getHours()) +
        p(now.getMinutes()) +
        '.json';
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName;
      a.style.display = 'none';
      document.body.appendChild(a);
      a.click();
      setTimeout(() => {
        try {
          a.remove();
          URL.revokeObjectURL(url);
        } catch (e) {
          // ignore
        }
      }, 1500);
      showToast('已触发备份文件下载（若移动端受限，可点下方复制 JSON）');
    } catch (e) {
      console.warn('[tth-theater] download failed:', e);
      showToast('下载受限，请改用“复制备份 JSON 文本”', true);
    }
  }

  function validateAndPrepareBackupImport(jsonText) {
    const parsed = safeParseJson(jsonText);
    if (!parsed || typeof parsed !== 'object') {
      showToast('备份文件格式错误：无法解析为有效 JSON', true);
      return null;
    }
    if (!Array.isArray(parsed.dramas)) {
      showToast('备份文件校验失败：缺少 dramas 字段，未改动现有数据', true);
      return null;
    }
    if (parsed.tags !== undefined && !Array.isArray(parsed.tags)) {
      showToast('备份文件校验失败：tags 字段格式无效', true);
      return null;
    }
    if (parsed.phrases !== undefined && !Array.isArray(parsed.phrases)) {
      showToast('备份文件校验失败：phrases 字段格式无效', true);
      return null;
    }

    const existingTitles = getTitleSet();
    const previewDramas = [];
    for (let i = 0; i < parsed.dramas.length; i += 1) {
      const d = parsed.dramas[i];
      if (!d || typeof d !== 'object') continue;
      const title = String(d.title || '').trim() || '未命名小剧场';
      const content = String(d.content == null ? '' : d.content);
      const isDup = existingTitles.has(title);
      previewDramas.push({
        idx: i,
        title,
        content,
        tags: Array.isArray(d.tags) ? d.tags.map(String) : [],
        createdAt: Number(d.createdAt) || Date.now(),
        updatedAt: Number(d.updatedAt) || Number(d.createdAt) || Date.now(),
        isDup,
        checked: !isDup,
      });
    }

    return {
      source: parsed,
      previewDramas,
      tags: Array.isArray(parsed.tags) ? parsed.tags : [],
      phrases: Array.isArray(parsed.phrases) ? parsed.phrases : [],
      settings: parsed.settings && typeof parsed.settings === 'object' ? parsed.settings : null,
    };
  }

  function executeBackupImport(prep) {
    // 1. 合并标签（按名称去重，并建立 oldTagId -> localTagId 映射表）
    const tagIdMap = new Map();
    const localTagByName = new Map();
    for (let i = 0; i < store.tags.length; i += 1) {
      localTagByName.set(store.tags[i].name.trim().toLowerCase(), store.tags[i]);
    }
    let addedTags = 0;
    for (let i = 0; i < prep.tags.length; i += 1) {
      const t = prep.tags[i];
      if (!t || !String(t.name || '').trim()) continue;
      const cleanName = String(t.name).trim();
      const key = cleanName.toLowerCase();
      const existing = localTagByName.get(key);
      if (existing) {
        if (t.id) tagIdMap.set(String(t.id), existing.id);
      } else {
        const newTag = {
          id: genId('tag'),
          name: cleanName,
          createdAt: Number(t.createdAt) || Date.now(),
        };
        store.tags.push(newTag);
        localTagByName.set(key, newTag);
        if (t.id) tagIdMap.set(String(t.id), newTag.id);
        addedTags += 1;
      }
    }

    // 2. 合并短语（新增不覆盖，按文本去重）
    const phraseTextSet = new Set(store.phrases.map((p) => String(p.text || '').trim()));
    let addedPhrases = 0;
    for (let i = 0; i < prep.phrases.length; i += 1) {
      const p = prep.phrases[i];
      const text = String(p?.text || '').trim();
      if (!text || phraseTextSet.has(text)) continue;
      store.phrases.push({
        id: genId('phr'),
        text: String(p.text),
        createdAt: Number(p.createdAt) || Date.now(),
      });
      phraseTextSet.add(text);
      addedPhrases += 1;
    }

    // 3. 合并小剧场（勾选的导入，同标题自动加 (1)(2)...）
    const titleSet = getTitleSet();
    const validLocalTagIds = new Set(store.tags.map((t) => t.id));
    let addedDramas = 0;
    let skippedDramas = 0;

    for (let i = 0; i < prep.previewDramas.length; i += 1) {
      const item = prep.previewDramas[i];
      if (!item.checked) {
        skippedDramas += 1;
        continue;
      }
      const finalTitle = ensureUniqueTitle(item.title, titleSet);
      titleSet.add(finalTitle);
      const mappedTags = Array.from(
        new Set(
          item.tags
            .map((oldId) => tagIdMap.get(oldId) || oldId)
            .filter((id) => validLocalTagIds.has(id))
        )
      );
      store.dramas.push({
        id: genId('drm'),
        title: finalTitle,
        content: item.content,
        tags: mappedTags,
        createdAt: item.createdAt || Date.now(),
        updatedAt: Date.now(),
      });
      addedDramas += 1;
    }

    // 4. 设置以文件为准覆盖本机
    if (prep.settings) {
      const merged = normalizeStore({
        dramas: [],
        tags: [],
        phrases: [],
        settings: prep.settings,
      }).settings;
      store.settings = merged;
      uiState.sort = store.settings.defaultSort;
      uiState.tagFilterMode = store.settings.tagFilterMode;
    }

    saveStore();
    applySettingsToDOM();
    closeModal();
    renderPanel();

    const extra = [];
    if (addedTags > 0) extra.push('标签 +' + addedTags);
    if (addedPhrases > 0) extra.push('短语 +' + addedPhrases);
    if (prep.settings) extra.push('设置已覆盖');
    showToast(
      '导入完成：新增 ' +
        addedDramas +
        ' 条、跳过 ' +
        skippedDramas +
        ' 条' +
        (extra.length ? '（' + extra.join('，') + '）' : '')
    );
  }

  /* -------------------- 入口挂载（悬浮球 + 顶栏按钮） -------------------- */

  function findTopBarContainer() {
    const selectors = [
      '#top-settings-holder',
      '#top-bar',
      '#top-bar .top-bar-right',
      '#top-settings-bar',
      '.top-bar',
    ];
    for (let i = 0; i < selectors.length; i += 1) {
      const el = document.querySelector(selectors[i]);
      if (el && !el.closest('#' + ROOT_ID)) return el;
    }
    const optBtn = document.querySelector('#options_button');
    if (optBtn && optBtn.parentElement && !optBtn.parentElement.closest('#' + ROOT_ID)) {
      return optBtn.parentElement;
    }
    return null;
  }

  function syncTopBarButton() {
    try {
      const existing = document.getElementById(TOP_BTN_ID);
      if (!store.settings.enableTopButton) {
        if (existing) existing.remove();
        return;
      }

      const container = findTopBarContainer();
      if (!container) {
        if (existing) existing.remove();
        if (!store.settings.enableFab) {
          store.settings.enableFab = true;
          saveStore();
          if (fabEl) fabEl.hidden = false;
        }
        if (!uiState.topBarWarned) {
          uiState.topBarWarned = true;
          showToast('未找到酒馆顶栏容器，已自动降级保留悬浮球入口');
        }
        return;
      }

      if (existing && existing.parentElement === container) {
        return;
      }
      if (existing) existing.remove();

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.id = TOP_BTN_ID;
      btn.className = 'tth-top-btn';
      btn.setAttribute('data-tth-action', 'toggle-panel');
      btn.setAttribute('title', '打开小剧场库');
      btn.innerHTML = ICONS.book + '<span>小剧场</span>';
      container.appendChild(btn);
    } catch (e) {
      console.warn('[tth-theater] syncTopBarButton failed:', e);
    }
  }

  function clampFabPosition(x, y) {
    if (!fabEl) return { x: 20, y: 120 };
    const w = fabEl.offsetWidth || store.settings.fabSize || 52;
    const h = fabEl.offsetHeight || store.settings.fabSize || 52;
    const maxX = Math.max(8, window.innerWidth - w - 8);
    const maxY = Math.max(8, window.innerHeight - h - 8);
    return {
      x: clamp(Math.round(x), 8, maxX),
      y: clamp(Math.round(y), 8, maxY),
    };
  }

  function applyFabPosition() {
    if (!fabEl) return;
    const size = clamp(Number(store.settings.fabSize) || 52, 40, 88);
    fabEl.style.width = size + 'px';
    fabEl.style.height = size + 'px';
    fabEl.hidden = !store.settings.enableFab;

    const saved = store.settings.fabPos;
    const defaultX = window.innerWidth - size - 18;
    const defaultY = Math.max(80, Math.round(window.innerHeight * 0.68));
    const pos = clampFabPosition(
      saved && typeof saved.x === 'number' ? saved.x : defaultX,
      saved && typeof saved.y === 'number' ? saved.y : defaultY
    );
    fabEl.style.left = pos.x + 'px';
    fabEl.style.top = pos.y + 'px';
  }

  function applySettingsToDOM() {
    if (panelEl) {
      panelEl.style.setProperty('--tth-panel-w', store.settings.panelWidth + 'px');
      panelEl.style.setProperty('--tth-panel-h', store.settings.panelHeight + 'px');
    }
    applyFabPosition();
    syncTopBarButton();
  }

  function bindFabDrag() {
    if (!fabEl) return;
    let dragging = false;
    let moved = false;
    let startX = 0;
    let startY = 0;
    let origLeft = 0;
    let origTop = 0;
    let activePointerId = null;

    fabEl.addEventListener('pointerdown', (e) => {
      try {
        if (e.button !== 0 && e.pointerType === 'mouse') return;
        dragging = true;
        moved = false;
        activePointerId = e.pointerId;
        startX = e.clientX;
        startY = e.clientY;
        const rect = fabEl.getBoundingClientRect();
        origLeft = rect.left;
        origTop = rect.top;
        if (typeof fabEl.setPointerCapture === 'function') {
          fabEl.setPointerCapture(e.pointerId);
        }
      } catch (err) {
        console.warn('[tth-theater] fab pointerdown error:', err);
      }
    });

    fabEl.addEventListener('pointermove', (e) => {
      try {
        if (!dragging || e.pointerId !== activePointerId) return;
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        if (!moved && Math.hypot(dx, dy) > 6) {
          moved = true;
          fabEl.classList.add('tth-dragging');
        }
        if (moved) {
          const pos = clampFabPosition(origLeft + dx, origTop + dy);
          fabEl.style.left = pos.x + 'px';
          fabEl.style.top = pos.y + 'px';
        }
      } catch (err) {
        console.warn('[tth-theater] fab pointermove error:', err);
      }
    });

    function finishPointer(e, isCancel) {
      try {
        if (!dragging || e.pointerId !== activePointerId) return;
        dragging = false;
        fabEl.classList.remove('tth-dragging');
        if (typeof fabEl.releasePointerCapture === 'function') {
          try {
            fabEl.releasePointerCapture(e.pointerId);
          } catch (ignore) {
            // ignore
          }
        }
        if (moved) {
          const rect = fabEl.getBoundingClientRect();
          store.settings.fabPos = clampFabPosition(rect.left, rect.top);
          saveStore();
        } else if (!isCancel) {
          togglePanel();
        }
        activePointerId = null;
      } catch (err) {
        console.warn('[tth-theater] fab pointerup error:', err);
      }
    }

    fabEl.addEventListener('pointerup', (e) => finishPointer(e, false));
    fabEl.addEventListener('pointercancel', (e) => finishPointer(e, true));
  }

  /* -------------------- 主面板开关与渲染 -------------------- */

  function openPanel() {
    uiState.panelOpen = true;
    syncThemeMode();
    if (panelBackdropEl) {
      panelBackdropEl.hidden = false;
      requestAnimationFrame(() => {
        if (panelBackdropEl) panelBackdropEl.classList.add('tth-open');
      });
    }
    renderPanel();
  }

  function closePanel() {
    uiState.panelOpen = false;
    if (panelBackdropEl) {
      panelBackdropEl.classList.remove('tth-open');
      panelBackdropEl.hidden = true;
    }
  }

  function togglePanel() {
    if (uiState.panelOpen) {
      closePanel();
    } else {
      openPanel();
    }
  }

  function renderPanel() {
    if (!panelEl) return;
    const filtered = getFilteredDramas();
    const tagMap = getTagMap();

    // 清理已经不存在的选中项
    const existSet = new Set(store.dramas.map((d) => d.id));
    uiState.selectedIds.forEach((id) => {
      if (!existSet.has(id)) uiState.selectedIds.delete(id);
    });

    const filteredIds = filtered.map((d) => d.id);
    const allFilteredSelected =
      filteredIds.length > 0 && filteredIds.every((id) => uiState.selectedIds.has(id));
    const selectedCount = uiState.selectedIds.size;

    const tagsHtml = store.tags.length
      ? store.tags
          .map((t) => {
            const active = uiState.filterTagIds.includes(t.id);
            return (
              '<button type="button" class="tth-tag-btn' +
              (active ? ' tth-active' : '') +
              '" data-tth-action="toggle-filter-tag" data-id="' +
              esc(t.id) +
              '">' +
              esc(t.name) +
              '</button>'
            );
          })
          .join('')
      : '<span class="tth-note">暂无标签，可点右侧管理新建</span>';

    const listHtml = filtered.length
      ? filtered
          .map((d) => {
            const checked = uiState.selectedIds.has(d.id);
            const itemTags = (d.tags || [])
              .map((tid) => tagMap.get(tid))
              .filter(Boolean)
              .map((t) => '<span class="tth-item-tag">' + esc(t.name) + '</span>')
              .join('');
            const snippet = String(d.content || '').trim();
            return (
              '<div class="tth-item' +
              (checked ? ' tth-selected' : '') +
              '" data-id="' +
              esc(d.id) +
              '">' +
              '<label class="tth-check-wrap" title="勾选用于批量操作">' +
              '<input type="checkbox" class="tth-checkbox" data-tth-action="toggle-select" data-id="' +
              esc(d.id) +
              '"' +
              (checked ? ' checked' : '') +
              ' />' +
              '</label>' +
              '<button type="button" class="tth-item-body" data-tth-action="fill-drama" data-id="' +
              esc(d.id) +
              '" title="点击填入酒馆输入栏（不发送）">' +
              '<div class="tth-item-head">' +
              '<span class="tth-item-title">' +
              esc(d.title) +
              '</span>' +
              (itemTags ? '<span class="tth-item-tags">' + itemTags + '</span>' : '') +
              '</div>' +
              '<div class="tth-item-snippet">' +
              esc(snippet || '（空正文）') +
              '</div>' +
              '</button>' +
              '<div class="tth-item-actions">' +
              '<button type="button" class="tth-icon-btn" data-tth-action="edit-drama" data-id="' +
              esc(d.id) +
              '" title="编辑">' +
              ICONS.edit +
              '</button>' +
              '<button type="button" class="tth-icon-btn" data-tth-action="delete-single" data-id="' +
              esc(d.id) +
              '" title="删除">' +
              ICONS.trash +
              '</button>' +
              '</div>' +
              '</div>'
            );
          })
          .join('')
      : '<div class="tth-empty">' +
        ICONS.book +
        '<div>' +
        (store.dramas.length === 0
          ? '小剧场库还是空的，点击「新建」或「批量导入」开始添加'
          : '没有符合当前搜索或标签条件的小剧场') +
        '</div>' +
        (store.dramas.length > 0 && (uiState.search || uiState.filterTagIds.length > 0)
          ? '<button type="button" class="tth-btn" data-tth-action="clear-filters">清除筛选条件</button>'
          : '') +
        '</div>';

    const sortVal = uiState.sort;
    const modeLabel = uiState.tagFilterMode === 'and' ? '同时满足' : '任意一个';

    // 保存搜索框焦点与光标位置（避免输入搜索时丢失焦点）
    const activeEl = document.activeElement;
    const wasSearchFocused = activeEl && activeEl.id === 'tth-search-input';
    const selStart = wasSearchFocused ? activeEl.selectionStart : null;
    const selEnd = wasSearchFocused ? activeEl.selectionEnd : null;

    panelEl.innerHTML =
      '<div class="tth-header">' +
      '<div class="tth-header-top">' +
      '<div class="tth-brand">' +
      ICONS.book +
      '<span>小剧场库</span>' +
      '<span class="tth-count-text">' +
      filtered.length +
      ' / ' +
      store.dramas.length +
      ' 条</span>' +
      '</div>' +
      '<div class="tth-header-actions">' +
      '<button type="button" class="tth-btn tth-btn-primary" data-tth-action="new-drama">' +
      ICONS.plus +
      '<span>新建</span></button>' +
      '<button type="button" class="tth-btn" data-tth-action="open-batch-import">' +
      ICONS.upload +
      '<span>批量导入</span></button>' +
      '<button type="button" class="tth-btn" data-tth-action="open-random">' +
      ICONS.shuffle +
      '<span>随机</span></button>' +
      '<button type="button" class="tth-btn" data-tth-action="open-phrases">' +
      ICONS.phrase +
      '<span>短语</span></button>' +
      '<button type="button" class="tth-btn" data-tth-action="open-backup">' +
      ICONS.backup +
      '<span>备份</span></button>' +
      '<button type="button" class="tth-icon-btn" data-tth-action="open-settings" title="设置">' +
      ICONS.settings +
      '</button>' +
      '<button type="button" class="tth-icon-btn" data-tth-action="close-panel" title="关闭">' +
      ICONS.close +
      '</button>' +
      '</div>' +
      '</div>' +
      '<div class="tth-toolbar">' +
      '<div class="tth-search-wrap">' +
      ICONS.search +
      '<input id="tth-search-input" type="text" class="tth-input tth-search-input" placeholder="搜索标题或正文..." value="' +
      esc(uiState.search) +
      '" />' +
      (uiState.search
        ? '<button type="button" class="tth-search-clear" data-tth-action="clear-search" title="清空搜索">' +
          ICONS.close +
          '</button>'
        : '') +
      '</div>' +
      '<select id="tth-sort-select" class="tth-select" aria-label="排序方式">' +
      '<option value="time_desc"' +
      (sortVal === 'time_desc' ? ' selected' : '') +
      '>导入时间 倒序</option>' +
      '<option value="time_asc"' +
      (sortVal === 'time_asc' ? ' selected' : '') +
      '>导入时间 正序</option>' +
      '<option value="title_asc"' +
      (sortVal === 'title_asc' ? ' selected' : '') +
      '>标题 A → Z</option>' +
      '<option value="title_desc"' +
      (sortVal === 'title_desc' ? ' selected' : '') +
      '>标题 Z → A</option>' +
      '</select>' +
      '</div>' +
      '</div>' +
      '<div class="tth-tag-bar">' +
      '<div class="tth-tag-list">' +
      tagsHtml +
      '</div>' +
      '<button type="button" class="tth-mode-toggle" data-tth-action="toggle-tag-mode" title="切换多标签匹配逻辑">' +
      ICONS.filter +
      '<span>' +
      modeLabel +
      '</span></button>' +
      '<button type="button" class="tth-btn" data-tth-action="open-tags" title="管理标签">' +
      ICONS.tag +
      '<span>标签</span></button>' +
      '</div>' +
      '<div class="tth-list-meta">' +
      '<div class="tth-list-meta-left">' +
      '<label class="tth-switch">' +
      '<input type="checkbox" data-tth-action="toggle-select-all"' +
      (allFilteredSelected ? ' checked' : '') +
      (filtered.length === 0 ? ' disabled' : '') +
      ' />' +
      '<span>全选当前列表</span>' +
      '</label>' +
      (uiState.filterTagIds.length > 0
        ? '<button type="button" class="tth-btn tth-btn-ghost" data-tth-action="clear-tag-filters">清空已选标签 (' +
          uiState.filterTagIds.length +
          ')</button>'
        : '') +
      '</div>' +
      '<span>点击条目正文直接填入输入栏（不发送）</span>' +
      '</div>' +
      '<div class="tth-list">' +
      listHtml +
      '</div>' +
      '<div class="tth-batch-bar"' +
      (selectedCount === 0 ? ' hidden' : '') +
      '>' +
      '<span>已选 <strong>' +
      selectedCount +
      '</strong> 条</span>' +
      '<div class="tth-batch-actions">' +
      '<button type="button" class="tth-btn" data-tth-action="open-batch-tag">' +
      ICONS.tag +
      '<span>批量打标签</span></button>' +
      '<button type="button" class="tth-btn" data-tth-action="open-batch-phrase">' +
      ICONS.phrase +
      '<span>批量插短语</span></button>' +
      '<button type="button" class="tth-btn tth-btn-danger" data-tth-action="open-batch-delete">' +
      ICONS.trash +
      '<span>' +
      (uiState.filterTagIds.length > 0 ? '摘标 / 删除' : '批量删除') +
      '</span></button>' +
      '<button type="button" class="tth-btn tth-btn-ghost" data-tth-action="clear-selection">取消选择</button>' +
      '</div>' +
      '</div>' +
      '<div class="tth-footer">' +
      '<span>小剧场库 v' +
      esc(PLUGIN_VERSION) +
      '</span>' +
      '<span>全局共享 · 双重本地存储</span>' +
      '</div>';

    if (wasSearchFocused) {
      const nextInput = document.getElementById('tth-search-input');
      if (nextInput) {
        nextInput.focus();
        try {
          if (selStart !== null && selEnd !== null) {
            nextInput.setSelectionRange(selStart, selEnd);
          }
        } catch (ignore) {
          // ignore
        }
      }
    }
  }

  /* -------------------- 统一弹窗壳渲染 -------------------- */

  function openModal(modalData) {
    uiState.modal = modalData;
    uiState.editorPhrasePickerOpen = false;
    syncThemeMode();
    if (modalBackdropEl) {
      modalBackdropEl.hidden = false;
    }
    renderModal();
  }

  function closeModal() {
    uiState.modal = null;
    uiState.editorPhrasePickerOpen = false;
    if (modalBackdropEl) {
      modalBackdropEl.hidden = true;
      modalBackdropEl.innerHTML = '';
    }
  }

  function renderModal() {
    if (!modalBackdropEl || !uiState.modal) return;
    const m = uiState.modal;
    let title = '';
    let wide = false;
    let bodyHtml = '';
    let footerHtml = '';

    if (m.type === 'drama-editor') {
      wide = true;
      title = m.dramaId ? '编辑小剧场' : '新建小剧场';
      const selectedTagSet = new Set(m.tags || []);
      const tagButtons = store.tags.length
        ? store.tags
            .map((t) => {
              const on = selectedTagSet.has(t.id);
              return (
                '<button type="button" class="tth-tag-btn' +
                (on ? ' tth-active' : '') +
                '" data-tth-action="editor-toggle-tag" data-id="' +
                esc(t.id) +
                '">' +
                esc(t.name) +
                '</button>'
              );
            })
            .join('')
        : '<span class="tth-note">暂无标签，可在下方新建</span>';

      const phrasePickerHtml = uiState.editorPhrasePickerOpen
        ? '<div class="tth-phrase-picker">' +
          (store.phrases.length
            ? store.phrases
                .map(
                  (p) =>
                    '<button type="button" class="tth-phrase-pick-item" data-tth-action="editor-insert-phrase" data-id="' +
                    esc(p.id) +
                    '" title="' +
                    esc(p.text) +
                    '">' +
                    esc(p.text) +
                    '</button>'
                )
                .join('')
            : '<div class="tth-note">短语库为空，请先到「短语」中添加</div>') +
          '</div>'
        : '';

      bodyHtml =
        '<div class="tth-field">' +
        '<div class="tth-label-row"><label for="tth-ed-title">标题（全库唯一，重名将自动加序号）</label></div>' +
        '<input id="tth-ed-title" type="text" class="tth-input" placeholder="输入小剧场标题" value="' +
        esc(m.title || '') +
        '" />' +
        '</div>' +
        '<div class="tth-field">' +
        '<div class="tth-label-row">' +
        '<label for="tth-ed-content">正文</label>' +
        '<button type="button" class="tth-btn" data-tth-action="toggle-editor-phrases">' +
        ICONS.phrase +
        '<span>插入短语（光标处）</span></button>' +
        '</div>' +
        phrasePickerHtml +
        '<textarea id="tth-ed-content" class="tth-textarea" rows="8" placeholder="输入小剧场正文，填入输入栏时会保留中间换行与格式...">' +
        esc(m.content || '') +
        '</textarea>' +
        '</div>' +
        '<div class="tth-field">' +
        '<div class="tth-label-row"><span>标签（可多选）</span></div>' +
        '<div class="tth-row">' +
        tagButtons +
        '</div>' +
        '<div class="tth-row" style="margin-top:4px;">' +
        '<input id="tth-ed-new-tag" type="text" class="tth-input" style="flex:1 1 160px;" placeholder="快速新建标签..." />' +
        '<button type="button" class="tth-btn" data-tth-action="editor-add-tag">' +
        ICONS.plus +
        '<span>新建标签</span></button>' +
        '</div>' +
        '</div>';

      footerHtml =
        '<button type="button" class="tth-btn" data-tth-action="close-modal">取消</button>' +
        '<button type="button" class="tth-btn tth-btn-primary" data-tth-action="save-drama">' +
        ICONS.check +
        '<span>保存</span></button>';
    } else if (m.type === 'batch-import') {
      wide = true;
      title = m.step === 'preview' ? '批量导入预览（' + m.items.length + ' 条）' : '批量导入小剧场';
      const unifiedTagSet = new Set(m.unifiedTags || []);
      const tagButtons = store.tags.length
        ? store.tags
            .map((t) => {
              const on = unifiedTagSet.has(t.id);
              return (
                '<button type="button" class="tth-tag-btn' +
                (on ? ' tth-active' : '') +
                '" data-tth-action="batch-imp-toggle-tag" data-id="' +
                esc(t.id) +
                '">' +
                esc(t.name) +
                '</button>'
              );
            })
            .join('')
        : '<span class="tth-note">暂无可选标签</span>';

      if (m.step !== 'preview') {
        bodyHtml =
          '<div class="tth-note">规则：按空行（两个换行，中间可含空格）切条；每条第一行为标题，其余为正文。下一步预览支持将误切的长文「合并到上一条」。</div>' +
          '<div class="tth-field">' +
          '<div class="tth-label-row"><span>统一标签（可选，作用于本次全部导入条目）</span></div>' +
          '<div class="tth-row">' +
          tagButtons +
          '</div>' +
          '</div>' +
          '<div class="tth-field">' +
          '<div class="tth-label-row"><label for="tth-batch-raw">粘贴待导入文本</label></div>' +
          '<textarea id="tth-batch-raw" class="tth-textarea" rows="10" placeholder="标题一&#10;正文第一段...&#10;&#10;标题二&#10;正文第二段...">' +
          esc(m.rawText || '') +
          '</textarea>' +
          '</div>';
        footerHtml =
          '<button type="button" class="tth-btn" data-tth-action="close-modal">取消</button>' +
          '<button type="button" class="tth-btn tth-btn-primary" data-tth-action="batch-imp-parse">解析预览</button>';
      } else {
        const runningTitles = getTitleSet();
        const cardsHtml = m.items
          .map((item, idx) => {
            const rawT = String(item.title || '').trim() || '未命名小剧场';
            const resolved = ensureUniqueTitle(rawT, runningTitles);
            runningTitles.add(resolved);
            const renamedNote =
              resolved !== rawT
                ? '<span class="tth-dup-mark">重名将自动改为：' + esc(resolved) + '</span>'
                : '';
            const previewSnippet =
              item.content.length > 110 ? item.content.slice(0, 110) + '...' : item.content;
            return (
              '<div class="tth-sub-card">' +
              '<div class="tth-between">' +
              '<span class="tth-note">#' +
              (idx + 1) +
              ' · ' +
              item.content.length +
              ' 字</span>' +
              '<div class="tth-row">' +
              (idx > 0
                ? '<button type="button" class="tth-btn" data-tth-action="batch-imp-merge" data-index="' +
                  idx +
                  '">' +
                  ICONS.mergeUp +
                  '<span>合并到上一条</span></button>'
                : '') +
              '<button type="button" class="tth-btn tth-btn-danger" data-tth-action="batch-imp-remove" data-index="' +
              idx +
              '">' +
              ICONS.trash +
              '<span>删除</span></button>' +
              '</div>' +
              '</div>' +
              '<input type="text" class="tth-input" data-tth-batch-title="' +
              idx +
              '" value="' +
              esc(item.title) +
              '" />' +
              renamedNote +
              '<div class="tth-note" style="white-space:pre-wrap;">' +
              esc(previewSnippet) +
              '</div>' +
              '</div>'
            );
          })
          .join('');

        bodyHtml =
          '<div class="tth-field">' +
          '<div class="tth-label-row"><span>统一标签</span></div>' +
          '<div class="tth-row">' +
          tagButtons +
          '</div>' +
          '</div>' +
          '<div class="tth-sub-list">' +
          (cardsHtml || '<div class="tth-note">已清空全部条目</div>') +
          '</div>';

        footerHtml =
          '<button type="button" class="tth-btn" data-tth-action="batch-imp-back">返回修改文本</button>' +
          '<button type="button" class="tth-btn tth-btn-primary" data-tth-action="batch-imp-confirm"' +
          (m.items.length === 0 ? ' disabled' : '') +
          '>' +
          ICONS.check +
          '<span>确认导入（' +
          m.items.length +
          ' 条）</span></button>';
      }
    } else if (m.type === 'random-draw') {
      const drama = store.dramas.find((d) => d.id === m.dramaId);
      title = '随机抽取小剧场';
      if (!drama) {
        bodyHtml = '<div class="tth-note">条目已不存在</div>';
        footerHtml =
          '<button type="button" class="tth-btn" data-tth-action="close-modal">关闭</button>';
      } else {
        const tagMap = getTagMap();
        const tagBadges = (drama.tags || [])
          .map((id) => tagMap.get(id))
          .filter(Boolean)
          .map((t) => '<span class="tth-item-tag">' + esc(t.name) + '</span>')
          .join('');
        const full = String(drama.content || '').trim();
        const preview = full.length > 180 ? full.slice(0, 180) + '……' : full;

        bodyHtml =
          '<div class="tth-between">' +
          '<strong style="font-size:15px;">' +
          esc(drama.title) +
          '</strong>' +
          '<span class="tth-note">候选池 ' +
          m.poolSize +
          ' 条</span>' +
          '</div>' +
          (tagBadges ? '<div class="tth-row">' + tagBadges + '</div>' : '') +
          '<div class="tth-preview-box">' +
          esc(preview || '（空正文）') +
          '</div>' +
          '<div class="tth-note">全文共 ' +
          full.length +
          ' 字。点确认仅填入输入栏，不会自动发送。</div>';

        footerHtml =
          '<button type="button" class="tth-btn" data-tth-action="close-modal">' +
          ICONS.close +
          '<span>关闭</span></button>' +
          '<button type="button" class="tth-btn" data-tth-action="random-reroll">' +
          ICONS.refresh +
          '<span>重新抽取</span></button>' +
          '<button type="button" class="tth-btn tth-btn-primary" data-tth-action="random-accept" data-id="' +
          esc(drama.id) +
          '">' +
          ICONS.check +
          '<span>填入输入栏</span></button>';
      }
    } else if (m.type === 'fill-conflict') {
      title = '输入栏已有内容';
      const existingSnippet =
        m.existingText.length > 120 ? m.existingText.slice(0, 120) + '……' : m.existingText;
      bodyHtml =
        '<div class="tth-note">准备填入《' +
        esc(m.dramaTitle) +
        '》，但酒馆输入栏当前已有文字：</div>' +
        '<div class="tth-preview-box">' +
        esc(existingSnippet) +
        '</div>' +
        '<div class="tth-note">请选择处理方式（均只填入、不发送）：</div>';
      footerHtml =
        '<button type="button" class="tth-btn" data-tth-action="close-modal">取消</button>' +
        '<button type="button" class="tth-btn" data-tth-action="fill-confirm-append" data-id="' +
        esc(m.dramaId) +
        '">追加到末尾</button>' +
        '<button type="button" class="tth-btn tth-btn-primary" data-tth-action="fill-confirm-overwrite" data-id="' +
        esc(m.dramaId) +
        '">覆盖原内容</button>';
    } else if (m.type === 'delete-single') {
      title = '确认删除小剧场';
      bodyHtml =
        '<div class="tth-note">确定永久删除《<strong>' +
        esc(m.dramaTitle) +
        '</strong>》吗？此操作无法撤销。</div>';
      footerHtml =
        '<button type="button" class="tth-btn" data-tth-action="close-modal">取消</button>' +
        '<button type="button" class="tth-btn tth-btn-danger-solid" data-tth-action="confirm-delete-single" data-id="' +
        esc(m.dramaId) +
        '">' +
        ICONS.trash +
        '<span>确认删除</span></button>';
    } else if (m.type === 'batch-delete') {
      const count = m.ids.length;
      const tagMap = getTagMap();
      const filterNames = (m.filterTagIds || [])
        .map((id) => tagMap.get(id)?.name)
        .filter(Boolean);

      if (m.confirmHardDelete) {
        title = '二次确认：永久删除';
        bodyHtml =
          '<div class="tth-note">即将从库中<strong>永久删除 ' +
          count +
          ' 条小剧场</strong>，删除后不可恢复。确定继续吗？</div>';
        footerHtml =
          '<button type="button" class="tth-btn" data-tth-action="close-modal">取消</button>' +
          '<button type="button" class="tth-btn tth-btn-danger-solid" data-tth-action="confirm-batch-hard-delete">' +
          ICONS.trash +
          '<span>确认永久删除（' +
          count +
          ' 条）</span></button>';
      } else if (filterNames.length > 0) {
        title = '按标签批量处理（已选 ' + count + ' 条）';
        bodyHtml =
          '<div class="tth-note">当前正在按标签「<strong>' +
          esc(filterNames.join('、')) +
          '</strong>」筛选。请选择处理方式：</div>' +
          '<div class="tth-sub-card">' +
          '<strong>1. 仅摘掉当前筛选标签</strong>' +
          '<span class="tth-note">从这 ' +
          count +
          ' 条小剧场中移除上述标签，小剧场条目本身仍然保留在库里。</span>' +
          '</div>' +
          '<div class="tth-sub-card">' +
          '<strong>2. 真正删除这些小剧场</strong>' +
          '<span class="tth-note">从库中彻底删除这 ' +
          count +
          ' 条小剧场（下一步仍需二次确认）。</span>' +
          '</div>';
        footerHtml =
          '<button type="button" class="tth-btn" data-tth-action="close-modal">取消</button>' +
          '<button type="button" class="tth-btn tth-btn-primary" data-tth-action="confirm-batch-strip-tags">仅摘掉该标签</button>' +
          '<button type="button" class="tth-btn tth-btn-danger" data-tth-action="ask-batch-hard-delete">真正删除条目</button>';
      } else {
        title = '批量删除确认';
        bodyHtml =
          '<div class="tth-note">确定从库中永久删除已选的 <strong>' +
          count +
          ' 条小剧场</strong>吗？此操作无法撤销。</div>';
        footerHtml =
          '<button type="button" class="tth-btn" data-tth-action="close-modal">取消</button>' +
          '<button type="button" class="tth-btn tth-btn-danger-solid" data-tth-action="confirm-batch-hard-delete">' +
          ICONS.trash +
          '<span>确认删除（' +
          count +
          ' 条）</span></button>';
      }
    } else if (m.type === 'tag-manager') {
      title = '标签库管理';
      const rowsHtml = store.tags.length
        ? store.tags
            .map((t) => {
              const refCount = store.dramas.filter((d) => (d.tags || []).includes(t.id)).length;
              return (
                '<div class="tth-sub-card">' +
                '<div class="tth-row">' +
                '<input type="text" class="tth-input" style="flex:1 1 160px;" data-tth-tag-rename="' +
                esc(t.id) +
                '" value="' +
                esc(t.name) +
                '" />' +
                '<span class="tth-note" style="min-width:52px;text-align:right;">' +
                refCount +
                ' 条</span>' +
                '<button type="button" class="tth-btn" data-tth-action="save-tag-rename" data-id="' +
                esc(t.id) +
                '">保存</button>' +
                '<button type="button" class="tth-btn tth-btn-danger" data-tth-action="delete-tag" data-id="' +
                esc(t.id) +
                '">' +
                ICONS.trash +
                '</button>' +
                '</div>' +
                '</div>'
              );
            })
            .join('')
        : '<div class="tth-note">暂无标签</div>';

      bodyHtml =
        '<div class="tth-note">删除标签只会移除关联关系，不会删除任何小剧场条目。</div>' +
        '<div class="tth-row">' +
        '<input id="tth-new-tag-input" type="text" class="tth-input" style="flex:1 1 180px;" placeholder="输入新标签名称..." />' +
        '<button type="button" class="tth-btn tth-btn-primary" data-tth-action="add-tag-in-manager">' +
        ICONS.plus +
        '<span>新增标签</span></button>' +
        '</div>' +
        '<div class="tth-sub-list">' +
        rowsHtml +
        '</div>';
      footerHtml =
        '<button type="button" class="tth-btn" data-tth-action="close-modal">完成</button>';
    } else if (m.type === 'batch-tag') {
      title = '批量打标签（已选 ' + m.ids.length + ' 条）';
      const opts = store.tags
        .map(
          (t) =>
            '<option value="' +
            esc(t.id) +
            '"' +
            (m.selectedTagId === t.id ? ' selected' : '') +
            '>' +
            esc(t.name) +
            '</option>'
        )
        .join('');
      bodyHtml =
        '<div class="tth-note">将为已选条目补上指定标签（已有该标签的条目会自动跳过）。</div>' +
        (store.tags.length
          ? '<div class="tth-field">' +
            '<div class="tth-label-row"><label for="tth-batch-tag-select">选择标签</label></div>' +
            '<select id="tth-batch-tag-select" class="tth-select" style="width:100%;">' +
            opts +
            '</select>' +
            '</div>'
          : '<div class="tth-note">当前还没有标签，请在下方直接新建一个：</div>') +
        '<div class="tth-row">' +
        '<input id="tth-batch-new-tag" type="text" class="tth-input" style="flex:1 1 180px;" placeholder="或直接新建标签..." />' +
        '<button type="button" class="tth-btn" data-tth-action="batch-tag-create">' +
        ICONS.plus +
        '<span>新建</span></button>' +
        '</div>';
      footerHtml =
        '<button type="button" class="tth-btn" data-tth-action="close-modal">取消</button>' +
        '<button type="button" class="tth-btn tth-btn-primary" data-tth-action="confirm-batch-tag"' +
        (store.tags.length === 0 ? ' disabled' : '') +
        '>' +
        ICONS.check +
        '<span>确认打标签</span></button>';
    } else if (m.type === 'phrase-manager') {
      wide = true;
      title = '快捷短语库';
      const listHtml = store.phrases.length
        ? store.phrases
            .map(
              (p) =>
                '<div class="tth-sub-card">' +
                '<textarea class="tth-textarea" style="min-height:64px;" data-tth-phrase-edit="' +
                esc(p.id) +
                '">' +
                esc(p.text) +
                '</textarea>' +
                '<div class="tth-between">' +
                '<span class="tth-note">' +
                formatTimeStamp(p.createdAt) +
                '</span>' +
                '<div class="tth-row">' +
                '<button type="button" class="tth-btn" data-tth-action="save-phrase-edit" data-id="' +
                esc(p.id) +
                '">保存修改</button>' +
                '<button type="button" class="tth-btn tth-btn-danger" data-tth-action="delete-phrase" data-id="' +
                esc(p.id) +
                '">' +
                ICONS.trash +
                '<span>删除</span></button>' +
                '</div>' +
                '</div>' +
                '</div>'
            )
            .join('')
        : '<div class="tth-note">暂无快捷短语，可在上方添加常用前缀、后缀或格式指令。</div>';

      bodyHtml =
        '<div class="tth-field">' +
        '<div class="tth-label-row"><label for="tth-new-phrase-input">新增快捷短语</label></div>' +
        '<textarea id="tth-new-phrase-input" class="tth-textarea" style="min-height:70px;" placeholder="例如：[小剧场模式：请根据以下情境展开描写，不要跳步]"></textarea>' +
        '<div style="display:flex;justify-content:flex-end;">' +
        '<button type="button" class="tth-btn tth-btn-primary" data-tth-action="add-phrase">' +
        ICONS.plus +
        '<span>添加到短语库</span></button>' +
        '</div>' +
        '</div>' +
        '<div class="tth-divider"></div>' +
        '<div class="tth-sub-list">' +
        listHtml +
        '</div>';
      footerHtml =
        '<button type="button" class="tth-btn" data-tth-action="close-modal">完成</button>';
    } else if (m.type === 'batch-phrase') {
      wide = true;
      title = '批量插入短语（已选 ' + m.ids.length + ' 条）';
      const chosenPhrase =
        store.phrases.find((p) => p.id === m.phraseId) || store.phrases[0] || null;
      const phraseOpts = store.phrases
        .map((p) => {
          const label = p.text.length > 42 ? p.text.slice(0, 42) + '...' : p.text;
          return (
            '<option value="' +
            esc(p.id) +
            '"' +
            (chosenPhrase && chosenPhrase.id === p.id ? ' selected' : '') +
            '>' +
            esc(label) +
            '</option>'
          );
        })
        .join('');

      const sep = m.separator === 'none' ? '' : m.separator === 'blank' ? '\n\n' : '\n';
      const previewSamples = chosenPhrase
        ? m.ids
            .slice(0, 3)
            .map((id) => store.dramas.find((d) => d.id === id))
            .filter(Boolean)
            .map((d) => {
              const nextContent =
                m.position === 'head'
                  ? chosenPhrase.text + sep + d.content
                  : d.content + sep + chosenPhrase.text;
              const shortPreview =
                nextContent.length > 160 ? nextContent.slice(0, 160) + '……' : nextContent;
              return (
                '<div class="tth-sub-card">' +
                '<strong>' +
                esc(d.title) +
                '</strong>' +
                '<div class="tth-note" style="white-space:pre-wrap;">' +
                esc(shortPreview) +
                '</div>' +
                '</div>'
              );
            })
            .join('')
        : '<div class="tth-note">短语库为空，请先新建短语</div>';

      bodyHtml =
        '<div class="tth-field">' +
        '<div class="tth-label-row"><label for="tth-bp-phrase">选择短语</label></div>' +
        '<select id="tth-bp-phrase" class="tth-select" style="width:100%;">' +
        (phraseOpts || '<option value="">（短语库为空）</option>') +
        '</select>' +
        '</div>' +
        '<div class="tth-row">' +
        '<div class="tth-field" style="flex:1 1 160px;">' +
        '<div class="tth-label-row"><label for="tth-bp-pos">插入位置</label></div>' +
        '<select id="tth-bp-pos" class="tth-select" style="width:100%;">' +
        '<option value="head"' +
        (m.position === 'head' ? ' selected' : '') +
        '>插到正文头部</option>' +
        '<option value="tail"' +
        (m.position === 'tail' ? ' selected' : '') +
        '>插到正文尾部</option>' +
        '</select>' +
        '</div>' +
        '<div class="tth-field" style="flex:1 1 160px;">' +
        '<div class="tth-label-row"><label for="tth-bp-sep">连接方式</label></div>' +
        '<select id="tth-bp-sep" class="tth-select" style="width:100%;">' +
        '<option value="newline"' +
        (m.separator === 'newline' ? ' selected' : '') +
        '>单换行连接</option>' +
        '<option value="blank"' +
        (m.separator === 'blank' ? ' selected' : '') +
        '>空行连接</option>' +
        '<option value="none"' +
        (m.separator === 'none' ? ' selected' : '') +
        '>直接拼接</option>' +
        '</select>' +
        '</div>' +
        '</div>' +
        '<div class="tth-field">' +
        '<div class="tth-label-row"><span>效果预览（前 ' +
        Math.min(3, m.ids.length) +
        ' 条，共影响 ' +
        m.ids.length +
        ' 条）</span></div>' +
        '<div class="tth-sub-list">' +
        previewSamples +
        '</div>' +
        '</div>';

      footerHtml =
        '<button type="button" class="tth-btn" data-tth-action="close-modal">取消</button>' +
        '<button type="button" class="tth-btn tth-btn-primary" data-tth-action="confirm-batch-phrase"' +
        (!chosenPhrase ? ' disabled' : '') +
        '>' +
        ICONS.check +
        '<span>确认批量插入</span></button>';
    } else if (m.type === 'backup') {
      wide = true;
      if (m.step === 'preview' && m.prep) {
        const prep = m.prep;
        const dupCount = prep.previewDramas.filter((d) => d.isDup).length;
        const checkedCount = prep.previewDramas.filter((d) => d.checked).length;
        title = '备份导入预览';

        const listHtml = prep.previewDramas.length
          ? prep.previewDramas
              .map(
                (item, idx) =>
                  '<div class="tth-sub-card' +
                  (item.isDup ? ' tth-dup' : '') +
                  '">' +
                  '<div class="tth-between">' +
                  '<label class="tth-switch" style="flex:1 1 auto;min-width:0;">' +
                  '<input type="checkbox" data-tth-action="backup-toggle-item" data-index="' +
                  idx +
                  '"' +
                  (item.checked ? ' checked' : '') +
                  ' />' +
                  '<span style="font-weight:600;word-break:break-word;">' +
                  esc(item.title) +
                  '</span>' +
                  '</label>' +
                  (item.isDup
                    ? '<span class="tth-dup-mark">同标题重复（勾选将自动加序号）</span>'
                    : '<span class="tth-note">新增</span>') +
                  '</div>' +
                  '<div class="tth-note">' +
                  esc(
                    item.content.length > 90
                      ? item.content.slice(0, 90) + '...'
                      : item.content
                  ) +
                  '</div>' +
                  '</div>'
              )
              .join('')
          : '<div class="tth-note">备份文件中没有小剧场条目</div>';

        bodyHtml =
          '<div class="tth-note">' +
          '共解析 <strong>' +
          prep.previewDramas.length +
          '</strong> 条小剧场（其中同标题重复 <strong>' +
          dupCount +
          '</strong> 条，已标红并默认不勾）；标签 ' +
          prep.tags.length +
          ' 个、短语 ' +
          prep.phrases.length +
          ' 条（均为新增合并）。<strong>导入后本机设置将以备份文件为准覆盖。</strong>' +
          '</div>' +
          '<div class="tth-row">' +
          '<button type="button" class="tth-btn" data-tth-action="backup-select-nondup">仅勾非重复项</button>' +
          '<button type="button" class="tth-btn" data-tth-action="backup-select-all">全选全部</button>' +
          '<button type="button" class="tth-btn" data-tth-action="backup-select-none">全部不勾</button>' +
          '</div>' +
          '<div class="tth-sub-list">' +
          listHtml +
          '</div>';

        footerHtml =
          '<button type="button" class="tth-btn" data-tth-action="backup-back">返回</button>' +
          '<button type="button" class="tth-btn tth-btn-primary" data-tth-action="backup-confirm-import">' +
          ICONS.check +
          '<span>确认导入（已选 ' +
          checkedCount +
          ' 条）</span></button>';
      } else {
        title = 'JSON 备份与还原';
        bodyHtml =
          '<div class="tth-sub-card">' +
          '<strong>导出整套备份</strong>' +
          '<span class="tth-note">包含当前全部小剧场（' +
          store.dramas.length +
          ' 条）、标签（' +
          store.tags.length +
          ' 个）、快捷短语（' +
          store.phrases.length +
          ' 条）与插件设置。</span>' +
          '<div class="tth-row">' +
          '<button type="button" class="tth-btn tth-btn-primary" data-tth-action="backup-download">' +
          ICONS.download +
          '<span>导出 .json 文件</span></button>' +
          '<button type="button" class="tth-btn" data-tth-action="backup-copy-json">' +
          ICONS.copy +
          '<span>复制 JSON 文本（移动端备选）</span></button>' +
          '</div>' +
          '</div>' +
          '<div class="tth-sub-card">' +
          '<strong>导入备份文件</strong>' +
          '<span class="tth-note">先校验再预览：同标题项标红默认不勾，勾选后自动加 (1)；小剧场/标签/短语仅新增不覆盖；设置以文件为准覆盖本机。</span>' +
          '<div class="tth-row">' +
          '<label class="tth-btn tth-btn-primary" style="cursor:pointer;">' +
          ICONS.upload +
          '<span>选择 .json 文件</span>' +
          '<input id="tth-backup-file-input" type="file" accept=".json,application/json" style="display:none;" />' +
          '</label>' +
          '</div>' +
          '<div class="tth-divider"></div>' +
          '<div class="tth-field">' +
          '<div class="tth-label-row"><label for="tth-backup-paste">或者直接粘贴备份 JSON 文本（文件选择受限时使用）</label></div>' +
          '<textarea id="tth-backup-paste" class="tth-textarea" style="min-height:90px;" placeholder="粘贴完整备份 JSON 内容..."></textarea>' +
          '<div style="display:flex;justify-content:flex-end;">' +
          '<button type="button" class="tth-btn" data-tth-action="backup-parse-paste">解析粘贴的 JSON</button>' +
          '</div>' +
          '</div>' +
          '</div>';
        footerHtml =
          '<button type="button" class="tth-btn" data-tth-action="close-modal">关闭</button>';
      }
    } else if (m.type === 'settings') {
      wide = true;
      title = '插件设置';
      const s = store.settings;
      const changelogHtml = CHANGELOG.map(
        (entry) =>
          '<div class="tth-sub-card">' +
          '<div class="tth-between"><strong>v' +
          esc(entry.version) +
          '</strong><span class="tth-note">' +
          esc(entry.date) +
          '</span></div>' +
          '<ul style="margin:4px 0 0 18px;padding:0;font-size:12px;color:var(--tth-muted);">' +
          entry.items.map((it) => '<li>' + esc(it) + '</li>').join('') +
          '</ul>' +
          '</div>'
      ).join('');

      bodyHtml =
        '<div class="tth-sub-card">' +
        '<strong>入口开关</strong>' +
        '<div class="tth-row" style="gap:16px;">' +
        '<label class="tth-switch"><input id="tth-set-fab" type="checkbox"' +
        (s.enableFab ? ' checked' : '') +
        ' /><span>显示悬浮球</span></label>' +
        '<label class="tth-switch"><input id="tth-set-top" type="checkbox"' +
        (s.enableTopButton ? ' checked' : '') +
        ' /><span>显示顶栏按钮</span></label>' +
        '</div>' +
        '<span class="tth-note">悬浮球支持拖拽移动与位置记忆；若找不到酒馆顶栏容器，将自动降级保留悬浮球。</span>' +
        '</div>' +
        '<div class="tth-sub-card">' +
        '<strong>尺寸调节</strong>' +
        '<div class="tth-field">' +
        '<div class="tth-label-row"><span>悬浮球大小</span><span id="tth-val-fab" class="tth-range-val">' +
        s.fabSize +
        'px</span></div>' +
        '<div class="tth-range-row"><input id="tth-set-fab-size" type="range" min="40" max="88" step="2" value="' +
        s.fabSize +
        '" /></div>' +
        '</div>' +
        '<div class="tth-field">' +
        '<div class="tth-label-row"><span>主面板宽度</span><span id="tth-val-pw" class="tth-range-val">' +
        s.panelWidth +
        'px</span></div>' +
        '<div class="tth-range-row"><input id="tth-set-pw" type="range" min="360" max="960" step="10" value="' +
        s.panelWidth +
        '" /></div>' +
        '</div>' +
        '<div class="tth-field">' +
        '<div class="tth-label-row"><span>主面板高度</span><span id="tth-val-ph" class="tth-range-val">' +
        s.panelHeight +
        'px</span></div>' +
        '<div class="tth-range-row"><input id="tth-set-ph" type="range" min="400" max="880" step="10" value="' +
        s.panelHeight +
        '" /></div>' +
        '</div>' +
        '</div>' +
        '<div class="tth-sub-card">' +
        '<strong>默认浏览行为</strong>' +
        '<div class="tth-row">' +
        '<div class="tth-field" style="flex:1 1 160px;">' +
        '<div class="tth-label-row"><label for="tth-set-sort">默认排序</label></div>' +
        '<select id="tth-set-sort" class="tth-select" style="width:100%;">' +
        '<option value="time_desc"' +
        (s.defaultSort === 'time_desc' ? ' selected' : '') +
        '>导入时间 倒序</option>' +
        '<option value="time_asc"' +
        (s.defaultSort === 'time_asc' ? ' selected' : '') +
        '>导入时间 正序</option>' +
        '<option value="title_asc"' +
        (s.defaultSort === 'title_asc' ? ' selected' : '') +
        '>标题 A → Z</option>' +
        '<option value="title_desc"' +
        (s.defaultSort === 'title_desc' ? ' selected' : '') +
        '>标题 Z → A</option>' +
        '</select>' +
        '</div>' +
        '<div class="tth-field" style="flex:1 1 160px;">' +
        '<div class="tth-label-row"><label for="tth-set-tagmode">默认标签筛选模式</label></div>' +
        '<select id="tth-set-tagmode" class="tth-select" style="width:100%;">' +
        '<option value="and"' +
        (s.tagFilterMode === 'and' ? ' selected' : '') +
        '>同时满足 (AND)</option>' +
        '<option value="or"' +
        (s.tagFilterMode === 'or' ? ' selected' : '') +
        '>任意一个 (OR)</option>' +
        '</select>' +
        '</div>' +
        '</div>' +
        '</div>' +
        '<details>' +
        '<summary style="cursor:pointer;font-size:12.5px;color:var(--tth-muted);">版本与更新日志（当前 v' +
        esc(PLUGIN_VERSION) +
        '）</summary>' +
        '<div class="tth-sub-list" style="margin-top:8px;">' +
        changelogHtml +
        '</div>' +
        '</details>';

      footerHtml =
        '<button type="button" class="tth-btn tth-btn-danger" data-tth-action="reset-settings">恢复默认设置</button>' +
        '<div style="flex:1 1 auto;"></div>' +
        '<button type="button" class="tth-btn" data-tth-action="close-modal">关闭</button>' +
        '<button type="button" class="tth-btn tth-btn-primary" data-tth-action="save-settings">' +
        ICONS.check +
        '<span>保存设置</span></button>';
    } else if (m.type === 'data-recovery') {
      title = '数据保护提示：检测到条目数骤减';
      bodyHtml =
        '<div class="tth-row" style="color:var(--tth-warn);">' +
        ICONS.alert +
        '<strong>检测到小剧场数量异常减少</strong>' +
        '</div>' +
        '<div class="tth-note">' +
        '上一次有效快照中有 <strong>' +
        m.snapCount +
        '</strong> 条小剧场，而当前读取到的库里只有 <strong>' +
        m.curCount +
        '</strong> 条。为防止旧缓存或异常清空导致数据丢失，您可以立即从快照补回数据。' +
        '</div>';
      footerHtml =
        '<button type="button" class="tth-btn" data-tth-action="recovery-dismiss">忽略并保留当前数据</button>' +
        '<button type="button" class="tth-btn tth-btn-primary" data-tth-action="recovery-restore">' +
        ICONS.refresh +
        '<span>从快照恢复（' +
        m.snapCount +
        ' 条）</span></button>';
    }

    modalBackdropEl.innerHTML =
      '<div class="tth-modal' +
      (wide ? ' tth-modal-wide' : '') +
      '" role="dialog" aria-modal="true">' +
      '<div class="tth-modal-header">' +
      '<h3 class="tth-modal-title">' +
      esc(title) +
      '</h3>' +
      '<button type="button" class="tth-icon-btn" data-tth-action="close-modal" title="关闭">' +
      ICONS.close +
      '</button>' +
      '</div>' +
      '<div class="tth-modal-body">' +
      bodyHtml +
      '</div>' +
      '<div class="tth-modal-footer">' +
      footerHtml +
      '</div>' +
      '</div>';
  }

  /* -------------------- 编辑弹窗光标追踪辅助 -------------------- */

  function syncEditorDraftFromDOM() {
    if (!uiState.modal || uiState.modal.type !== 'drama-editor') return;
    const titleEl = document.getElementById('tth-ed-title');
    const contentEl = document.getElementById('tth-ed-content');
    if (titleEl) uiState.modal.title = titleEl.value;
    if (contentEl) {
      uiState.modal.content = contentEl.value;
      if (document.activeElement === contentEl && typeof contentEl.selectionStart === 'number') {
        uiState.editorCursor = {
          start: contentEl.selectionStart,
          end: contentEl.selectionEnd,
        };
      }
    }
  }

  /* -------------------- 统一事件委托 -------------------- */

  function handleActionClick(action, targetEl) {
    if (action === 'toggle-panel') {
      togglePanel();
      return;
    }
    if (action === 'close-panel') {
      closePanel();
      return;
    }
    if (action === 'close-modal') {
      closeModal();
      return;
    }
    if (action === 'clear-search') {
      uiState.search = '';
      renderPanel();
      return;
    }
    if (action === 'clear-filters') {
      uiState.search = '';
      uiState.filterTagIds = [];
      renderPanel();
      return;
    }
    if (action === 'clear-tag-filters') {
      uiState.filterTagIds = [];
      renderPanel();
      return;
    }
    if (action === 'toggle-filter-tag') {
      const id = targetEl.getAttribute('data-id');
      if (!id) return;
      const idx = uiState.filterTagIds.indexOf(id);
      if (idx >= 0) {
        uiState.filterTagIds.splice(idx, 1);
      } else {
        uiState.filterTagIds.push(id);
      }
      renderPanel();
      return;
    }
    if (action === 'toggle-tag-mode') {
      uiState.tagFilterMode = uiState.tagFilterMode === 'and' ? 'or' : 'and';
      renderPanel();
      return;
    }
    if (action === 'clear-selection') {
      uiState.selectedIds.clear();
      renderPanel();
      return;
    }
    if (action === 'fill-drama') {
      const id = targetEl.getAttribute('data-id');
      const drama = store.dramas.find((d) => d.id === id);
      if (drama) fillDramaToInput(drama, null);
      return;
    }
    if (action === 'fill-confirm-overwrite') {
      const id = targetEl.getAttribute('data-id');
      const drama = store.dramas.find((d) => d.id === id);
      if (drama) fillDramaToInput(drama, 'overwrite');
      return;
    }
    if (action === 'fill-confirm-append') {
      const id = targetEl.getAttribute('data-id');
      const drama = store.dramas.find((d) => d.id === id);
      if (drama) fillDramaToInput(drama, 'append');
      return;
    }
    if (action === 'new-drama') {
      uiState.editorCursor = { start: 0, end: 0 };
      openModal({
        type: 'drama-editor',
        dramaId: null,
        title: '',
        content: '',
        tags: [],
      });
      return;
    }
    if (action === 'edit-drama') {
      const id = targetEl.getAttribute('data-id');
      const drama = store.dramas.find((d) => d.id === id);
      if (!drama) return;
      uiState.editorCursor = { start: drama.content.length, end: drama.content.length };
      openModal({
        type: 'drama-editor',
        dramaId: drama.id,
        title: drama.title,
        content: drama.content,
        tags: Array.isArray(drama.tags) ? drama.tags.slice() : [],
      });
      return;
    }
    if (action === 'editor-toggle-tag') {
      if (!uiState.modal || uiState.modal.type !== 'drama-editor') return;
      syncEditorDraftFromDOM();
      const tid = targetEl.getAttribute('data-id');
      const idx = uiState.modal.tags.indexOf(tid);
      if (idx >= 0) uiState.modal.tags.splice(idx, 1);
      else uiState.modal.tags.push(tid);
      renderModal();
      return;
    }
    if (action === 'editor-add-tag') {
      if (!uiState.modal || uiState.modal.type !== 'drama-editor') return;
      syncEditorDraftFromDOM();
      const input = document.getElementById('tth-ed-new-tag');
      const name = String(input?.value || '').trim();
      if (!name) {
        showToast('请输入标签名称', true);
        return;
      }
      const existing = store.tags.find((t) => t.name.toLowerCase() === name.toLowerCase());
      if (existing) {
        if (!uiState.modal.tags.includes(existing.id)) {
          uiState.modal.tags.push(existing.id);
        }
        showToast('标签「' + existing.name + '」已存在，已自动勾选');
      } else {
        const tag = { id: genId('tag'), name, createdAt: Date.now() };
        store.tags.push(tag);
        uiState.modal.tags.push(tag.id);
        saveStore();
        showToast('已新建标签「' + name + '」');
      }
      renderModal();
      renderPanel();
      return;
    }
    if (action === 'toggle-editor-phrases') {
      if (!uiState.modal || uiState.modal.type !== 'drama-editor') return;
      syncEditorDraftFromDOM();
      uiState.editorPhrasePickerOpen = !uiState.editorPhrasePickerOpen;
      renderModal();
      return;
    }
    if (action === 'editor-insert-phrase') {
      if (!uiState.modal || uiState.modal.type !== 'drama-editor') return;
      const pid = targetEl.getAttribute('data-id');
      const phrase = store.phrases.find((p) => p.id === pid);
      if (!phrase) return;
      syncEditorDraftFromDOM();
      const content = String(uiState.modal.content || '');
      const start = clamp(uiState.editorCursor.start || 0, 0, content.length);
      const end = clamp(uiState.editorCursor.end || start, start, content.length);
      const nextContent = content.slice(0, start) + phrase.text + content.slice(end);
      const nextCursor = start + phrase.text.length;
      uiState.modal.content = nextContent;
      uiState.editorCursor = { start: nextCursor, end: nextCursor };
      uiState.editorPhrasePickerOpen = false;
      renderModal();
      const ta = document.getElementById('tth-ed-content');
      if (ta) {
        ta.focus();
        try {
          ta.setSelectionRange(nextCursor, nextCursor);
        } catch (ignore) {
          // ignore
        }
      }
      showToast('已插入短语到光标位置');
      return;
    }
    if (action === 'save-drama') {
      if (!uiState.modal || uiState.modal.type !== 'drama-editor') return;
      syncEditorDraftFromDOM();
      const rawTitle = String(uiState.modal.title || '').trim();
      const rawContent = String(uiState.modal.content || '');
      if (!rawTitle && !rawContent.trim()) {
        showToast('请至少填写标题或正文', true);
        return;
      }
      const excludeId = uiState.modal.dramaId;
      const titleSet = getTitleSet(excludeId);
      const finalTitle = ensureUniqueTitle(rawTitle || '未命名小剧场', titleSet);
      const renamed = rawTitle && finalTitle !== rawTitle;
      const now = Date.now();

      if (excludeId) {
        const target = store.dramas.find((d) => d.id === excludeId);
        if (target) {
          target.title = finalTitle;
          target.content = rawContent;
          target.tags = uiState.modal.tags.slice();
          target.updatedAt = now;
        }
      } else {
        store.dramas.push({
          id: genId('drm'),
          title: finalTitle,
          content: rawContent,
          tags: uiState.modal.tags.slice(),
          createdAt: now,
          updatedAt: now,
        });
      }
      saveStore();
      closeModal();
      renderPanel();
      showToast(renamed ? '已保存（因重名自动改为：' + finalTitle + '）' : '已保存小剧场');
      return;
    }
    if (action === 'delete-single') {
      const id = targetEl.getAttribute('data-id');
      const drama = store.dramas.find((d) => d.id === id);
      if (!drama) return;
      openModal({
        type: 'delete-single',
        dramaId: drama.id,
        dramaTitle: drama.title,
      });
      return;
    }
    if (action === 'confirm-delete-single') {
      const id = targetEl.getAttribute('data-id');
      store.dramas = store.dramas.filter((d) => d.id !== id);
      uiState.selectedIds.delete(id);
      saveStore({ intentionalShrink: true });
      closeModal();
      renderPanel();
      showToast('已删除小剧场');
      return;
    }
    if (action === 'open-batch-delete') {
      const ids = Array.from(uiState.selectedIds);
      if (ids.length === 0) return;
      openModal({
        type: 'batch-delete',
        ids,
        filterTagIds: uiState.filterTagIds.slice(),
        confirmHardDelete: false,
      });
      return;
    }
    if (action === 'confirm-batch-strip-tags') {
      if (!uiState.modal || uiState.modal.type !== 'batch-delete') return;
      const removeSet = new Set(uiState.modal.filterTagIds || []);
      const idSet = new Set(uiState.modal.ids);
      let modified = 0;
      for (let i = 0; i < store.dramas.length; i += 1) {
        const d = store.dramas[i];
        if (!idSet.has(d.id)) continue;
        const before = d.tags.length;
        d.tags = d.tags.filter((tid) => !removeSet.has(tid));
        if (d.tags.length !== before) {
          d.updatedAt = Date.now();
          modified += 1;
        }
      }
      uiState.selectedIds.clear();
      saveStore();
      closeModal();
      renderPanel();
      showToast('已从 ' + modified + ' 条小剧场摘除标签，条目本身保留');
      return;
    }
    if (action === 'ask-batch-hard-delete') {
      if (!uiState.modal || uiState.modal.type !== 'batch-delete') return;
      uiState.modal.confirmHardDelete = true;
      renderModal();
      return;
    }
    if (action === 'confirm-batch-hard-delete') {
      if (!uiState.modal || uiState.modal.type !== 'batch-delete') return;
      const idSet = new Set(uiState.modal.ids);
      const before = store.dramas.length;
      store.dramas = store.dramas.filter((d) => !idSet.has(d.id));
      const deleted = before - store.dramas.length;
      uiState.selectedIds.clear();
      saveStore({ intentionalShrink: true });
      closeModal();
      renderPanel();
      showToast('已永久删除 ' + deleted + ' 条小剧场');
      return;
    }
    if (action === 'open-random') {
      openRandomDraw(false);
      return;
    }
    if (action === 'random-reroll') {
      openRandomDraw(true);
      return;
    }
    if (action === 'random-accept') {
      const id = targetEl.getAttribute('data-id');
      const drama = store.dramas.find((d) => d.id === id);
      if (drama) fillDramaToInput(drama, null);
      return;
    }
    if (action === 'open-batch-import') {
      openModal({
        type: 'batch-import',
        step: 'input',
        rawText: '',
        unifiedTags: [],
        items: [],
      });
      return;
    }
    if (action === 'batch-imp-toggle-tag') {
      if (!uiState.modal || uiState.modal.type !== 'batch-import') return;
      if (uiState.modal.step === 'input') {
        const rawEl = document.getElementById('tth-batch-raw');
        if (rawEl) uiState.modal.rawText = rawEl.value;
      }
      const tid = targetEl.getAttribute('data-id');
      const idx = uiState.modal.unifiedTags.indexOf(tid);
      if (idx >= 0) uiState.modal.unifiedTags.splice(idx, 1);
      else uiState.modal.unifiedTags.push(tid);
      renderModal();
      return;
    }
    if (action === 'batch-imp-parse') {
      if (!uiState.modal || uiState.modal.type !== 'batch-import') return;
      const rawEl = document.getElementById('tth-batch-raw');
      const rawText = String(rawEl?.value || '');
      uiState.modal.rawText = rawText;
      const items = parseBatchText(rawText);
      if (items.length === 0) {
        showToast('未解析到有效条目，请先粘贴内容', true);
        return;
      }
      uiState.modal.items = items;
      uiState.modal.step = 'preview';
      renderModal();
      return;
    }
    if (action === 'batch-imp-back') {
      if (!uiState.modal || uiState.modal.type !== 'batch-import') return;
      uiState.modal.step = 'input';
      renderModal();
      return;
    }
    if (action === 'batch-imp-merge') {
      if (!uiState.modal || uiState.modal.type !== 'batch-import') return;
      const idx = Number(targetEl.getAttribute('data-index'));
      if (Number.isNaN(idx) || idx <= 0 || idx >= uiState.modal.items.length) return;
      const cur = uiState.modal.items[idx];
      const prev = uiState.modal.items[idx - 1];
      const mergedChunk =
        cur.title && cur.content && cur.content !== cur.title
          ? cur.title + '\n' + cur.content
          : cur.content || cur.title;
      prev.content = (prev.content ? prev.content + '\n\n' : '') + mergedChunk;
      uiState.modal.items.splice(idx, 1);
      renderModal();
      showToast('已合并到上一条');
      return;
    }
    if (action === 'batch-imp-remove') {
      if (!uiState.modal || uiState.modal.type !== 'batch-import') return;
      const idx = Number(targetEl.getAttribute('data-index'));
      if (Number.isNaN(idx) || idx < 0 || idx >= uiState.modal.items.length) return;
      uiState.modal.items.splice(idx, 1);
      renderModal();
      return;
    }
    if (action === 'batch-imp-confirm') {
      if (!uiState.modal || uiState.modal.type !== 'batch-import') return;
      const items = uiState.modal.items || [];
      if (items.length === 0) return;
      const titleSet = getTitleSet();
      const tags = (uiState.modal.unifiedTags || []).slice();
      const baseNow = Date.now();
      for (let i = 0; i < items.length; i += 1) {
        const finalTitle = ensureUniqueTitle(items[i].title, titleSet);
        titleSet.add(finalTitle);
        store.dramas.push({
          id: genId('drm'),
          title: finalTitle,
          content: String(items[i].content || '').trim(),
          tags: tags.slice(),
          createdAt: baseNow + i,
          updatedAt: baseNow + i,
        });
      }
      saveStore();
      closeModal();
      renderPanel();
      showToast('批量导入完成：新增 ' + items.length + ' 条小剧场');
      return;
    }
    if (action === 'open-tags') {
      openModal({ type: 'tag-manager' });
      return;
    }
    if (action === 'add-tag-in-manager') {
      const input = document.getElementById('tth-new-tag-input');
      const name = String(input?.value || '').trim();
      if (!name) {
        showToast('请输入标签名称', true);
        return;
      }
      const dup = store.tags.find((t) => t.name.toLowerCase() === name.toLowerCase());
      if (dup) {
        showToast('已存在同名标签「' + dup.name + '」', true);
        return;
      }
      store.tags.push({ id: genId('tag'), name, createdAt: Date.now() });
      saveStore();
      renderModal();
      renderPanel();
      showToast('已新增标签「' + name + '」');
      return;
    }
    if (action === 'save-tag-rename') {
      const id = targetEl.getAttribute('data-id');
      const input = modalBackdropEl?.querySelector('[data-tth-tag-rename="' + id + '"]');
      const nextName = String(input?.value || '').trim();
      if (!nextName) {
        showToast('标签名不能为空', true);
        return;
      }
      const dup = store.tags.find(
        (t) => t.id !== id && t.name.toLowerCase() === nextName.toLowerCase()
      );
      if (dup) {
        showToast('已有同名标签「' + dup.name + '」，请换一个名字', true);
        return;
      }
      const tag = store.tags.find((t) => t.id === id);
      if (tag) {
        tag.name = nextName;
        saveStore();
        renderModal();
        renderPanel();
        showToast('已重命名标签');
      }
      return;
    }
    if (action === 'delete-tag') {
      const id = targetEl.getAttribute('data-id');
      store.tags = store.tags.filter((t) => t.id !== id);
      for (let i = 0; i < store.dramas.length; i += 1) {
        store.dramas[i].tags = (store.dramas[i].tags || []).filter((tid) => tid !== id);
      }
      uiState.filterTagIds = uiState.filterTagIds.filter((tid) => tid !== id);
      saveStore();
      renderModal();
      renderPanel();
      showToast('已删除标签（关联已清除，小剧场条目保留）');
      return;
    }
    if (action === 'open-batch-tag') {
      const ids = Array.from(uiState.selectedIds);
      if (ids.length === 0) return;
      openModal({
        type: 'batch-tag',
        ids,
        selectedTagId: store.tags[0]?.id || '',
      });
      return;
    }
    if (action === 'batch-tag-create') {
      if (!uiState.modal || uiState.modal.type !== 'batch-tag') return;
      const input = document.getElementById('tth-batch-new-tag');
      const name = String(input?.value || '').trim();
      if (!name) {
        showToast('请输入新标签名称', true);
        return;
      }
      const dup = store.tags.find((t) => t.name.toLowerCase() === name.toLowerCase());
      if (dup) {
        uiState.modal.selectedTagId = dup.id;
        showToast('标签「' + dup.name + '」已存在，已为您选中');
      } else {
        const tag = { id: genId('tag'), name, createdAt: Date.now() };
        store.tags.push(tag);
        uiState.modal.selectedTagId = tag.id;
        saveStore();
        showToast('已新建标签「' + name + '」');
      }
      renderModal();
      renderPanel();
      return;
    }
    if (action === 'confirm-batch-tag') {
      if (!uiState.modal || uiState.modal.type !== 'batch-tag') return;
      const sel = document.getElementById('tth-batch-tag-select');
      const tagId = sel ? sel.value : uiState.modal.selectedTagId;
      if (!tagId) return;
      const idSet = new Set(uiState.modal.ids);
      let added = 0;
      let skipped = 0;
      for (let i = 0; i < store.dramas.length; i += 1) {
        const d = store.dramas[i];
        if (!idSet.has(d.id)) continue;
        if (!d.tags.includes(tagId)) {
          d.tags.push(tagId);
          d.updatedAt = Date.now();
          added += 1;
        } else {
          skipped += 1;
        }
      }
      saveStore();
      closeModal();
      renderPanel();
      showToast('批量打标签完成：新增 ' + added + ' 条、跳过已有 ' + skipped + ' 条');
      return;
    }
    if (action === 'open-phrases') {
      openModal({ type: 'phrase-manager' });
      return;
    }
    if (action === 'add-phrase') {
      const input = document.getElementById('tth-new-phrase-input');
      const text = String(input?.value || '').trim();
      if (!text) {
        showToast('请输入短语内容', true);
        return;
      }
      store.phrases.unshift({
        id: genId('phr'),
        text,
        createdAt: Date.now(),
      });
      saveStore();
      renderModal();
      showToast('已添加快捷短语');
      return;
    }
    if (action === 'save-phrase-edit') {
      const id = targetEl.getAttribute('data-id');
      const ta = modalBackdropEl?.querySelector('[data-tth-phrase-edit="' + id + '"]');
      const nextText = String(ta?.value || '').trim();
      if (!nextText) {
        showToast('短语内容不能为空', true);
        return;
      }
      const p = store.phrases.find((x) => x.id === id);
      if (p) {
        p.text = nextText;
        saveStore();
        showToast('已保存短语修改');
      }
      return;
    }
    if (action === 'delete-phrase') {
      const id = targetEl.getAttribute('data-id');
      store.phrases = store.phrases.filter((x) => x.id !== id);
      saveStore();
      renderModal();
      showToast('已删除短语');
      return;
    }
    if (action === 'open-batch-phrase') {
      const ids = Array.from(uiState.selectedIds);
      if (ids.length === 0) return;
      if (store.phrases.length === 0) {
        showToast('短语库为空，请先到「短语」中添加', true);
        return;
      }
      openModal({
        type: 'batch-phrase',
        ids,
        phraseId: store.phrases[0].id,
        position: 'head',
        separator: 'newline',
      });
      return;
    }
    if (action === 'confirm-batch-phrase') {
      if (!uiState.modal || uiState.modal.type !== 'batch-phrase') return;
      const phrase = store.phrases.find((p) => p.id === uiState.modal.phraseId);
      if (!phrase) return;
      const sep =
        uiState.modal.separator === 'none'
          ? ''
          : uiState.modal.separator === 'blank'
            ? '\n\n'
            : '\n';
      const idSet = new Set(uiState.modal.ids);
      let count = 0;
      for (let i = 0; i < store.dramas.length; i += 1) {
        const d = store.dramas[i];
        if (!idSet.has(d.id)) continue;
        d.content =
          uiState.modal.position === 'head'
            ? phrase.text + sep + d.content
            : d.content + sep + phrase.text;
        d.updatedAt = Date.now();
        count += 1;
      }
      saveStore();
      closeModal();
      renderPanel();
      showToast('已向 ' + count + ' 条小剧场批量插入短语');
      return;
    }
    if (action === 'open-backup') {
      openModal({ type: 'backup', step: 'main', prep: null });
      return;
    }
    if (action === 'backup-download') {
      triggerBackupDownload();
      return;
    }
    if (action === 'backup-copy-json') {
      const str = JSON.stringify(buildBackupPayload(), null, 2);
      const ok = copyTextFallback(str);
      showToast(ok ? '已复制完整备份 JSON 到剪贴板' : '复制失败，请检查剪贴板权限', !ok);
      return;
    }
    if (action === 'backup-parse-paste') {
      const ta = document.getElementById('tth-backup-paste');
      const raw = String(ta?.value || '').trim();
      if (!raw) {
        showToast('请先粘贴备份 JSON 文本', true);
        return;
      }
      const prep = validateAndPrepareBackupImport(raw);
      if (!prep) return;
      uiState.modal.step = 'preview';
      uiState.modal.prep = prep;
      renderModal();
      return;
    }
    if (action === 'backup-back') {
      if (!uiState.modal || uiState.modal.type !== 'backup') return;
      uiState.modal.step = 'main';
      uiState.modal.prep = null;
      renderModal();
      return;
    }
    if (action === 'backup-select-nondup') {
      if (!uiState.modal?.prep) return;
      uiState.modal.prep.previewDramas.forEach((d) => {
        d.checked = !d.isDup;
      });
      renderModal();
      return;
    }
    if (action === 'backup-select-all') {
      if (!uiState.modal?.prep) return;
      uiState.modal.prep.previewDramas.forEach((d) => {
        d.checked = true;
      });
      renderModal();
      return;
    }
    if (action === 'backup-select-none') {
      if (!uiState.modal?.prep) return;
      uiState.modal.prep.previewDramas.forEach((d) => {
        d.checked = false;
      });
      renderModal();
      return;
    }
    if (action === 'backup-confirm-import') {
      if (!uiState.modal?.prep) return;
      executeBackupImport(uiState.modal.prep);
      return;
    }
    if (action === 'open-settings') {
      openModal({ type: 'settings' });
      return;
    }
    if (action === 'save-settings') {
      const enableFab = Boolean(document.getElementById('tth-set-fab')?.checked);
      const enableTopButton = Boolean(document.getElementById('tth-set-top')?.checked);
      if (!enableFab && !enableTopButton) {
        showToast('悬浮球和顶栏按钮不能同时关闭，至少保留一个入口', true);
        return;
      }
      store.settings.enableFab = enableFab;
      store.settings.enableTopButton = enableTopButton;
      store.settings.fabSize = clamp(
        Number(document.getElementById('tth-set-fab-size')?.value) || 52,
        40,
        88
      );
      store.settings.panelWidth = clamp(
        Number(document.getElementById('tth-set-pw')?.value) || 700,
        360,
        960
      );
      store.settings.panelHeight = clamp(
        Number(document.getElementById('tth-set-ph')?.value) || 620,
        400,
        880
      );
      const nextSort = document.getElementById('tth-set-sort')?.value || 'time_desc';
      const nextTagMode = document.getElementById('tth-set-tagmode')?.value || 'and';
      store.settings.defaultSort = nextSort;
      store.settings.tagFilterMode = nextTagMode === 'or' ? 'or' : 'and';
      uiState.sort = store.settings.defaultSort;
      uiState.tagFilterMode = store.settings.tagFilterMode;
      uiState.topBarWarned = false;

      saveStore();
      applySettingsToDOM();
      closeModal();
      renderPanel();
      showToast('设置已保存并立即生效');
      return;
    }
    if (action === 'reset-settings') {
      store.settings = deepClone(DEFAULT_SETTINGS);
      uiState.sort = store.settings.defaultSort;
      uiState.tagFilterMode = store.settings.tagFilterMode;
      uiState.topBarWarned = false;
      saveStore();
      applySettingsToDOM();
      renderModal();
      renderPanel();
      showToast('已恢复全部设置为默认值');
      return;
    }
    if (action === 'recovery-restore') {
      if (!pendingRecovery) {
        closeModal();
        return;
      }
      store = deepClone(pendingRecovery.snapshot);
      pendingRecovery = null;
      uiState.sort = store.settings.defaultSort;
      uiState.tagFilterMode = store.settings.tagFilterMode;
      saveStore();
      applySettingsToDOM();
      closeModal();
      renderPanel();
      showToast('已从快照恢复全部数据（共 ' + store.dramas.length + ' 条）');
      return;
    }
    if (action === 'recovery-dismiss') {
      pendingRecovery = null;
      saveStore({ intentionalShrink: true });
      closeModal();
      showToast('已忽略快照提示，保留当前数据');
    }
  }

  function bindGlobalDelegation() {
    document.addEventListener('click', (e) => {
      try {
        const target = e.target;
        if (!(target instanceof Element)) return;

        // 顶栏按钮位于 root 之外
        const topBtn = target.closest('#' + TOP_BTN_ID);
        if (topBtn) {
          e.preventDefault();
          e.stopPropagation();
          togglePanel();
          return;
        }

        if (!rootEl || !rootEl.contains(target)) return;

        // 点击遮罩空白处关闭
        if (target === modalBackdropEl) {
          e.stopPropagation();
          closeModal();
          return;
        }
        if (target === panelBackdropEl) {
          e.stopPropagation();
          closePanel();
          return;
        }

        const actionEl = target.closest('[data-tth-action]');
        if (!actionEl) return;

        const action = actionEl.getAttribute('data-tth-action');
        // 复选框交给 change 事件处理，避免与 click 冲突
        if (
          action === 'toggle-select' ||
          action === 'toggle-select-all' ||
          action === 'backup-toggle-item'
        ) {
          e.stopPropagation();
          return;
        }

        e.preventDefault();
        e.stopPropagation();
        handleActionClick(action, actionEl);
      } catch (err) {
        console.warn('[tth-theater] click delegation error:', err);
      }
    });

    document.addEventListener('input', (e) => {
      try {
        const target = e.target;
        if (!(target instanceof Element) || !rootEl || !rootEl.contains(target)) return;

        if (target.id === 'tth-search-input') {
          uiState.search = target.value;
          renderPanel();
          return;
        }
        if (target.id === 'tth-ed-content') {
          uiState.editorCursor = {
            start: target.selectionStart || 0,
            end: target.selectionEnd || 0,
          };
          return;
        }
        const batchIdxAttr = target.getAttribute('data-tth-batch-title');
        if (batchIdxAttr !== null && uiState.modal?.type === 'batch-import') {
          const idx = Number(batchIdxAttr);
          if (uiState.modal.items[idx]) {
            uiState.modal.items[idx].title = target.value;
          }
          return;
        }
        if (target.id === 'tth-set-fab-size') {
          const valEl = document.getElementById('tth-val-fab');
          if (valEl) valEl.textContent = target.value + 'px';
          return;
        }
        if (target.id === 'tth-set-pw') {
          const valEl = document.getElementById('tth-val-pw');
          if (valEl) valEl.textContent = target.value + 'px';
          return;
        }
        if (target.id === 'tth-set-ph') {
          const valEl = document.getElementById('tth-val-ph');
          if (valEl) valEl.textContent = target.value + 'px';
        }
      } catch (err) {
        console.warn('[tth-theater] input delegation error:', err);
      }
    });

    document.addEventListener('change', (e) => {
      try {
        const target = e.target;
        if (!(target instanceof Element) || !rootEl || !rootEl.contains(target)) return;

        if (target.id === 'tth-sort-select') {
          uiState.sort = target.value;
          renderPanel();
          return;
        }

        const action = target.getAttribute('data-tth-action');
        if (action === 'toggle-select') {
          const id = target.getAttribute('data-id');
          if (id) {
            if (target.checked) uiState.selectedIds.add(id);
            else uiState.selectedIds.delete(id);
            renderPanel();
          }
          return;
        }
        if (action === 'toggle-select-all') {
          const filtered = getFilteredDramas();
          if (target.checked) {
            filtered.forEach((d) => uiState.selectedIds.add(d.id));
          } else {
            filtered.forEach((d) => uiState.selectedIds.delete(d.id));
          }
          renderPanel();
          return;
        }
        if (action === 'backup-toggle-item' && uiState.modal?.prep) {
          const idx = Number(target.getAttribute('data-index'));
          if (uiState.modal.prep.previewDramas[idx]) {
            uiState.modal.prep.previewDramas[idx].checked = Boolean(target.checked);
            renderModal();
          }
          return;
        }
        if (target.id === 'tth-bp-phrase' && uiState.modal?.type === 'batch-phrase') {
          uiState.modal.phraseId = target.value;
          renderModal();
          return;
        }
        if (target.id === 'tth-bp-pos' && uiState.modal?.type === 'batch-phrase') {
          uiState.modal.position = target.value;
          renderModal();
          return;
        }
        if (target.id === 'tth-bp-sep' && uiState.modal?.type === 'batch-phrase') {
          uiState.modal.separator = target.value;
          renderModal();
          return;
        }
        if (target.id === 'tth-backup-file-input' && target.files && target.files[0]) {
          const file = target.files[0];
          const reader = new FileReader();
          reader.onload = () => {
            try {
              const prep = validateAndPrepareBackupImport(String(reader.result || ''));
              if (!prep || !uiState.modal || uiState.modal.type !== 'backup') return;
              uiState.modal.step = 'preview';
              uiState.modal.prep = prep;
              renderModal();
            } catch (err) {
              console.warn('[tth-theater] file parse error:', err);
              showToast('读取备份文件失败', true);
            }
          };
          reader.onerror = () => {
            showToast('无法读取所选文件', true);
          };
          reader.readAsText(file, 'utf-8');
        }
      } catch (err) {
        console.warn('[tth-theater] change delegation error:', err);
      }
    });

    // 记录编辑器正文光标位置（避免点击按钮失焦后光标丢失）
    ['keyup', 'mouseup', 'select', 'focusout'].forEach((evtName) => {
      document.addEventListener(evtName, (e) => {
        try {
          const target = e.target;
          if (target instanceof HTMLTextAreaElement && target.id === 'tth-ed-content') {
            uiState.editorCursor = {
              start: target.selectionStart || 0,
              end: target.selectionEnd || 0,
            };
          }
        } catch (ignore) {
          // ignore
        }
      });
    });

    document.addEventListener('keydown', (e) => {
      try {
        if (e.key !== 'Escape') return;
        if (uiState.modal) {
          e.stopPropagation();
          closeModal();
        } else if (uiState.panelOpen) {
          e.stopPropagation();
          closePanel();
        }
      } catch (ignore) {
        // ignore
      }
    });

    window.addEventListener('resize', () => {
      try {
        applyFabPosition();
      } catch (ignore) {
        // ignore
      }
    });
  }

  /* -------------------- 根容器挂载与初始化（幂等 + 容错） -------------------- */

  function mountUI() {
    if (document.getElementById(ROOT_ID)) return;

    rootEl = document.createElement('div');
    rootEl.id = ROOT_ID;
    rootEl.innerHTML =
      '<button type="button" class="tth-fab" title="打开小剧场库（可拖拽）" aria-label="打开小剧场库">' +
      ICONS.book +
      '</button>' +
      '<div class="tth-backdrop" hidden>' +
      '<div class="tth-panel" role="dialog" aria-label="小剧场库主面板"></div>' +
      '</div>' +
      '<div class="tth-modal-backdrop" hidden></div>' +
      '<div class="tth-toast-wrap" aria-live="polite"></div>';

    document.body.appendChild(rootEl);

    fabEl = rootEl.querySelector('.tth-fab');
    panelBackdropEl = rootEl.querySelector('.tth-backdrop');
    panelEl = rootEl.querySelector('.tth-panel');
    modalBackdropEl = rootEl.querySelector('.tth-modal-backdrop');
    toastWrapEl = rootEl.querySelector('.tth-toast-wrap');

    bindFabDrag();
    applySettingsToDOM();
    syncThemeMode();
  }

  let delegatedBound = false;
  let initialized = false;

  function init() {
    loadStore();
    uiState.sort = store.settings.defaultSort || 'time_desc';
    uiState.tagFilterMode = store.settings.tagFilterMode || 'and';

    mountUI();

    if (!delegatedBound) {
      bindGlobalDelegation();
      delegatedBound = true;
    }

    // 延迟再探一次顶栏（部分酒馆壳的顶栏晚于 APP_READY 渲染）
    setTimeout(() => {
      try {
        syncTopBarButton();
        syncThemeMode();
      } catch (ignore) {
        // ignore
      }
    }, 800);

    // 若启动时检测到数据骤减，主动弹数据保护确认框
    if (pendingRecovery) {
      openModal({
        type: 'data-recovery',
        snapCount: pendingRecovery.snapCount,
        curCount: pendingRecovery.curCount,
      });
    }

    // 暴露轻量调试与沙盒桥接接口
    window.__TTH_THEATER__ = {
      version: PLUGIN_VERSION,
      openPanel,
      closePanel,
      syncTopBarButton,
      syncThemeMode,
      getStore: () => deepClone(store),
      reloadFromStorage: () => {
        pendingRecovery = null;
        loadStore();
        uiState.sort = store.settings.defaultSort || 'time_desc';
        uiState.tagFilterMode = store.settings.tagFilterMode || 'and';
        applySettingsToDOM();
        if (uiState.panelOpen) renderPanel();
        if (pendingRecovery) {
          openModal({
            type: 'data-recovery',
            snapCount: pendingRecovery.snapCount,
            curCount: pendingRecovery.curCount,
          });
        }
      },
    };
  }

  function fireInit() {
    if (initialized) return;
    initialized = true;
    try {
      init();
    } catch (e) {
      console.warn('[tth-theater] init failed:', e);
    }
  }

  // 启动铁律：APP_READY 监听 + 250ms 轮询兜底（3.5s 超时）+ 幂等
  try {
    const ctx = tthCtx();
    if (ctx.eventSource && ctx.event_types && ctx.event_types.APP_READY) {
      ctx.eventSource.on(ctx.event_types.APP_READY, fireInit);
    }
  } catch (e) {
    console.warn('[tth-theater] APP_READY subscribe failed:', e);
  }

  const startAt = Date.now();
  const pollTimer = setInterval(() => {
    try {
      const ready = Boolean(
        document.body && (window.extension_settings || window.SillyTavern)
      );
      if (ready || Date.now() - startAt > 3500) {
        clearInterval(pollTimer);
        if (document.body) {
          fireInit();
        } else {
          document.addEventListener('DOMContentLoaded', fireInit, { once: true });
        }
      }
    } catch (e) {
      clearInterval(pollTimer);
      console.warn('[tth-theater] poll error:', e);
    }
  }, 250);
})();
