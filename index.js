(function () {
  'use strict';

  /* ============================================================================
   * 壳区 (TTH Shell) · 酒馆小应用集合 v1.0.0
   * 四大地基：1.应用注册表  2.统一存储命名空间(tth)  3.统一备份容器  4.共用基件
   * ============================================================================ */

  const HUB_ID = 'tth';
  const HUB_VERSION = '1.0.0';
  const SCHEMA_VERSION = 1;
  const ROOT_ID = 'tth-hub-root';
  const TOP_BTN_ID = 'tth-hub-top-btn';
  const EXT_ENTRY_ID = 'tth-hub-ext-entry';
  const LS_ROOT_KEY = 'tth_hub_root_v1';
  const LS_PREV_KEY = 'tth_hub_root_prev_v1';
  const LS_HIGH_KEY = 'tth_hub_root_high_v1';

  const HUB_CHANGELOG = [
    {
      version: '1.0.0',
      date: '2026-12-09',
      items: [
        '搭建酒馆小应用集合壳（tth）：应用注册表、统一存储命名空间、统一备份容器与共用基件。',
        '接入应用 1：小剧场库（xiaoJuchang），支持全局小剧场管理、筛选排序、随机抽取、批量导入、快捷短语与只填不发。',
        '接入应用 2：聊天纪念册（chatMemoir v0.1.0），支持当前聊天统计、按月热力图、8 种 Canvas 卡片导出、8 套金句模版、5 维度全局排行榜、手绘 SVG 徽章墙与今日数据小票。',
        '统一备份容器支持未知 appId 节点原样保留不丢弃，未来新增小应用无需迁移老数据。',
      ],
    },
  ];

  const DEFAULT_SHELL_SETTINGS = {
    enableFab: true,
    enableTopButton: true,
    enableExtSettingsEntry: true,
    fabSize: 52,
    panelWidth: 800,
    panelHeight: 660,
    themeMode: 'auto', // 'auto' | 'dark' | 'light'
    fabPos: null,
  };

  /* -------------------- 纯内联 SVG 图标库（全站禁 emoji） -------------------- */

  const ICONS = {
    grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><path d="M8 7h8"/><path d="M8 11h6"/></svg>',
    memoir: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a2.5 2.5 0 0 1 0-5H20"/><path d="M12 7.5c.8-1.1 2.4-1.1 3.1 0 .7 1 .4 2.4-.6 3.2L12 13l-2.5-2.3c-1-.8-1.3-2.2-.6-3.2.7-1.1 2.3-1.1 3.1 0z"/></svg>',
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
    chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>',
    calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
    image: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>',
    quote: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z"/><path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"/></svg>',
    trophy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>',
    medal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="14" r="6"/><path d="M8.5 8.5 6 2h12l-2.5 6.5"/><path d="m12 11.2.85 1.72 1.9.28-1.37 1.34.32 1.89-1.7-.9-1.7.9.32-1.89-1.37-1.34 1.9-.28z"/></svg>',
    receipt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M8 7h8"/><path d="M8 11h8"/><path d="M8 15h5"/></svg>',
  };

  /* -------------------- 基础工具 -------------------- */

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

  function safeParseJson(str) {
    if (!str || typeof str !== 'string') return null;
    try {
      return JSON.parse(str);
    } catch (e) {
      return null;
    }
  }

  function formatDateKey(dateObj) {
    const d = dateObj instanceof Date ? dateObj : new Date(dateObj || Date.now());
    const p = (n) => String(n).padStart(2, '0');
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
  }

  function formatMonthKey(dateObj) {
    const d = dateObj instanceof Date ? dateObj : new Date(dateObj || Date.now());
    const p = (n) => String(n).padStart(2, '0');
    return d.getFullYear() + '-' + p(d.getMonth() + 1);
  }

  function tthCtx() {
    try {
      const st = window.SillyTavern;
      const ctx = st && typeof st.getContext === 'function' ? st.getContext() : null;
      return {
        raw: ctx,
        chat: Array.isArray(ctx?.chat) ? ctx.chat : [],
        chatId: ctx?.chatId || ctx?.chat_id || 'default_chat',
        characterId: ctx?.characterId,
        characters: Array.isArray(ctx?.characters) ? ctx.characters : [],
        groupId: ctx?.groupId || null,
        name1: ctx?.name1 || 'User',
        name2: ctx?.name2 || '',
        chatMetadata: ctx?.chatMetadata || window.chat_metadata || null,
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
        saveChat:
          (typeof ctx?.saveChat === 'function' && ctx.saveChat) ||
          (typeof window.saveChat === 'function' && window.saveChat) ||
          null,
        saveChatConditional:
          typeof window.saveChatConditional === 'function' ? window.saveChatConditional : null,
        saveMetadata:
          (typeof ctx?.saveMetadata === 'function' && ctx.saveMetadata) ||
          (typeof window.saveMetadata === 'function' && window.saveMetadata) ||
          null,
        saveMetadataDebounced:
          (typeof ctx?.saveMetadataDebounced === 'function' && ctx.saveMetadataDebounced) ||
          (typeof window.saveMetadataDebounced === 'function' && window.saveMetadataDebounced) ||
          null,
        getTokenCount:
          (typeof ctx?.getTokenCount === 'function' && ctx.getTokenCount) ||
          (typeof window.getTokenCount === 'function' && window.getTokenCount) ||
          null,
      };
    } catch (e) {
      console.warn('[tth-hub] tthCtx failed:', e);
      return {
        raw: null,
        chat: [],
        chatId: 'default_chat',
        characterId: null,
        characters: [],
        groupId: null,
        name1: 'User',
        name2: '',
        chatMetadata: null,
        eventSource: null,
        event_types: null,
        extensionSettings: null,
        saveSettingsDebounced: null,
        saveSettings: null,
        saveChat: null,
        saveChatConditional: null,
        saveMetadata: null,
        saveMetadataDebounced: null,
        getTokenCount: null,
      };
    }
  }

  /* -------------------- 地基二：统一存储命名空间 (tth) -------------------- */

  function createEmptyHubStore() {
    return {
      schemaVersion: SCHEMA_VERSION,
      settings: {
        shell: deepClone(DEFAULT_SHELL_SETTINGS),
      },
      apps: {},
      unknownAppBackups: {},
    };
  }

  let hubStore = createEmptyHubStore();
  let pendingRecovery = null;

  function countStoreRecords(s) {
    try {
      let total = 0;
      const apps = s?.apps || {};
      Object.keys(apps).forEach((k) => {
        const g = apps[k]?.global || {};
        if (Array.isArray(g.dramas)) total += g.dramas.length;
        if (Array.isArray(g.quotes)) total += g.quotes.length;
        if (g.charIndex && typeof g.charIndex === 'object') {
          total += Object.keys(g.charIndex).length;
        }
      });
      return total;
    } catch (e) {
      return 0;
    }
  }

  function loadHubStore() {
    let loaded = null;
    try {
      const raw = window.localStorage.getItem(LS_ROOT_KEY);
      if (raw) loaded = safeParseJson(raw);
    } catch (e) {
      console.warn('[tth-hub] localStorage read failed:', e);
    }

    if (!loaded) {
      try {
        const ctx = tthCtx();
        if (ctx.extensionSettings && ctx.extensionSettings[HUB_ID]) {
          loaded = deepClone(ctx.extensionSettings[HUB_ID]);
        }
      } catch (e) {
        console.warn('[tth-hub] extension_settings read failed:', e);
      }
    }

    const base = createEmptyHubStore();
    if (loaded && typeof loaded === 'object') {
      base.apps = loaded.apps && typeof loaded.apps === 'object' ? deepClone(loaded.apps) : {};
      base.settings =
        loaded.settings && typeof loaded.settings === 'object' ? deepClone(loaded.settings) : {};
      base.settings.shell = Object.assign(
        {},
        deepClone(DEFAULT_SHELL_SETTINGS),
        base.settings.shell || {}
      );
      base.unknownAppBackups =
        loaded.unknownAppBackups && typeof loaded.unknownAppBackups === 'object'
          ? deepClone(loaded.unknownAppBackups)
          : {};
    }

    // 平滑兼容旧单应用小剧场数据（若存在且新命名空间尚空）
    try {
      if (!base.apps.xiaoJuchang) {
        const legacyRaw = window.localStorage.getItem('tth_theater_store_v1');
        const legacy = safeParseJson(legacyRaw);
        if (legacy && Array.isArray(legacy.dramas) && legacy.dramas.length > 0) {
          base.apps.xiaoJuchang = {
            global: {
              dramas: legacy.dramas,
              tags: Array.isArray(legacy.tags) ? legacy.tags : [],
              phrases: Array.isArray(legacy.phrases) ? legacy.phrases : [],
            },
            byChat: {},
          };
          if (legacy.settings) {
            base.settings.xiaoJuchang = {
              defaultSort: legacy.settings.defaultSort || 'time_desc',
              tagFilterMode: legacy.settings.tagFilterMode || 'and',
            };
          }
        }
      }
    } catch (ignore) {
      // ignore
    }

    hubStore = base;

    // 壳级数据骤减保护检查
    try {
      const prevSnap = safeParseJson(window.localStorage.getItem(LS_PREV_KEY));
      const highSnap = safeParseJson(window.localStorage.getItem(LS_HIGH_KEY));
      const curCount = countStoreRecords(hubStore);
      const prevCount = countStoreRecords(prevSnap);
      const highCount = countStoreRecords(highSnap);
      const bestSnap = highCount >= prevCount ? highSnap : prevSnap;
      const snapCount = Math.max(highCount, prevCount);

      if (
        bestSnap &&
        ((snapCount >= 3 && curCount === 0) ||
          (snapCount >= 5 && curCount <= Math.floor(snapCount * 0.4) && snapCount - curCount >= 3))
      ) {
        pendingRecovery = { snapshot: bestSnap, snapCount, curCount };
      }
    } catch (e) {
      console.warn('[tth-hub] snapshot check failed:', e);
    }
  }

  function persistHubGlobal(options) {
    const opts = options || {};
    const payload = deepClone(hubStore);
    try {
      const prevStr = window.localStorage.getItem(LS_ROOT_KEY);
      if (prevStr) {
        window.localStorage.setItem(LS_PREV_KEY, prevStr);
      }
      const nextStr = JSON.stringify(payload);
      window.localStorage.setItem(LS_ROOT_KEY, nextStr);

      const curHigh = safeParseJson(window.localStorage.getItem(LS_HIGH_KEY));
      if (opts.intentionalShrink || countStoreRecords(payload) >= countStoreRecords(curHigh)) {
        window.localStorage.setItem(LS_HIGH_KEY, nextStr);
      }
    } catch (e) {
      console.warn('[tth-hub] localStorage write failed:', e);
    }

    try {
      const ctx = tthCtx();
      if (ctx.extensionSettings) {
        ctx.extensionSettings[HUB_ID] = payload;
      } else if (window.extension_settings) {
        window.extension_settings[HUB_ID] = payload;
      }
      if (typeof ctx.saveSettingsDebounced === 'function') {
        try {
          ctx.saveSettingsDebounced();
        } catch (e) {
          console.warn('[tth-hub] saveSettingsDebounced failed:', e);
        }
      }
      if (
        typeof window.saveSettingsDebounced === 'function' &&
        window.saveSettingsDebounced !== ctx.saveSettingsDebounced
      ) {
        try {
          window.saveSettingsDebounced();
        } catch (e) {
          console.warn('[tth-hub] window.saveSettingsDebounced failed:', e);
        }
      }
      if (typeof ctx.saveSettings === 'function') {
        try {
          ctx.saveSettings();
        } catch (e) {
          console.warn('[tth-hub] saveSettings failed:', e);
        }
      }
    } catch (e) {
      console.warn('[tth-hub] extension_settings write failed:', e);
    }
  }

  function persistChatMetadata(appId, chatId, data) {
    try {
      const ctx = tthCtx();
      if (ctx.chatMetadata && typeof ctx.chatMetadata === 'object') {
        if (!ctx.chatMetadata.extensions || typeof ctx.chatMetadata.extensions !== 'object') {
          ctx.chatMetadata.extensions = {};
        }
        if (!ctx.chatMetadata.extensions[HUB_ID]) {
          ctx.chatMetadata.extensions[HUB_ID] = {};
        }
        ctx.chatMetadata.extensions[HUB_ID][appId] = deepClone(data);
      }
      // 聊天级保存优先级链（不 break，全执行）
      const fns = [
        ctx.saveChat,
        ctx.saveChatConditional,
        ctx.saveMetadata,
        ctx.saveMetadataDebounced,
      ];
      for (let i = 0; i < fns.length; i += 1) {
        if (typeof fns[i] === 'function') {
          try {
            fns[i]();
          } catch (e) {
            console.warn('[tth-hub] chat save hook failed:', e);
          }
        }
      }
    } catch (e) {
      console.warn('[tth-hub] persistChatMetadata failed:', e);
    }
    // 同步保留一份到命名空间 byChat 以便跨聊天索引和统一备份
    if (!hubStore.apps[appId]) hubStore.apps[appId] = { global: {}, byChat: {} };
    if (!hubStore.apps[appId].byChat) hubStore.apps[appId].byChat = {};
    hubStore.apps[appId].byChat[chatId] = deepClone(data);
    persistHubGlobal();
  }

  /* -------------------- 地基一：应用注册表 -------------------- */

  const appRegistry = [];
  const actionHandlers = new Map();

  function registerApp(appDef) {
    if (!appDef || !appDef.id) return;
    if (appRegistry.some((a) => a.id === appDef.id)) return;
    appRegistry.push(appDef);
  }

  function getActiveApps() {
    return appRegistry.filter((a) => a.implemented === true && a.enabled !== false);
  }

  function getAppById(id) {
    return appRegistry.find((a) => a.id === id) || null;
  }

  /* -------------------- 地基四：共用基件 (Shell API) -------------------- */

  const shellUi = {
    open: false,
    currentAppId: null, // null = 应用抽屉，否则进入对应应用面板
    modal: null,
    topBarWarned: false,
  };

  let rootEl = null;
  let fabEl = null;
  let backdropEl = null;
  let panelEl = null;
  let modalBackdropEl = null;
  let toastWrapEl = null;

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
        } catch (ignore) {
          // ignore
        }
      }, 2800);
    } catch (ignore) {
      // ignore
    }
  }

  function copyTextFallback(text) {
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        navigator.clipboard.writeText(text).catch(() => legacyCopy(text));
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

  function exportFile(filename, content, mime) {
    try {
      const blob = new Blob([content], { type: mime || 'application/octet-stream;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      a.style.display = 'none';
      document.body.appendChild(a);
      a.click();
      setTimeout(() => {
        try {
          a.remove();
          URL.revokeObjectURL(url);
        } catch (ignore) {
          // ignore
        }
      }, 1400);
      showToast('已开始下载：' + filename);
      return true;
    } catch (e) {
      console.warn('[tth-hub] exportFile download fallback:', e);
      if (typeof content === 'string') {
        const copied = copyTextFallback(content);
        showToast(
          copied
            ? '当前环境下载受限，已自动复制文本到剪贴板'
            : '下载被浏览器拦截，请允许下载后重试',
          !copied
        );
      } else {
        showToast('下载失败，请检查浏览器下载权限', true);
      }
      return false;
    }
  }

  function exportImage(canvas, filename) {
    if (!canvas) return;
    const fname = filename || 'tth-card.png';
    try {
      if (typeof canvas.toBlob === 'function') {
        canvas.toBlob((blob) => {
          if (!blob) {
            exportImageViaDataUrl(canvas, fname);
            return;
          }
          try {
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = fname;
            a.style.display = 'none';
            document.body.appendChild(a);
            a.click();
            setTimeout(() => {
              try {
                a.remove();
                URL.revokeObjectURL(url);
              } catch (ignore) {
                // ignore
              }
            }, 1500);
            showToast('图片已导出：' + fname);
          } catch (err) {
            exportImageViaDataUrl(canvas, fname);
          }
        }, 'image/png');
      } else {
        exportImageViaDataUrl(canvas, fname);
      }
    } catch (e) {
      console.warn('[tth-hub] exportImage error:', e);
      showToast('图片导出失败，请检查是否允许浏览器下载文件', true);
    }
  }

  function exportImageViaDataUrl(canvas, filename) {
    try {
      const dataUrl = canvas.toDataURL('image/png');
      const a = document.createElement('a');
      a.href = dataUrl;
      a.download = filename;
      a.style.display = 'none';
      document.body.appendChild(a);
      a.click();
      setTimeout(() => {
        try {
          a.remove();
        } catch (ignore) {
          // ignore
        }
      }, 1200);
      showToast('图片已通过备用通道导出：' + filename);
    } catch (e) {
      showToast('图片导出受限，请右键预览图选择“图片另存为”', true);
    }
  }

  function getChatMessagesSafe() {
    try {
      if (typeof window.getChatMessages === 'function') {
        const res = window.getChatMessages('0-end');
        if (Array.isArray(res) && res.length > 0) return res;
      }
    } catch (e) {
      console.warn('[tth-hub] getChatMessages fallback to ctx.chat:', e);
    }
    const ctx = tthCtx();
    return Array.isArray(ctx.chat) ? ctx.chat : [];
  }

  function getCurrentChatInfo() {
    const ctx = tthCtx();
    const isGroup = Boolean(ctx.groupId);
    let charObj = null;
    if (ctx.characterId !== undefined && ctx.characterId !== null && ctx.characters[ctx.characterId]) {
      charObj = ctx.characters[ctx.characterId];
    }
    const charName =
      String(charObj?.name || ctx.name2 || '').trim() ||
      (function () {
        const msgs = getChatMessagesSafe();
        for (let i = msgs.length - 1; i >= 0; i -= 1) {
          const m = msgs[i];
          if (m && !m.is_user && !m.is_system && m.role !== 'system' && m.name) {
            return String(m.name);
          }
        }
        return '当前角色';
      })();
    const charId = String(charObj?.avatar || charObj?.id || charName || 'char_default');
    const charAvatarUrl = charObj?.avatarUrl
      ? charObj.avatarUrl
      : charObj?.avatar && /\.(png|jpg|jpeg|webp)$/i.test(String(charObj.avatar))
        ? '/characters/' + encodeURIComponent(charObj.avatar)
        : '';
    return {
      chatId: String(ctx.chatId || charId),
      charId,
      charName,
      charAvatarUrl,
      userName: String(ctx.name1 || '你'),
      isGroup,
    };
  }

  function compressImageFileTo256(file, cb) {
    try {
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          try {
            const size = 256;
            const canvas = document.createElement('canvas');
            canvas.width = size;
            canvas.height = size;
            const c = canvas.getContext('2d');
            if (!c) return cb(null);
            const minSide = Math.min(img.width, img.height);
            const sx = (img.width - minSide) / 2;
            const sy = (img.height - minSide) / 2;
            c.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
            cb(canvas.toDataURL('image/jpeg', 0.86));
          } catch (err) {
            cb(null);
          }
        };
        img.onerror = () => cb(null);
        img.src = String(reader.result || '');
      };
      reader.onerror = () => cb(null);
      reader.readAsDataURL(file);
    } catch (e) {
      cb(null);
    }
  }

  const shellApi = {
    hubId: HUB_ID,
    hubVersion: HUB_VERSION,
    rootId: ROOT_ID,
    icons: ICONS,
    esc,
    genId,
    deepClone,
    clamp,
    formatDateKey,
    formatMonthKey,
    ctx: tthCtx,
    showToast,
    copyTextFallback,
    exportFile,
    exportImage,
    getChatMessagesSafe,
    getCurrentChatInfo,
    compressImageFileTo256,
    loadAppData(appId, scope, fallback) {
      const appBucket = hubStore.apps[appId] || { global: {}, byChat: {} };
      if (scope === 'global') {
        return appBucket.global && Object.keys(appBucket.global).length > 0
          ? deepClone(appBucket.global)
          : deepClone(fallback);
      }
      const chatId = scope;
      try {
        const ctx = tthCtx();
        const fromMeta = ctx.chatMetadata?.extensions?.[HUB_ID]?.[appId];
        if (fromMeta) return deepClone(fromMeta);
      } catch (ignore) {
        // ignore
      }
      if (appBucket.byChat && appBucket.byChat[chatId]) {
        return deepClone(appBucket.byChat[chatId]);
      }
      return deepClone(fallback);
    },
    saveAppData(appId, scope, data, opts) {
      if (!hubStore.apps[appId]) hubStore.apps[appId] = { global: {}, byChat: {} };
      if (scope === 'global') {
        hubStore.apps[appId].global = deepClone(data);
        persistHubGlobal(opts);
      } else {
        persistChatMetadata(appId, scope, data);
      }
    },
    loadAppSettings(appId, defaults) {
      const stored = hubStore.settings[appId];
      return Object.assign({}, deepClone(defaults), stored && typeof stored === 'object' ? deepClone(stored) : {});
    },
    saveAppSettings(appId, settings) {
      hubStore.settings[appId] = deepClone(settings);
      persistHubGlobal();
    },
    registerActions(map) {
      Object.keys(map).forEach((k) => {
        actionHandlers.set(k, map[k]);
      });
    },
    openModal(modalConfig) {
      shellUi.modal = modalConfig;
      renderModal();
    },
    closeModal() {
      shellUi.modal = null;
      if (modalBackdropEl) {
        modalBackdropEl.hidden = true;
        modalBackdropEl.innerHTML = '';
      }
    },
    refreshPanel() {
      if (shellUi.open) renderMainPanel();
    },
    closePanel() {
      closeMainPanel();
    },
    openDrawer() {
      shellUi.currentAppId = null;
      openMainPanel();
    },
    openApp(appId) {
      shellUi.currentAppId = appId;
      openMainPanel();
    },
  };

  /* -------------------- 主题同步与入口挂载 -------------------- */

  function syncThemeMode() {
    try {
      if (!rootEl) return;
      const mode = hubStore.settings.shell?.themeMode || 'auto';
      if (mode === 'light') {
        rootEl.classList.add('tth-light');
        return;
      }
      if (mode === 'dark') {
        rootEl.classList.remove('tth-light');
        return;
      }
      const bg = window.getComputedStyle(document.body).backgroundColor || '';
      const m = bg.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
      if (m) {
        const lum = (0.299 * Number(m[1]) + 0.587 * Number(m[2]) + 0.114 * Number(m[3])) / 255;
        rootEl.classList.toggle('tth-light', lum > 0.62);
      }
    } catch (ignore) {
      // ignore
    }
  }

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
      const s = hubStore.settings.shell || DEFAULT_SHELL_SETTINGS;
      const existing = document.getElementById(TOP_BTN_ID);
      if (!s.enableTopButton) {
        if (existing) existing.remove();
        return;
      }
      const container = findTopBarContainer();
      if (!container) {
        if (existing) existing.remove();
        if (!shellUi.topBarWarned) {
          shellUi.topBarWarned = true;
          showToast('未检测到酒馆顶栏容器，已保留悬浮球与扩展设置入口');
        }
        return;
      }
      if (existing && existing.parentElement === container) return;
      if (existing) existing.remove();
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.id = TOP_BTN_ID;
      btn.className = 'tth-top-btn';
      btn.setAttribute('data-tth-action', 'shell:toggle-panel');
      btn.setAttribute('title', '打开酒馆小应用集合');
      btn.innerHTML = ICONS.grid + '<span>小应用</span>';
      container.appendChild(btn);
    } catch (e) {
      console.warn('[tth-hub] syncTopBarButton failed:', e);
    }
  }

  function syncExtSettingsEntry() {
    try {
      const s = hubStore.settings.shell || DEFAULT_SHELL_SETTINGS;
      const existing = document.getElementById(EXT_ENTRY_ID);
      if (!s.enableExtSettingsEntry) {
        if (existing) existing.remove();
        return;
      }
      const host =
        document.querySelector('#extensions_settings2') ||
        document.querySelector('#extensions_settings');
      if (!host || host.closest('#' + ROOT_ID)) return;
      if (existing && existing.parentElement === host) return;
      if (existing) existing.remove();

      const block = document.createElement('div');
      block.id = EXT_ENTRY_ID;
      block.className = 'tth-ext-entry';
      block.innerHTML =
        '<div><strong>酒馆小应用集合 (TTH)</strong><div style="font-size:12px;opacity:.75;">包含小剧场库、聊天纪念册与统一备份</div></div>' +
        '<button type="button" class="tth-ext-entry-btn" data-tth-action="shell:open-drawer">' +
        ICONS.grid +
        '<span>打开应用抽屉</span></button>';
      host.appendChild(block);
    } catch (e) {
      console.warn('[tth-hub] syncExtSettingsEntry failed:', e);
    }
  }

  function clampFabPos(x, y) {
    const s = hubStore.settings.shell || DEFAULT_SHELL_SETTINGS;
    const w = fabEl?.offsetWidth || s.fabSize || 52;
    const h = fabEl?.offsetHeight || s.fabSize || 52;
    return {
      x: clamp(Math.round(x), 8, Math.max(8, window.innerWidth - w - 8)),
      y: clamp(Math.round(y), 8, Math.max(8, window.innerHeight - h - 8)),
    };
  }

  function applyShellSettingsToDOM() {
    const s = hubStore.settings.shell || DEFAULT_SHELL_SETTINGS;
    if (panelEl) {
      panelEl.style.setProperty('--tth-panel-w', clamp(Number(s.panelWidth) || 800, 360, 1040) + 'px');
      panelEl.style.setProperty('--tth-panel-h', clamp(Number(s.panelHeight) || 660, 420, 900) + 'px');
    }
    if (fabEl) {
      const size = clamp(Number(s.fabSize) || 52, 40, 88);
      fabEl.style.width = size + 'px';
      fabEl.style.height = size + 'px';
      fabEl.hidden = !s.enableFab;
      const defX = window.innerWidth - size - 18;
      const defY = Math.max(80, Math.round(window.innerHeight * 0.68));
      const pos = clampFabPos(
        s.fabPos && typeof s.fabPos.x === 'number' ? s.fabPos.x : defX,
        s.fabPos && typeof s.fabPos.y === 'number' ? s.fabPos.y : defY
      );
      fabEl.style.left = pos.x + 'px';
      fabEl.style.top = pos.y + 'px';
    }
    syncTopBarButton();
    syncExtSettingsEntry();
    syncThemeMode();
  }

  function bindFabDrag() {
    if (!fabEl) return;
    let dragging = false;
    let moved = false;
    let startX = 0;
    let startY = 0;
    let origX = 0;
    let origY = 0;
    let pointerId = null;

    fabEl.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      dragging = true;
      moved = false;
      pointerId = e.pointerId;
      startX = e.clientX;
      startY = e.clientY;
      const r = fabEl.getBoundingClientRect();
      origX = r.left;
      origY = r.top;
      try {
        fabEl.setPointerCapture(e.pointerId);
      } catch (ignore) {
        // ignore
      }
    });

    fabEl.addEventListener('pointermove', (e) => {
      if (!dragging || e.pointerId !== pointerId) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      if (!moved && Math.hypot(dx, dy) > 6) {
        moved = true;
        fabEl.classList.add('tth-dragging');
      }
      if (moved) {
        const pos = clampFabPos(origX + dx, origY + dy);
        fabEl.style.left = pos.x + 'px';
        fabEl.style.top = pos.y + 'px';
      }
    });

    function endDrag(e, cancelled) {
      if (!dragging || e.pointerId !== pointerId) return;
      dragging = false;
      fabEl.classList.remove('tth-dragging');
      try {
        fabEl.releasePointerCapture(e.pointerId);
      } catch (ignore) {
        // ignore
      }
      if (moved) {
        const r = fabEl.getBoundingClientRect();
        hubStore.settings.shell.fabPos = clampFabPos(r.left, r.top);
        persistHubGlobal();
      } else if (!cancelled) {
        if (shellUi.open) {
          closeMainPanel();
        } else {
          shellUi.currentAppId = null;
          openMainPanel();
        }
      }
      pointerId = null;
    }

    fabEl.addEventListener('pointerup', (e) => endDrag(e, false));
    fabEl.addEventListener('pointercancel', (e) => endDrag(e, true));
  }

  /* -------------------- 地基三：统一备份容器 -------------------- */

  function buildUnifiedBackup() {
    const appsPayload = deepClone(hubStore.unknownAppBackups || {});
    const apps = getActiveApps();
    for (let i = 0; i < apps.length; i += 1) {
      const app = apps[i];
      try {
        appsPayload[app.id] =
          typeof app.exportBackup === 'function'
            ? app.exportBackup(shellApi)
            : {
                global: hubStore.apps[app.id]?.global || {},
                byChat: hubStore.apps[app.id]?.byChat || {},
                settings: hubStore.settings[app.id] || {},
              };
      } catch (e) {
        console.warn('[tth-hub] exportBackup failed for', app.id, e);
      }
    }
    return {
      schemaVersion: SCHEMA_VERSION,
      hubVersion: HUB_VERSION,
      exportedAt: new Date().toISOString(),
      shellSettings: deepClone(hubStore.settings.shell || DEFAULT_SHELL_SETTINGS),
      apps: appsPayload,
    };
  }

  let backupImportDraft = null;

  function prepareUnifiedImport(jsonText) {
    const parsed = safeParseJson(jsonText);
    if (!parsed || typeof parsed !== 'object' || !parsed.apps || typeof parsed.apps !== 'object') {
      showToast('备份校验失败：不是有效的集合备份 JSON（缺少 apps 节点），未改动现有数据', true);
      return null;
    }

    const appKeys = Object.keys(parsed.apps);
    const knownReports = [];
    const unknownKeys = [];

    for (let i = 0; i < appKeys.length; i += 1) {
      const key = appKeys[i];
      const app = getAppById(key);
      if (app && app.implemented) {
        let prep = null;
        try {
          prep =
            typeof app.prepareImport === 'function'
              ? app.prepareImport(parsed.apps[key], shellApi)
              : { rawSection: parsed.apps[key], summary: '按默认规则合并导入' };
        } catch (e) {
          console.warn('[tth-hub] prepareImport error for', key, e);
        }
        knownReports.push({ appId: key, appName: app.name, prep });
      } else {
        unknownKeys.push(key);
      }
    }

    return {
      parsed,
      knownReports,
      unknownKeys,
      overwriteShellSettings: Boolean(parsed.shellSettings),
    };
  }

  function commitUnifiedImport(draft) {
    if (!draft) return;
    const summaryParts = [];

    // 1. 分发给已注册应用各自合并
    for (let i = 0; i < draft.knownReports.length; i += 1) {
      const rep = draft.knownReports[i];
      const app = getAppById(rep.appId);
      if (!app) continue;
      try {
        if (typeof app.applyImport === 'function') {
          const msg = app.applyImport(rep.prep, shellApi);
          if (msg) summaryParts.push(app.name + '：' + msg);
        }
      } catch (e) {
        console.warn('[tth-hub] applyImport failed for', rep.appId, e);
      }
    }

    // 2. 未知 appId 原样保留，不丢弃、不报错
    if (!hubStore.unknownAppBackups) hubStore.unknownAppBackups = {};
    for (let i = 0; i < draft.unknownKeys.length; i += 1) {
      const k = draft.unknownKeys[i];
      hubStore.unknownAppBackups[k] = deepClone(draft.parsed.apps[k]);
    }
    if (draft.unknownKeys.length > 0) {
      summaryParts.push('原样保留未知应用节 ' + draft.unknownKeys.length + ' 个（' + draft.unknownKeys.join('、') + '）');
    }

    // 3. 壳设置（若文件包含）
    if (draft.overwriteShellSettings && draft.parsed.shellSettings) {
      hubStore.settings.shell = Object.assign(
        {},
        deepClone(DEFAULT_SHELL_SETTINGS),
        draft.parsed.shellSettings
      );
    }

    persistHubGlobal();
    applyShellSettingsToDOM();
    backupImportDraft = null;
    shellApi.closeModal();
    renderMainPanel();
    showToast('统一备份导入完成：' + (summaryParts.join('；') || '已同步'));
  }

  /* -------------------- 主面板与弹窗渲染 -------------------- */

  function openMainPanel() {
    shellUi.open = true;
    syncThemeMode();
    if (backdropEl) {
      backdropEl.hidden = false;
      requestAnimationFrame(() => {
        if (backdropEl) backdropEl.classList.add('tth-open');
      });
    }
    if (shellUi.currentAppId) {
      const app = getAppById(shellUi.currentAppId);
      if (app && typeof app.onOpen === 'function') {
        try {
          app.onOpen(shellApi);
        } catch (e) {
          console.warn('[tth-hub] app.onOpen error:', e);
        }
      }
    }
    renderMainPanel();
  }

  function closeMainPanel() {
    shellUi.open = false;
    if (backdropEl) {
      backdropEl.classList.remove('tth-open');
      backdropEl.hidden = true;
    }
  }

  function renderDrawerBody() {
    const apps = getActiveApps();
    const cardsHtml = apps
      .map((app) => {
        let meta = '';
        try {
          meta = typeof app.getSummary === 'function' ? app.getSummary(shellApi) : '';
        } catch (ignore) {
          // ignore
        }
        return (
          '<button type="button" class="tth-app-card" data-tth-action="shell:enter-app" data-id="' +
          esc(app.id) +
          '">' +
          '<div class="tth-app-card-head">' +
          '<span class="tth-app-icon">' +
          (app.icon || ICONS.grid) +
          '</span>' +
          '<div>' +
          '<div class="tth-app-name">' +
          esc(app.name) +
          '</div>' +
          (meta ? '<div class="tth-app-meta">' + esc(meta) + '</div>' : '') +
          '</div>' +
          '</div>' +
          '<div class="tth-app-desc">' +
          esc(app.description || '') +
          '</div>' +
          '</button>'
        );
      })
      .join('');

    const unknownCount = Object.keys(hubStore.unknownAppBackups || {}).length;

    return (
      '<div class="tth-scroll">' +
      '<div class="tth-note">选择一个已启用的小应用进入。备份还原与入口设置在右上角统一管理，未来新增应用后自动出现在此抽屉中。</div>' +
      '<div class="tth-drawer-grid">' +
      cardsHtml +
      '</div>' +
      (unknownCount > 0
        ? '<div class="tth-sub-card"><span class="tth-note">备份容器当前暂存了 ' +
          unknownCount +
          ' 个未安装应用的保留数据节（' +
          esc(Object.keys(hubStore.unknownAppBackups).join('、')) +
          '），未来装上对应应用后可直接继承。</span></div>'
        : '') +
      '</div>'
    );
  }

  function renderMainPanel() {
    if (!panelEl) return;
    const activeApp = shellUi.currentAppId ? getAppById(shellUi.currentAppId) : null;

    // 保留搜索框焦点
    const activeEl = document.activeElement;
    const keepFocusId = activeEl && panelEl.contains(activeEl) ? activeEl.id : null;
    const selStart = activeEl && typeof activeEl.selectionStart === 'number' ? activeEl.selectionStart : null;
    const selEnd = activeEl && typeof activeEl.selectionEnd === 'number' ? activeEl.selectionEnd : null;

    const leftHeaderHtml = activeApp
      ? '<button type="button" class="tth-btn tth-btn-ghost" data-tth-action="shell:back-drawer" title="返回应用抽屉">' +
        ICONS.back +
        '<span>应用抽屉</span></button>' +
        '<span class="tth-shell-title">' +
        (activeApp.icon || ICONS.grid) +
        '<span>' +
        esc(activeApp.name) +
        '</span></span>'
      : '<span class="tth-shell-title">' +
        ICONS.grid +
        '<span>酒馆小应用集合</span></span>';

    panelEl.innerHTML =
      '<div class="tth-shell-bar">' +
      '<div class="tth-row" style="min-width:0;">' +
      leftHeaderHtml +
      '</div>' +
      '<div class="tth-shell-actions">' +
      '<button type="button" class="tth-btn" data-tth-action="shell:open-backup" title="整套集合备份与还原">' +
      ICONS.backup +
      '<span>统一备份</span></button>' +
      '<button type="button" class="tth-icon-btn" data-tth-action="shell:open-settings" title="集合与各应用设置">' +
      ICONS.settings +
      '</button>' +
      '<button type="button" class="tth-icon-btn" data-tth-action="shell:close-panel" title="关闭">' +
      ICONS.close +
      '</button>' +
      '</div>' +
      '</div>' +
      '<div id="tth-shell-body" class="tth-shell-body"></div>' +
      '<div class="tth-footer">' +
      '<span>酒馆小应用集合 v' +
      esc(HUB_VERSION) +
      '</span>' +
      '<span>命名空间 tth · 已启用 ' +
      getActiveApps().length +
      ' 个应用</span>' +
      '</div>';

    const bodyEl = panelEl.querySelector('#tth-shell-body');
    if (bodyEl) {
      if (!activeApp) {
        bodyEl.innerHTML = renderDrawerBody();
      } else {
        try {
          activeApp.renderPanel(bodyEl, shellApi);
        } catch (e) {
          console.warn('[tth-hub] renderPanel failed for', activeApp.id, e);
          bodyEl.innerHTML =
            '<div class="tth-scroll"><div class="tth-sub-card">该应用界面渲染异常，已隔离错误，不影响其他应用与酒馆。</div></div>';
        }
      }
    }

    if (keepFocusId) {
      const nextEl = document.getElementById(keepFocusId);
      if (nextEl) {
        nextEl.focus();
        try {
          if (selStart !== null && selEnd !== null && typeof nextEl.setSelectionRange === 'function') {
            nextEl.setSelectionRange(selStart, selEnd);
          }
        } catch (ignore) {
          // ignore
        }
      }
    }
  }

  function renderModal() {
    if (!modalBackdropEl || !shellUi.modal) return;
    const m = shellUi.modal;
    modalBackdropEl.hidden = false;
    modalBackdropEl.innerHTML =
      '<div class="tth-modal' +
      (m.wide ? ' tth-modal-wide' : '') +
      '" role="dialog" aria-modal="true">' +
      '<div class="tth-modal-header">' +
      '<h3 class="tth-modal-title">' +
      esc(m.title || '') +
      '</h3>' +
      '<button type="button" class="tth-icon-btn" data-tth-action="shell:close-modal" title="关闭">' +
      ICONS.close +
      '</button>' +
      '</div>' +
      '<div class="tth-modal-body">' +
      (m.bodyHtml || '') +
      '</div>' +
      '<div class="tth-modal-footer">' +
      (m.footerHtml || '') +
      '</div>' +
      '</div>';

    if (typeof m.afterRender === 'function') {
      try {
        m.afterRender(modalBackdropEl);
      } catch (e) {
        console.warn('[tth-hub] modal afterRender error:', e);
      }
    }
  }

  /* -------------------- 壳级设置与统一备份弹窗 -------------------- */

  function openShellSettingsModal() {
    const s = hubStore.settings.shell || DEFAULT_SHELL_SETTINGS;
    const apps = getActiveApps();
    const appBlocks = apps
      .map((app) => {
        if (typeof app.renderSettingsBlock !== 'function') return '';
        try {
          return (
            '<div class="tth-sub-card">' +
            '<strong>' +
            esc(app.name) +
            ' 设置</strong>' +
            app.renderSettingsBlock(shellApi) +
            '</div>'
          );
        } catch (e) {
          return '';
        }
      })
      .join('');

    const changelogHtml = HUB_CHANGELOG.map(
      (c) =>
        '<div class="tth-sub-card"><div class="tth-between"><strong>v' +
        esc(c.version) +
        '</strong><span class="tth-note">' +
        esc(c.date) +
        '</span></div><ul style="margin:4px 0 0 18px;padding:0;font-size:12px;color:var(--tth-muted);">' +
        c.items.map((it) => '<li>' + esc(it) + '</li>').join('') +
        '</ul></div>'
    ).join('');

    shellApi.openModal({
      wide: true,
      title: '集合设置与各应用设置',
      bodyHtml:
        '<div class="tth-sub-card">' +
        '<strong>集合壳入口开关</strong>' +
        '<div class="tth-row" style="gap:14px;">' +
        '<label class="tth-switch"><input id="tth-sh-fab" type="checkbox"' +
        (s.enableFab ? ' checked' : '') +
        ' /><span>悬浮球</span></label>' +
        '<label class="tth-switch"><input id="tth-sh-top" type="checkbox"' +
        (s.enableTopButton ? ' checked' : '') +
        ' /><span>顶栏按钮</span></label>' +
        '<label class="tth-switch"><input id="tth-sh-ext" type="checkbox"' +
        (s.enableExtSettingsEntry ? ' checked' : '') +
        ' /><span>酒馆扩展设置页入口</span></label>' +
        '</div>' +
        '<span class="tth-note">若关闭全部悬浮球与顶栏入口，仍可在“设置 → 扩展”中找到打开按钮。</span>' +
        '</div>' +
        '<div class="tth-sub-card">' +
        '<strong>外观与尺寸</strong>' +
        '<div class="tth-field"><div class="tth-label-row"><span>主题模式</span></div>' +
        '<select id="tth-sh-theme" class="tth-select" style="width:100%;">' +
        '<option value="auto"' +
        (s.themeMode === 'auto' ? ' selected' : '') +
        '>自动跟随酒馆主题</option>' +
        '<option value="dark"' +
        (s.themeMode === 'dark' ? ' selected' : '') +
        '>强制深色</option>' +
        '<option value="light"' +
        (s.themeMode === 'light' ? ' selected' : '') +
        '>强制浅色</option>' +
        '</select></div>' +
        '<div class="tth-field"><div class="tth-label-row"><span>悬浮球大小</span><span id="tth-sh-fab-val" class="tth-range-val">' +
        s.fabSize +
        'px</span></div><div class="tth-range-row"><input id="tth-sh-fab-size" type="range" min="40" max="88" step="2" value="' +
        s.fabSize +
        '" /></div></div>' +
        '<div class="tth-field"><div class="tth-label-row"><span>面板宽度</span><span id="tth-sh-pw-val" class="tth-range-val">' +
        s.panelWidth +
        'px</span></div><div class="tth-range-row"><input id="tth-sh-pw" type="range" min="380" max="1040" step="10" value="' +
        s.panelWidth +
        '" /></div></div>' +
        '<div class="tth-field"><div class="tth-label-row"><span>面板高度</span><span id="tth-sh-ph-val" class="tth-range-val">' +
        s.panelHeight +
        'px</span></div><div class="tth-range-row"><input id="tth-sh-ph" type="range" min="420" max="900" step="10" value="' +
        s.panelHeight +
        '" /></div></div>' +
        '</div>' +
        appBlocks +
        '<details><summary style="cursor:pointer;font-size:12.5px;color:var(--tth-muted);">版本与更新日志（v' +
        esc(HUB_VERSION) +
        '）</summary><div class="tth-sub-list" style="margin-top:8px;">' +
        changelogHtml +
        '</div></details>',
      footerHtml:
        '<button type="button" class="tth-btn tth-btn-danger" data-tth-action="shell:reset-settings">恢复默认设置</button>' +
        '<div style="flex:1 1 auto;"></div>' +
        '<button type="button" class="tth-btn" data-tth-action="shell:close-modal">关闭</button>' +
        '<button type="button" class="tth-btn tth-btn-primary" data-tth-action="shell:save-settings">' +
        ICONS.check +
        '<span>保存设置</span></button>',
    });
  }

  function openShellBackupModal() {
    if (backupImportDraft) {
      const draft = backupImportDraft;
      const sectionsHtml = draft.knownReports
        .map((rep) => {
          const app = getAppById(rep.appId);
          const customPreview =
            app && typeof app.renderImportPreview === 'function'
              ? app.renderImportPreview(rep.prep, shellApi)
              : '<div class="tth-note">' + esc(rep.prep?.summary || '准备导入') + '</div>';
          return (
            '<div class="tth-sub-card">' +
            '<strong>应用节：' +
            esc(rep.appName) +
            '（' +
            esc(rep.appId) +
            '）</strong>' +
            customPreview +
            '</div>'
          );
        })
        .join('');

      const unknownHtml =
        draft.unknownKeys.length > 0
          ? '<div class="tth-sub-card"><strong>未安装应用的保留节（' +
            draft.unknownKeys.length +
            ' 个）</strong><span class="tth-note">检测到未知应用键：' +
            esc(draft.unknownKeys.join('、')) +
            '。导入时将原样保留不丢弃，也不会报错。</span></div>'
          : '';

      shellApi.openModal({
        wide: true,
        title: '统一备份导入预览',
        bodyHtml:
          '<div class="tth-note">各应用只读取自己那一节并按各自策略合并；壳设置与小剧场设置以备份文件为准。</div>' +
          sectionsHtml +
          unknownHtml,
        footerHtml:
          '<button type="button" class="tth-btn" data-tth-action="shell:backup-back">返回</button>' +
          '<button type="button" class="tth-btn tth-btn-primary" data-tth-action="shell:backup-commit">' +
          ICONS.check +
          '<span>确认执行导入</span></button>',
      });
      return;
    }

    const apps = getActiveApps();
    const summaryText = apps
      .map((a) => {
        const s = typeof a.getSummary === 'function' ? a.getSummary(shellApi) : '';
        return a.name + (s ? '（' + s + '）' : '');
      })
      .join(' · ');

    shellApi.openModal({
      wide: true,
      title: '统一备份与还原（集合级）',
      bodyHtml:
        '<div class="tth-sub-card">' +
        '<strong>导出整套集合 JSON</strong>' +
        '<span class="tth-note">一次打包所有已启用应用与未知保留节：' +
        esc(summaryText) +
        '</span>' +
        '<div class="tth-row">' +
        '<button type="button" class="tth-btn tth-btn-primary" data-tth-action="shell:backup-export">' +
        ICONS.download +
        '<span>导出统一备份 .json</span></button>' +
        '<button type="button" class="tth-btn" data-tth-action="shell:backup-copy">' +
        ICONS.copy +
        '<span>复制备份 JSON（备选）</span></button>' +
        '</div></div>' +
        '<div class="tth-sub-card">' +
        '<strong>导入统一备份 JSON</strong>' +
        '<span class="tth-note">结构校验失败不会改动现有数据；未知 appId 节点原样保留；小剧场重复项标红默认不勾。</span>' +
        '<div class="tth-row">' +
        '<label class="tth-btn tth-btn-primary" style="cursor:pointer;">' +
        ICONS.upload +
        '<span>选择 .json 文件</span>' +
        '<input id="tth-sh-backup-file" type="file" accept=".json,application/json" style="display:none;" />' +
        '</label>' +
        '</div>' +
        '<div class="tth-divider"></div>' +
        '<div class="tth-field">' +
        '<div class="tth-label-row"><label for="tth-sh-backup-paste">或直接粘贴备份 JSON 文本（适合测试未知 appId 保留或移动端导入）</label></div>' +
        '<textarea id="tth-sh-backup-paste" class="tth-textarea" style="min-height:92px;" placeholder="粘贴集合备份 JSON..."></textarea>' +
        '<div style="display:flex;justify-content:flex-end;">' +
        '<button type="button" class="tth-btn" data-tth-action="shell:backup-parse-paste">校验并预览</button>' +
        '</div></div></div>',
      footerHtml:
        '<button type="button" class="tth-btn" data-tth-action="shell:close-modal">关闭</button>',
    });
  }

  /* -------------------- 壳级事件注册与 document 委托 -------------------- */

  shellApi.registerActions({
    'shell:toggle-panel': () => {
      if (shellUi.open) closeMainPanel();
      else {
        shellUi.currentAppId = null;
        openMainPanel();
      }
    },
    'shell:open-drawer': () => {
      shellUi.currentAppId = null;
      openMainPanel();
    },
    'shell:close-panel': () => closeMainPanel(),
    'shell:close-modal': () => {
      backupImportDraft = null;
      shellApi.closeModal();
    },
    'shell:back-drawer': () => {
      shellUi.currentAppId = null;
      renderMainPanel();
    },
    'shell:enter-app': (el) => {
      const id = el.getAttribute('data-id');
      if (!id) return;
      shellUi.currentAppId = id;
      const app = getAppById(id);
      if (app && typeof app.onOpen === 'function') {
        try {
          app.onOpen(shellApi);
        } catch (e) {
          console.warn('[tth-hub] onOpen error:', e);
        }
      }
      renderMainPanel();
    },
    'shell:open-settings': () => openShellSettingsModal(),
    'shell:save-settings': () => {
      const s = hubStore.settings.shell;
      s.enableFab = Boolean(document.getElementById('tth-sh-fab')?.checked);
      s.enableTopButton = Boolean(document.getElementById('tth-sh-top')?.checked);
      s.enableExtSettingsEntry = Boolean(document.getElementById('tth-sh-ext')?.checked);
      s.themeMode = document.getElementById('tth-sh-theme')?.value || 'auto';
      s.fabSize = clamp(Number(document.getElementById('tth-sh-fab-size')?.value) || 52, 40, 88);
      s.panelWidth = clamp(Number(document.getElementById('tth-sh-pw')?.value) || 800, 380, 1040);
      s.panelHeight = clamp(Number(document.getElementById('tth-sh-ph')?.value) || 660, 420, 900);
      shellUi.topBarWarned = false;

      getActiveApps().forEach((app) => {
        if (typeof app.saveSettingsFromModal === 'function') {
          try {
            app.saveSettingsFromModal(shellApi);
          } catch (e) {
            console.warn('[tth-hub] saveSettingsFromModal error:', app.id, e);
          }
        }
      });

      persistHubGlobal();
      applyShellSettingsToDOM();
      shellApi.closeModal();
      renderMainPanel();
      showToast('设置已保存并立即生效');
    },
    'shell:reset-settings': () => {
      hubStore.settings.shell = deepClone(DEFAULT_SHELL_SETTINGS);
      getActiveApps().forEach((app) => {
        if (typeof app.resetSettings === 'function') {
          try {
            app.resetSettings(shellApi);
          } catch (ignore) {
            // ignore
          }
        }
      });
      persistHubGlobal();
      applyShellSettingsToDOM();
      openShellSettingsModal();
      renderMainPanel();
      showToast('已恢复壳与各应用默认设置');
    },
    'shell:open-backup': () => {
      backupImportDraft = null;
      openShellBackupModal();
    },
    'shell:backup-export': () => {
      const payload = buildUnifiedBackup();
      const now = new Date();
      const p = (n) => String(n).padStart(2, '0');
      const fname =
        'tth-hub-backup-' +
        now.getFullYear() +
        p(now.getMonth() + 1) +
        p(now.getDate()) +
        '-' +
        p(now.getHours()) +
        p(now.getMinutes()) +
        '.json';
      exportFile(fname, JSON.stringify(payload, null, 2), 'application/json;charset=utf-8');
    },
    'shell:backup-copy': () => {
      const ok = copyTextFallback(JSON.stringify(buildUnifiedBackup(), null, 2));
      showToast(ok ? '已复制统一备份 JSON 到剪贴板' : '复制失败', !ok);
    },
    'shell:backup-parse-paste': () => {
      const ta = document.getElementById('tth-sh-backup-paste');
      const raw = String(ta?.value || '').trim();
      if (!raw) {
        showToast('请先粘贴 JSON 内容', true);
        return;
      }
      const draft = prepareUnifiedImport(raw);
      if (!draft) return;
      backupImportDraft = draft;
      openShellBackupModal();
    },
    'shell:backup-back': () => {
      backupImportDraft = null;
      openShellBackupModal();
    },
    'shell:backup-commit': () => {
      commitUnifiedImport(backupImportDraft);
    },
    'shell:recovery-restore': () => {
      if (pendingRecovery && pendingRecovery.snapshot) {
        hubStore = deepClone(pendingRecovery.snapshot);
        pendingRecovery = null;
        persistHubGlobal();
        getActiveApps().forEach((a) => {
          try {
            if (typeof a.reload === 'function') a.reload(shellApi);
          } catch (ignore) {
            // ignore
          }
        });
        applyShellSettingsToDOM();
        shellApi.closeModal();
        renderMainPanel();
        showToast('已从快照恢复集合数据');
      }
    },
    'shell:recovery-dismiss': () => {
      pendingRecovery = null;
      persistHubGlobal({ intentionalShrink: true });
      shellApi.closeModal();
      showToast('已忽略提示并保留当前数据');
    },
  });

  function bindGlobalDelegation() {
    document.addEventListener('click', (e) => {
      try {
        const target = e.target;
        if (!(target instanceof Element)) return;

        const externalBtn = target.closest('#' + TOP_BTN_ID + ', #' + EXT_ENTRY_ID + ' [data-tth-action]');
        if (externalBtn) {
          e.preventDefault();
          e.stopPropagation();
          const act = externalBtn.getAttribute('data-tth-action');
          const fn = actionHandlers.get(act);
          if (fn) fn(externalBtn, e);
          return;
        }

        if (!rootEl || !rootEl.contains(target)) return;

        if (target === modalBackdropEl) {
          e.stopPropagation();
          backupImportDraft = null;
          shellApi.closeModal();
          return;
        }
        if (target === backdropEl) {
          e.stopPropagation();
          closeMainPanel();
          return;
        }

        const actionEl = target.closest('[data-tth-action]');
        if (!actionEl) return;
        const action = actionEl.getAttribute('data-tth-action');
        if (actionEl.tagName === 'INPUT' && actionEl.getAttribute('type') === 'checkbox') {
          e.stopPropagation();
          return;
        }
        const handler = actionHandlers.get(action);
        if (!handler) return;
        e.preventDefault();
        e.stopPropagation();
        handler(actionEl, e);
      } catch (err) {
        console.warn('[tth-hub] click delegation error:', err);
      }
    });

    document.addEventListener('input', (e) => {
      try {
        const target = e.target;
        if (!(target instanceof Element) || !rootEl || !rootEl.contains(target)) return;
        if (target.id === 'tth-sh-fab-size') {
          const el = document.getElementById('tth-sh-fab-val');
          if (el) el.textContent = target.value + 'px';
          return;
        }
        if (target.id === 'tth-sh-pw') {
          const el = document.getElementById('tth-sh-pw-val');
          if (el) el.textContent = target.value + 'px';
          return;
        }
        if (target.id === 'tth-sh-ph') {
          const el = document.getElementById('tth-sh-ph-val');
          if (el) el.textContent = target.value + 'px';
          return;
        }
        const act = target.getAttribute('data-tth-input');
        if (act && actionHandlers.has(act)) {
          actionHandlers.get(act)(target, e);
        }
      } catch (err) {
        console.warn('[tth-hub] input error:', err);
      }
    });

    document.addEventListener('change', (e) => {
      try {
        const target = e.target;
        if (!(target instanceof Element) || !rootEl || !rootEl.contains(target)) return;
        if (target.id === 'tth-sh-backup-file' && target.files && target.files[0]) {
          const reader = new FileReader();
          reader.onload = () => {
            const draft = prepareUnifiedImport(String(reader.result || ''));
            if (!draft) return;
            backupImportDraft = draft;
            openShellBackupModal();
          };
          reader.readAsText(target.files[0], 'utf-8');
          return;
        }
        const act = target.getAttribute('data-tth-change') || target.getAttribute('data-tth-action');
        if (act && actionHandlers.has(act)) {
          actionHandlers.get(act)(target, e);
        }
      } catch (err) {
        console.warn('[tth-hub] change error:', err);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      if (shellUi.modal) {
        e.stopPropagation();
        backupImportDraft = null;
        shellApi.closeModal();
      } else if (shellUi.open) {
        e.stopPropagation();
        closeMainPanel();
      }
    });

    window.addEventListener('resize', () => {
      try {
        applyShellSettingsToDOM();
      } catch (ignore) {
        // ignore
      }
    });
  }

  /* ============================================================================
   * 应用 1：小剧场库 (xiaoJuchang)
   * 存储命名空间：tth.apps.xiaoJuchang.global / tth.settings.xiaoJuchang
   * ============================================================================ */

  (function defineXiaoJuchangApp() {
    const APP_ID = 'xiaoJuchang';
    const DEFAULT_SET = { defaultSort: 'time_desc', tagFilterMode: 'and' };
    let data = { dramas: [], tags: [], phrases: [] };
    let settings = deepClone(DEFAULT_SET);

    const st = {
      search: '',
      sort: 'time_desc',
      filterTagIds: [],
      tagFilterMode: 'and',
      selectedIds: new Set(),
      lastRandomId: null,
      editor: null,
      editorCursor: { start: 0, end: 0 },
      phrasePickerOpen: false,
      batchImp: null,
      batchDel: null,
      batchPhrase: null,
    };

    function load() {
      const raw = shellApi.loadAppData(APP_ID, 'global', { dramas: [], tags: [], phrases: [] });
      data = {
        dramas: Array.isArray(raw.dramas) ? raw.dramas : [],
        tags: Array.isArray(raw.tags) ? raw.tags : [],
        phrases: Array.isArray(raw.phrases) ? raw.phrases : [],
      };
      settings = shellApi.loadAppSettings(APP_ID, DEFAULT_SET);
      st.sort = settings.defaultSort || 'time_desc';
      st.tagFilterMode = settings.tagFilterMode === 'or' ? 'or' : 'and';
    }

    function save(opts) {
      shellApi.saveAppData(APP_ID, 'global', data, opts);
    }

    function titleSet(excludeId) {
      const set = new Set();
      data.dramas.forEach((d) => {
        if (!excludeId || d.id !== excludeId) set.add(String(d.title || '').trim());
      });
      return set;
    }

    function uniqueTitle(raw, set) {
      const base = String(raw || '').trim() || '未命名小剧场';
      if (!set.has(base)) return base;
      let i = 1;
      while (set.has(base + ' (' + i + ')')) i += 1;
      return base + ' (' + i + ')';
    }

    function filteredDramas() {
      const kw = st.search.trim().toLowerCase();
      const list = data.dramas.filter((d) => {
        if (kw) {
          const hit =
            String(d.title || '').toLowerCase().includes(kw) ||
            String(d.content || '').toLowerCase().includes(kw);
          if (!hit) return false;
        }
        if (st.filterTagIds.length > 0) {
          const dt = Array.isArray(d.tags) ? d.tags : [];
          if (st.tagFilterMode === 'and') {
            if (!st.filterTagIds.every((tid) => dt.includes(tid))) return false;
          } else if (!st.filterTagIds.some((tid) => dt.includes(tid))) {
            return false;
          }
        }
        return true;
      });
      list.sort((a, b) => {
        if (st.sort === 'time_asc') return (a.createdAt || 0) - (b.createdAt || 0);
        if (st.sort === 'title_asc') return String(a.title).localeCompare(String(b.title), 'zh-CN');
        if (st.sort === 'title_desc') return String(b.title).localeCompare(String(a.title), 'zh-CN');
        return (b.createdAt || 0) - (a.createdAt || 0);
      });
      return list;
    }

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
        const list = document.querySelectorAll(selectors[i]);
        for (let j = 0; j < list.length; j += 1) {
          const el = list[j];
          if (el && el.tagName === 'TEXTAREA' && !el.closest('#' + ROOT_ID)) return el;
        }
      }
      return null;
    }

    function writeTextarea(el, val) {
      const setter = Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype, 'value')?.set;
      if (setter) setter.call(el, val);
      else el.value = val;
      el.dispatchEvent(new Event('input', { bubbles: true }));
      el.dispatchEvent(new Event('change', { bubbles: true }));
      try {
        if (window.jQuery) window.jQuery(el).trigger('input').trigger('change');
      } catch (ignore) {
        // ignore
      }
      try {
        el.focus();
        el.setSelectionRange(val.length, val.length);
      } catch (ignore) {
        // ignore
      }
    }

    function fillDrama(drama, mode) {
      if (!drama) return;
      const text = String(drama.content || '').trim();
      const ta = findTavernTextarea();
      if (!ta) {
        shellApi.copyTextFallback(text);
        shellApi.showToast('未找到酒馆输入框，已将正文复制到剪贴板');
        return;
      }
      const cur = String(ta.value || '');
      if (!mode && cur.trim().length > 0) {
        shellApi.openModal({
          title: '输入栏已有内容',
          bodyHtml:
            '<div class="tth-note">准备填入《' +
            esc(drama.title) +
            '》，但酒馆输入栏当前已有内容：</div>' +
            '<div class="tth-preview-box">' +
            esc(cur.length > 120 ? cur.slice(0, 120) + '……' : cur) +
            '</div>' +
            '<div class="tth-note">均只填入不发送：</div>',
          footerHtml:
            '<button type="button" class="tth-btn" data-tth-action="shell:close-modal">取消</button>' +
            '<button type="button" class="tth-btn" data-tth-action="xj:fill-append" data-id="' +
            esc(drama.id) +
            '">追加到末尾</button>' +
            '<button type="button" class="tth-btn tth-btn-primary" data-tth-action="xj:fill-overwrite" data-id="' +
            esc(drama.id) +
            '">覆盖原内容</button>',
        });
        return;
      }
      const next =
        mode === 'append'
          ? cur.endsWith('\n\n')
            ? cur + text
            : cur.endsWith('\n')
              ? cur + '\n' + text
              : cur + '\n\n' + text
          : text;
      writeTextarea(ta, next);
      shellApi.closeModal();
      shellApi.closePanel();
      shellApi.showToast(mode === 'append' ? '已追加到输入栏（未发送）' : '已填入输入栏（未发送）');
    }

    function syncEditorDraft() {
      if (!st.editor) return;
      const tEl = document.getElementById('tth-xj-ed-title');
      const cEl = document.getElementById('tth-xj-ed-content');
      if (tEl) st.editor.title = tEl.value;
      if (cEl) {
        st.editor.content = cEl.value;
        if (document.activeElement === cEl && typeof cEl.selectionStart === 'number') {
          st.editorCursor = { start: cEl.selectionStart, end: cEl.selectionEnd };
        }
      }
    }

    function openEditorModal() {
      const ed = st.editor;
      if (!ed) return;
      const tagSet = new Set(ed.tags || []);
      const tagsHtml = data.tags.length
        ? data.tags
            .map(
              (t) =>
                '<button type="button" class="tth-tag-btn' +
                (tagSet.has(t.id) ? ' tth-active' : '') +
                '" data-tth-action="xj:ed-toggle-tag" data-id="' +
                esc(t.id) +
                '">' +
                esc(t.name) +
                '</button>'
            )
            .join('')
        : '<span class="tth-note">暂无标签</span>';

      const pickerHtml = st.phrasePickerOpen
        ? '<div class="tth-phrase-picker">' +
          (data.phrases.length
            ? data.phrases
                .map(
                  (p) =>
                    '<button type="button" class="tth-phrase-pick-item" data-tth-action="xj:ed-insert-phrase" data-id="' +
                    esc(p.id) +
                    '">' +
                    esc(p.text) +
                    '</button>'
                )
                .join('')
            : '<div class="tth-note">短语库为空</div>') +
          '</div>'
        : '';

      shellApi.openModal({
        wide: true,
        title: ed.id ? '编辑小剧场' : '新建小剧场',
        bodyHtml:
          '<div class="tth-field"><div class="tth-label-row"><label for="tth-xj-ed-title">标题（全库唯一）</label></div>' +
          '<input id="tth-xj-ed-title" type="text" class="tth-input" value="' +
          esc(ed.title) +
          '" placeholder="输入标题..." /></div>' +
          '<div class="tth-field"><div class="tth-label-row"><label for="tth-xj-ed-content">正文</label>' +
          '<button type="button" class="tth-btn" data-tth-action="xj:ed-toggle-phrases">' +
          ICONS.phrase +
          '<span>插入短语（光标处）</span></button></div>' +
          pickerHtml +
          '<textarea id="tth-xj-ed-content" class="tth-textarea" rows="8">' +
          esc(ed.content) +
          '</textarea></div>' +
          '<div class="tth-field"><div class="tth-label-row"><span>标签</span></div>' +
          '<div class="tth-row">' +
          tagsHtml +
          '</div><div class="tth-row" style="margin-top:4px;"><input id="tth-xj-ed-newtag" type="text" class="tth-input" style="flex:1 1 160px;" placeholder="新建标签..." />' +
          '<button type="button" class="tth-btn" data-tth-action="xj:ed-add-tag">' +
          ICONS.plus +
          '<span>新建</span></button></div></div>',
        footerHtml:
          '<button type="button" class="tth-btn" data-tth-action="shell:close-modal">取消</button>' +
          '<button type="button" class="tth-btn tth-btn-primary" data-tth-action="xj:ed-save">' +
          ICONS.check +
          '<span>保存</span></button>',
      });
    }

    function openBatchImportModal() {
      const bi = st.batchImp;
      if (!bi) return;
      const uSet = new Set(bi.unifiedTags || []);
      const tagsHtml = data.tags
        .map(
          (t) =>
            '<button type="button" class="tth-tag-btn' +
            (uSet.has(t.id) ? ' tth-active' : '') +
            '" data-tth-action="xj:bi-toggle-tag" data-id="' +
            esc(t.id) +
            '">' +
            esc(t.name) +
            '</button>'
        )
        .join('');

      if (bi.step !== 'preview') {
        shellApi.openModal({
          wide: true,
          title: '批量导入小剧场',
          bodyHtml:
            '<div class="tth-note">按空行切条，首行为标题、其余为正文。下一步预览支持「合并到上一条」。</div>' +
            '<div class="tth-row">' +
            (tagsHtml || '<span class="tth-note">暂无统一标签可选</span>') +
            '</div>' +
            '<textarea id="tth-xj-bi-raw" class="tth-textarea" rows="9" placeholder="标题一&#10;正文...&#10;&#10;标题二&#10;正文...">' +
            esc(bi.rawText || '') +
            '</textarea>',
          footerHtml:
            '<button type="button" class="tth-btn" data-tth-action="shell:close-modal">取消</button>' +
            '<button type="button" class="tth-btn tth-btn-primary" data-tth-action="xj:bi-parse">解析预览</button>',
        });
        return;
      }

      const running = titleSet();
      const cards = bi.items
        .map((item, idx) => {
          const resolved = uniqueTitle(item.title, running);
          running.add(resolved);
          return (
            '<div class="tth-sub-card">' +
            '<div class="tth-between"><span class="tth-note">#' +
            (idx + 1) +
            ' · ' +
            item.content.length +
            ' 字</span><div class="tth-row">' +
            (idx > 0
              ? '<button type="button" class="tth-btn" data-tth-action="xj:bi-merge" data-index="' +
                idx +
                '">' +
                ICONS.mergeUp +
                '<span>合并到上一条</span></button>'
              : '') +
            '<button type="button" class="tth-btn tth-btn-danger" data-tth-action="xj:bi-remove" data-index="' +
            idx +
            '">' +
            ICONS.trash +
            '</button></div></div>' +
            '<input type="text" class="tth-input" data-tth-input="xj:bi-edit-title" data-index="' +
            idx +
            '" value="' +
            esc(item.title) +
            '" />' +
            (resolved !== item.title.trim()
              ? '<span class="tth-dup-mark">将自动重命名为：' + esc(resolved) + '</span>'
              : '') +
            '<div class="tth-note">' +
            esc(item.content.slice(0, 100)) +
            '</div></div>'
          );
        })
        .join('');

      shellApi.openModal({
        wide: true,
        title: '批量导入预览（' + bi.items.length + ' 条）',
        bodyHtml: '<div class="tth-sub-list">' + cards + '</div>',
        footerHtml:
          '<button type="button" class="tth-btn" data-tth-action="xj:bi-back">返回修改</button>' +
          '<button type="button" class="tth-btn tth-btn-primary" data-tth-action="xj:bi-confirm"' +
          (bi.items.length === 0 ? ' disabled' : '') +
          '>' +
          ICONS.check +
          '<span>确认导入（' +
          bi.items.length +
          ' 条）</span></button>',
      });
    }

    function openRandomModal(isReroll) {
      const pool = filteredDramas();
      if (pool.length === 0) {
        shellApi.showToast('当前范围没有小剧场', true);
        return;
      }
      let cands = pool;
      if (isReroll && pool.length > 1 && st.lastRandomId) {
        const other = pool.filter((d) => d.id !== st.lastRandomId);
        if (other.length) cands = other;
      }
      const picked = cands[Math.floor(Math.random() * cands.length)];
      st.lastRandomId = picked.id;
      const full = String(picked.content || '').trim();
      const preview = full.length > 180 ? full.slice(0, 180) + '……' : full;

      shellApi.openModal({
        title: '随机抽取小剧场',
        bodyHtml:
          '<div class="tth-between"><strong>' +
          esc(picked.title) +
          '</strong><span class="tth-note">当前范围 ' +
          pool.length +
          ' 条</span></div>' +
          '<div class="tth-preview-box">' +
          esc(preview) +
          '</div>' +
          '<div class="tth-note">全文共 ' +
          full.length +
          ' 字。点确认仅填入输入栏，不发送。</div>',
        footerHtml:
          '<button type="button" class="tth-btn" data-tth-action="shell:close-modal">关闭</button>' +
          '<button type="button" class="tth-btn" data-tth-action="xj:random-reroll">' +
          ICONS.refresh +
          '<span>重新抽取</span></button>' +
          '<button type="button" class="tth-btn tth-btn-primary" data-tth-action="xj:fill-now" data-id="' +
          esc(picked.id) +
          '">' +
          ICONS.check +
          '<span>填入输入栏</span></button>',
      });
    }

    function openTagManagerModal() {
      const rows = data.tags.length
        ? data.tags
            .map((t) => {
              const cnt = data.dramas.filter((d) => (d.tags || []).includes(t.id)).length;
              return (
                '<div class="tth-sub-card"><div class="tth-row">' +
                '<input type="text" class="tth-input" style="flex:1 1 160px;" data-xj-tag-name="' +
                esc(t.id) +
                '" value="' +
                esc(t.name) +
                '" />' +
                '<span class="tth-note">' +
                cnt +
                ' 条</span>' +
                '<button type="button" class="tth-btn" data-tth-action="xj:tag-rename" data-id="' +
                esc(t.id) +
                '">保存</button>' +
                '<button type="button" class="tth-btn tth-btn-danger" data-tth-action="xj:tag-del" data-id="' +
                esc(t.id) +
                '">' +
                ICONS.trash +
                '</button></div></div>'
              );
            })
            .join('')
        : '<div class="tth-note">暂无标签</div>';

      shellApi.openModal({
        title: '标签库管理',
        bodyHtml:
          '<div class="tth-note">删除标签只移除关联，不删除任何小剧场条目。</div>' +
          '<div class="tth-row"><input id="tth-xj-new-tag" type="text" class="tth-input" style="flex:1 1 160px;" placeholder="新标签名..." />' +
          '<button type="button" class="tth-btn tth-btn-primary" data-tth-action="xj:tag-add">' +
          ICONS.plus +
          '<span>新增</span></button></div>' +
          '<div class="tth-sub-list">' +
          rows +
          '</div>',
        footerHtml:
          '<button type="button" class="tth-btn" data-tth-action="shell:close-modal">完成</button>',
      });
    }

    function openPhraseManagerModal() {
      const rows = data.phrases.length
        ? data.phrases
            .map(
              (p) =>
                '<div class="tth-sub-card"><textarea class="tth-textarea" style="min-height:60px;" data-xj-phr="' +
                esc(p.id) +
                '">' +
                esc(p.text) +
                '</textarea><div class="tth-row" style="justify-content:flex-end;">' +
                '<button type="button" class="tth-btn" data-tth-action="xj:phr-save" data-id="' +
                esc(p.id) +
                '">保存</button>' +
                '<button type="button" class="tth-btn tth-btn-danger" data-tth-action="xj:phr-del" data-id="' +
                esc(p.id) +
                '">删除</button></div></div>'
            )
            .join('')
        : '<div class="tth-note">暂无快捷短语</div>';

      shellApi.openModal({
        wide: true,
        title: '快捷短语库',
        bodyHtml:
          '<textarea id="tth-xj-new-phr" class="tth-textarea" style="min-height:66px;" placeholder="添加常用前缀或指令短语..."></textarea>' +
          '<div style="display:flex;justify-content:flex-end;"><button type="button" class="tth-btn tth-btn-primary" data-tth-action="xj:phr-add">' +
          ICONS.plus +
          '<span>添加短语</span></button></div>' +
          '<div class="tth-divider"></div><div class="tth-sub-list">' +
          rows +
          '</div>',
        footerHtml:
          '<button type="button" class="tth-btn" data-tth-action="shell:close-modal">完成</button>',
      });
    }

    function openBatchPhraseModal() {
      const bp = st.batchPhrase;
      if (!bp) return;
      const chosen = data.phrases.find((p) => p.id === bp.phraseId) || data.phrases[0];
      const opts = data.phrases
        .map(
          (p) =>
            '<option value="' +
            esc(p.id) +
            '"' +
            (chosen && chosen.id === p.id ? ' selected' : '') +
            '>' +
            esc(p.text.slice(0, 42)) +
            '</option>'
        )
        .join('');
      const sep = bp.sep === 'none' ? '' : bp.sep === 'blank' ? '\n\n' : '\n';
      const previews = chosen
        ? bp.ids
            .slice(0, 3)
            .map((id) => data.dramas.find((d) => d.id === id))
            .filter(Boolean)
            .map((d) => {
              const out = bp.pos === 'head' ? chosen.text + sep + d.content : d.content + sep + chosen.text;
              return (
                '<div class="tth-sub-card"><strong>' +
                esc(d.title) +
                '</strong><div class="tth-note" style="white-space:pre-wrap;">' +
                esc(out.slice(0, 140)) +
                '</div></div>'
              );
            })
            .join('')
        : '';

      shellApi.openModal({
        wide: true,
        title: '批量插入短语（已选 ' + bp.ids.length + ' 条）',
        bodyHtml:
          '<select class="tth-select" style="width:100%;" data-tth-change="xj:bp-change-phr">' +
          opts +
          '</select>' +
          '<div class="tth-row">' +
          '<select class="tth-select" style="flex:1;" data-tth-change="xj:bp-change-pos">' +
          '<option value="head"' +
          (bp.pos === 'head' ? ' selected' : '') +
          '>插到正文头部</option>' +
          '<option value="tail"' +
          (bp.pos === 'tail' ? ' selected' : '') +
          '>插到正文尾部</option></select>' +
          '<select class="tth-select" style="flex:1;" data-tth-change="xj:bp-change-sep">' +
          '<option value="newline"' +
          (bp.sep === 'newline' ? ' selected' : '') +
          '>单换行连接</option>' +
          '<option value="blank"' +
          (bp.sep === 'blank' ? ' selected' : '') +
          '>空行连接</option>' +
          '<option value="none"' +
          (bp.sep === 'none' ? ' selected' : '') +
          '>直接拼接</option></select></div>' +
          '<div class="tth-sub-list">' +
          previews +
          '</div>',
        footerHtml:
          '<button type="button" class="tth-btn" data-tth-action="shell:close-modal">取消</button>' +
          '<button type="button" class="tth-btn tth-btn-primary" data-tth-action="xj:bp-confirm">' +
          ICONS.check +
          '<span>确认插入</span></button>',
      });
    }

    function openBatchDeleteModal() {
      const bd = st.batchDel;
      if (!bd) return;
      const filterNames = bd.filterTags
        .map((id) => data.tags.find((t) => t.id === id)?.name)
        .filter(Boolean);
      if (bd.hardConfirm) {
        shellApi.openModal({
          title: '二次确认：永久删除',
          bodyHtml:
            '<div class="tth-note">即将永久删除 <strong>' +
            bd.ids.length +
            '</strong> 条小剧场，操作不可恢复。</div>',
          footerHtml:
            '<button type="button" class="tth-btn" data-tth-action="shell:close-modal">取消</button>' +
            '<button type="button" class="tth-btn tth-btn-danger-solid" data-tth-action="xj:bd-hard-do">确认永久删除</button>',
        });
        return;
      }
      if (filterNames.length > 0) {
        shellApi.openModal({
          title: '按标签批量处理（已选 ' + bd.ids.length + ' 条）',
          bodyHtml:
            '<div class="tth-note">当前筛选标签：<strong>' +
            esc(filterNames.join('、')) +
            '</strong>。请选择仅摘标或彻底删除：</div>',
          footerHtml:
            '<button type="button" class="tth-btn" data-tth-action="shell:close-modal">取消</button>' +
            '<button type="button" class="tth-btn tth-btn-primary" data-tth-action="xj:bd-strip">仅摘掉该标签</button>' +
            '<button type="button" class="tth-btn tth-btn-danger" data-tth-action="xj:bd-ask-hard">真正删除条目</button>',
        });
        return;
      }
      shellApi.openModal({
        title: '批量删除确认',
        bodyHtml:
          '<div class="tth-note">确定永久删除已选的 <strong>' +
          bd.ids.length +
          '</strong> 条小剧场吗？</div>',
        footerHtml:
          '<button type="button" class="tth-btn" data-tth-action="shell:close-modal">取消</button>' +
          '<button type="button" class="tth-btn tth-btn-danger-solid" data-tth-action="xj:bd-hard-do">确认删除</button>',
      });
    }

    // 记录编辑器光标
    ['keyup', 'mouseup', 'select', 'focusout'].forEach((evt) => {
      document.addEventListener(evt, (e) => {
        const t = e.target;
        if (t instanceof HTMLTextAreaElement && t.id === 'tth-xj-ed-content') {
          st.editorCursor = { start: t.selectionStart || 0, end: t.selectionEnd || 0 };
        }
      });
    });

    shellApi.registerActions({
      'xj:search': (el) => {
        st.search = el.value;
        shellApi.refreshPanel();
      },
      'xj:clear-search': () => {
        st.search = '';
        shellApi.refreshPanel();
      },
      'xj:sort': (el) => {
        st.sort = el.value;
        shellApi.refreshPanel();
      },
      'xj:toggle-tag': (el) => {
        const id = el.getAttribute('data-id');
        const idx = st.filterTagIds.indexOf(id);
        if (idx >= 0) st.filterTagIds.splice(idx, 1);
        else st.filterTagIds.push(id);
        shellApi.refreshPanel();
      },
      'xj:toggle-mode': () => {
        st.tagFilterMode = st.tagFilterMode === 'and' ? 'or' : 'and';
        shellApi.refreshPanel();
      },
      'xj:select': (el) => {
        const id = el.getAttribute('data-id');
        if (el.checked) st.selectedIds.add(id);
        else st.selectedIds.delete(id);
        shellApi.refreshPanel();
      },
      'xj:select-all': (el) => {
        const list = filteredDramas();
        if (el.checked) list.forEach((d) => st.selectedIds.add(d.id));
        else list.forEach((d) => st.selectedIds.delete(d.id));
        shellApi.refreshPanel();
      },
      'xj:clear-sel': () => {
        st.selectedIds.clear();
        shellApi.refreshPanel();
      },
      'xj:fill-now': (el) => {
        const d = data.dramas.find((x) => x.id === el.getAttribute('data-id'));
        if (d) fillDrama(d, null);
      },
      'xj:fill-overwrite': (el) => {
        const d = data.dramas.find((x) => x.id === el.getAttribute('data-id'));
        if (d) fillDrama(d, 'overwrite');
      },
      'xj:fill-append': (el) => {
        const d = data.dramas.find((x) => x.id === el.getAttribute('data-id'));
        if (d) fillDrama(d, 'append');
      },
      'xj:new': () => {
        st.editor = { id: null, title: '', content: '', tags: [] };
        st.editorCursor = { start: 0, end: 0 };
        st.phrasePickerOpen = false;
        openEditorModal();
      },
      'xj:edit': (el) => {
        const d = data.dramas.find((x) => x.id === el.getAttribute('data-id'));
        if (!d) return;
        st.editor = { id: d.id, title: d.title, content: d.content, tags: (d.tags || []).slice() };
        st.editorCursor = { start: d.content.length, end: d.content.length };
        st.phrasePickerOpen = false;
        openEditorModal();
      },
      'xj:ed-toggle-tag': (el) => {
        syncEditorDraft();
        const tid = el.getAttribute('data-id');
        const idx = st.editor.tags.indexOf(tid);
        if (idx >= 0) st.editor.tags.splice(idx, 1);
        else st.editor.tags.push(tid);
        openEditorModal();
      },
      'xj:ed-add-tag': () => {
        syncEditorDraft();
        const name = String(document.getElementById('tth-xj-ed-newtag')?.value || '').trim();
        if (!name) return shellApi.showToast('请输入标签名', true);
        const dup = data.tags.find((t) => t.name.toLowerCase() === name.toLowerCase());
        if (dup) {
          if (!st.editor.tags.includes(dup.id)) st.editor.tags.push(dup.id);
        } else {
          const nt = { id: genId('tag'), name, createdAt: Date.now() };
          data.tags.push(nt);
          st.editor.tags.push(nt.id);
          save();
        }
        openEditorModal();
        shellApi.refreshPanel();
      },
      'xj:ed-toggle-phrases': () => {
        syncEditorDraft();
        st.phrasePickerOpen = !st.phrasePickerOpen;
        openEditorModal();
      },
      'xj:ed-insert-phrase': (el) => {
        const p = data.phrases.find((x) => x.id === el.getAttribute('data-id'));
        if (!p || !st.editor) return;
        syncEditorDraft();
        const c = String(st.editor.content || '');
        const s = clamp(st.editorCursor.start || 0, 0, c.length);
        const e = clamp(st.editorCursor.end || s, s, c.length);
        st.editor.content = c.slice(0, s) + p.text + c.slice(e);
        const nextPos = s + p.text.length;
        st.editorCursor = { start: nextPos, end: nextPos };
        st.phrasePickerOpen = false;
        openEditorModal();
        const ta = document.getElementById('tth-xj-ed-content');
        if (ta) {
          ta.focus();
          try {
            ta.setSelectionRange(nextPos, nextPos);
          } catch (ignore) {
            // ignore
          }
        }
        shellApi.showToast('已插入到光标位置');
      },
      'xj:ed-save': () => {
        syncEditorDraft();
        if (!st.editor.title.trim() && !st.editor.content.trim()) {
          return shellApi.showToast('请填写标题或正文', true);
        }
        const finalTitle = uniqueTitle(st.editor.title, titleSet(st.editor.id));
        const now = Date.now();
        if (st.editor.id) {
          const target = data.dramas.find((x) => x.id === st.editor.id);
          if (target) {
            target.title = finalTitle;
            target.content = st.editor.content;
            target.tags = st.editor.tags.slice();
            target.updatedAt = now;
          }
        } else {
          data.dramas.push({
            id: genId('drm'),
            title: finalTitle,
            content: st.editor.content,
            tags: st.editor.tags.slice(),
            createdAt: now,
            updatedAt: now,
          });
        }
        save();
        shellApi.closeModal();
        shellApi.refreshPanel();
        shellApi.showToast('已保存小剧场');
      },
      'xj:del-one': (el) => {
        const d = data.dramas.find((x) => x.id === el.getAttribute('data-id'));
        if (!d) return;
        shellApi.openModal({
          title: '确认删除',
          bodyHtml: '<div class="tth-note">确定永久删除《<strong>' + esc(d.title) + '</strong>》吗？</div>',
          footerHtml:
            '<button type="button" class="tth-btn" data-tth-action="shell:close-modal">取消</button>' +
            '<button type="button" class="tth-btn tth-btn-danger-solid" data-tth-action="xj:del-one-do" data-id="' +
            esc(d.id) +
            '">确认删除</button>',
        });
      },
      'xj:del-one-do': (el) => {
        const id = el.getAttribute('data-id');
        data.dramas = data.dramas.filter((d) => d.id !== id);
        st.selectedIds.delete(id);
        save({ intentionalShrink: true });
        shellApi.closeModal();
        shellApi.refreshPanel();
        shellApi.showToast('已删除小剧场');
      },
      'xj:open-random': () => openRandomModal(false),
      'xj:random-reroll': () => openRandomModal(true),
      'xj:open-bi': () => {
        st.batchImp = { step: 'input', rawText: '', unifiedTags: [], items: [] };
        openBatchImportModal();
      },
      'xj:bi-toggle-tag': (el) => {
        const raw = document.getElementById('tth-xj-bi-raw');
        if (raw && st.batchImp) st.batchImp.rawText = raw.value;
        const tid = el.getAttribute('data-id');
        const idx = st.batchImp.unifiedTags.indexOf(tid);
        if (idx >= 0) st.batchImp.unifiedTags.splice(idx, 1);
        else st.batchImp.unifiedTags.push(tid);
        openBatchImportModal();
      },
      'xj:bi-parse': () => {
        const raw = String(document.getElementById('tth-xj-bi-raw')?.value || '').replace(/\r\n/g, '\n').trim();
        if (!raw) return shellApi.showToast('请先粘贴文本', true);
        st.batchImp.rawText = raw;
        const blocks = raw.split(/\n[ \t]*\n+/);
        const items = [];
        blocks.forEach((b) => {
          const lines = b.trim().split('\n');
          if (!lines[0]?.trim()) return;
          const rest = lines.slice(1).join('\n').trim();
          items.push({
            title: rest ? lines[0].trim() : lines[0].trim().slice(0, 28),
            content: rest || lines[0].trim(),
          });
        });
        if (!items.length) return shellApi.showToast('未解析出有效条目', true);
        st.batchImp.items = items;
        st.batchImp.step = 'preview';
        openBatchImportModal();
      },
      'xj:bi-back': () => {
        st.batchImp.step = 'input';
        openBatchImportModal();
      },
      'xj:bi-edit-title': (el) => {
        const i = Number(el.getAttribute('data-index'));
        if (st.batchImp?.items[i]) st.batchImp.items[i].title = el.value;
      },
      'xj:bi-merge': (el) => {
        const i = Number(el.getAttribute('data-index'));
        if (i <= 0 || !st.batchImp?.items[i]) return;
        const cur = st.batchImp.items[i];
        const prev = st.batchImp.items[i - 1];
        const chunk = cur.title && cur.content !== cur.title ? cur.title + '\n' + cur.content : cur.content;
        prev.content = (prev.content ? prev.content + '\n\n' : '') + chunk;
        st.batchImp.items.splice(i, 1);
        openBatchImportModal();
      },
      'xj:bi-remove': (el) => {
        const i = Number(el.getAttribute('data-index'));
        st.batchImp.items.splice(i, 1);
        openBatchImportModal();
      },
      'xj:bi-confirm': () => {
        const ts = titleSet();
        const now = Date.now();
        st.batchImp.items.forEach((it, idx) => {
          const t = uniqueTitle(it.title, ts);
          ts.add(t);
          data.dramas.push({
            id: genId('drm'),
            title: t,
            content: it.content.trim(),
            tags: st.batchImp.unifiedTags.slice(),
            createdAt: now + idx,
            updatedAt: now + idx,
          });
        });
        save();
        const cnt = st.batchImp.items.length;
        shellApi.closeModal();
        shellApi.refreshPanel();
        shellApi.showToast('批量导入完成：新增 ' + cnt + ' 条');
      },
      'xj:open-tags': () => openTagManagerModal(),
      'xj:tag-add': () => {
        const name = String(document.getElementById('tth-xj-new-tag')?.value || '').trim();
        if (!name) return shellApi.showToast('请输入标签名', true);
        if (data.tags.some((t) => t.name.toLowerCase() === name.toLowerCase())) {
          return shellApi.showToast('已存在同名标签', true);
        }
        data.tags.push({ id: genId('tag'), name, createdAt: Date.now() });
        save();
        openTagManagerModal();
        shellApi.refreshPanel();
      },
      'xj:tag-rename': (el) => {
        const id = el.getAttribute('data-id');
        const input = modalBackdropEl?.querySelector('[data-xj-tag-name="' + id + '"]');
        const name = String(input?.value || '').trim();
        if (!name) return shellApi.showToast('标签名不能为空', true);
        if (data.tags.some((t) => t.id !== id && t.name.toLowerCase() === name.toLowerCase())) {
          return shellApi.showToast('存在重名标签', true);
        }
        const tag = data.tags.find((t) => t.id === id);
        if (tag) {
          tag.name = name;
          save();
          shellApi.refreshPanel();
          shellApi.showToast('已重命名');
        }
      },
      'xj:tag-del': (el) => {
        const id = el.getAttribute('data-id');
        data.tags = data.tags.filter((t) => t.id !== id);
        data.dramas.forEach((d) => {
          d.tags = (d.tags || []).filter((tid) => tid !== id);
        });
        st.filterTagIds = st.filterTagIds.filter((tid) => tid !== id);
        save();
        openTagManagerModal();
        shellApi.refreshPanel();
        shellApi.showToast('已删除标签（条目保留）');
      },
      'xj:open-phrases': () => openPhraseManagerModal(),
      'xj:phr-add': () => {
        const text = String(document.getElementById('tth-xj-new-phr')?.value || '').trim();
        if (!text) return shellApi.showToast('请输入短语', true);
        data.phrases.unshift({ id: genId('phr'), text, createdAt: Date.now() });
        save();
        openPhraseManagerModal();
      },
      'xj:phr-save': (el) => {
        const id = el.getAttribute('data-id');
        const ta = modalBackdropEl?.querySelector('[data-xj-phr="' + id + '"]');
        const text = String(ta?.value || '').trim();
        if (!text) return shellApi.showToast('短语不能为空', true);
        const p = data.phrases.find((x) => x.id === id);
        if (p) {
          p.text = text;
          save();
          shellApi.showToast('已保存短语');
        }
      },
      'xj:phr-del': (el) => {
        const id = el.getAttribute('data-id');
        data.phrases = data.phrases.filter((x) => x.id !== id);
        save();
        openPhraseManagerModal();
      },
      'xj:open-batch-tag': () => {
        if (!st.selectedIds.size) return;
        if (!data.tags.length) return shellApi.showToast('请先在标签管理中新建标签', true);
        shellApi.openModal({
          title: '批量打标签（已选 ' + st.selectedIds.size + ' 条）',
          bodyHtml:
            '<select id="tth-xj-bt-sel" class="tth-select" style="width:100%;">' +
            data.tags.map((t) => '<option value="' + esc(t.id) + '">' + esc(t.name) + '</option>').join('') +
            '</select>',
          footerHtml:
            '<button type="button" class="tth-btn" data-tth-action="shell:close-modal">取消</button>' +
            '<button type="button" class="tth-btn tth-btn-primary" data-tth-action="xj:bt-do">确认打标</button>',
        });
      },
      'xj:bt-do': () => {
        const tid = document.getElementById('tth-xj-bt-sel')?.value;
        if (!tid) return;
        let n = 0;
        data.dramas.forEach((d) => {
          if (st.selectedIds.has(d.id) && !d.tags.includes(tid)) {
            d.tags.push(tid);
            n += 1;
          }
        });
        save();
        shellApi.closeModal();
        shellApi.refreshPanel();
        shellApi.showToast('已为 ' + n + ' 条补上标签');
      },
      'xj:open-batch-phrase': () => {
        if (!st.selectedIds.size) return;
        if (!data.phrases.length) return shellApi.showToast('短语库为空，请先添加短语', true);
        st.batchPhrase = {
          ids: Array.from(st.selectedIds),
          phraseId: data.phrases[0].id,
          pos: 'head',
          sep: 'newline',
        };
        openBatchPhraseModal();
      },
      'xj:bp-change-phr': (el) => {
        st.batchPhrase.phraseId = el.value;
        openBatchPhraseModal();
      },
      'xj:bp-change-pos': (el) => {
        st.batchPhrase.pos = el.value;
        openBatchPhraseModal();
      },
      'xj:bp-change-sep': (el) => {
        st.batchPhrase.sep = el.value;
        openBatchPhraseModal();
      },
      'xj:bp-confirm': () => {
        const bp = st.batchPhrase;
        const p = data.phrases.find((x) => x.id === bp.phraseId);
        if (!p) return;
        const sep = bp.sep === 'none' ? '' : bp.sep === 'blank' ? '\n\n' : '\n';
        const set = new Set(bp.ids);
        data.dramas.forEach((d) => {
          if (!set.has(d.id)) return;
          d.content = bp.pos === 'head' ? p.text + sep + d.content : d.content + sep + p.text;
        });
        save();
        shellApi.closeModal();
        shellApi.refreshPanel();
        shellApi.showToast('已批量插入短语到 ' + bp.ids.length + ' 条小剧场');
      },
      'xj:open-batch-del': () => {
        if (!st.selectedIds.size) return;
        st.batchDel = {
          ids: Array.from(st.selectedIds),
          filterTags: st.filterTagIds.slice(),
          hardConfirm: false,
        };
        openBatchDeleteModal();
      },
      'xj:bd-strip': () => {
        const idSet = new Set(st.batchDel.ids);
        const rmSet = new Set(st.batchDel.filterTags);
        data.dramas.forEach((d) => {
          if (idSet.has(d.id)) d.tags = (d.tags || []).filter((t) => !rmSet.has(t));
        });
        st.selectedIds.clear();
        save();
        shellApi.closeModal();
        shellApi.refreshPanel();
        shellApi.showToast('已摘除标签，小剧场条目保留');
      },
      'xj:bd-ask-hard': () => {
        st.batchDel.hardConfirm = true;
        openBatchDeleteModal();
      },
      'xj:bd-hard-do': () => {
        const idSet = new Set(st.batchDel.ids);
        data.dramas = data.dramas.filter((d) => !idSet.has(d.id));
        st.selectedIds.clear();
        save({ intentionalShrink: true });
        shellApi.closeModal();
        shellApi.refreshPanel();
        shellApi.showToast('已永久删除选中小剧场');
      },
      'xj:imp-toggle': (el) => {
        const idx = Number(el.getAttribute('data-index'));
        const rep = backupImportDraft?.knownReports.find((r) => r.appId === APP_ID);
        if (rep?.prep?.previewDramas?.[idx]) {
          rep.prep.previewDramas[idx].checked = Boolean(el.checked);
          openShellBackupModal();
        }
      },
    });

    registerApp({
      id: APP_ID,
      name: '小剧场库',
      description: '全局共享小剧场、多标签 AND/OR 筛选、随机抽取、批量导入、快捷短语与一键填入输入栏（不发送）。',
      icon: ICONS.book,
      implemented: true,
      enabled: true,
      init() {
        load();
      },
      reload() {
        load();
      },
      getSummary() {
        return data.dramas.length + ' 条小剧场 · ' + data.tags.length + ' 个标签';
      },
      renderPanel(container) {
        const list = filteredDramas();
        const tagMap = new Map(data.tags.map((t) => [t.id, t]));
        const allSel = list.length > 0 && list.every((d) => st.selectedIds.has(d.id));

        const tagsHtml = data.tags.length
          ? data.tags
              .map(
                (t) =>
                  '<button type="button" class="tth-tag-btn' +
                  (st.filterTagIds.includes(t.id) ? ' tth-active' : '') +
                  '" data-tth-action="xj:toggle-tag" data-id="' +
                  esc(t.id) +
                  '">' +
                  esc(t.name) +
                  '</button>'
              )
              .join('')
          : '<span class="tth-note">暂无标签</span>';

        const listHtml = list.length
          ? list
              .map((d) => {
                const checked = st.selectedIds.has(d.id);
                const tBadges = (d.tags || [])
                  .map((tid) => tagMap.get(tid))
                  .filter(Boolean)
                  .map((t) => '<span class="tth-item-tag">' + esc(t.name) + '</span>')
                  .join('');
                return (
                  '<div class="tth-item' +
                  (checked ? ' tth-selected' : '') +
                  '">' +
                  '<input type="checkbox" style="margin-top:4px;accent-color:var(--tth-accent);" data-tth-change="xj:select" data-id="' +
                  esc(d.id) +
                  '"' +
                  (checked ? ' checked' : '') +
                  ' />' +
                  '<button type="button" class="tth-item-body" data-tth-action="xj:fill-now" data-id="' +
                  esc(d.id) +
                  '" title="点击填入输入栏（不发送）">' +
                  '<div class="tth-row"><span class="tth-item-title">' +
                  esc(d.title) +
                  '</span>' +
                  tBadges +
                  '</div>' +
                  '<div class="tth-item-snippet">' +
                  esc(String(d.content || '').trim()) +
                  '</div></button>' +
                  '<div class="tth-row" style="gap:2px;">' +
                  '<button type="button" class="tth-icon-btn" data-tth-action="xj:edit" data-id="' +
                  esc(d.id) +
                  '" title="编辑">' +
                  ICONS.edit +
                  '</button>' +
                  '<button type="button" class="tth-icon-btn" data-tth-action="xj:del-one" data-id="' +
                  esc(d.id) +
                  '" title="删除">' +
                  ICONS.trash +
                  '</button></div></div>'
                );
              })
              .join('')
          : '<div class="tth-sub-card" style="text-align:center;padding:28px;">暂无匹配的小剧场，点上方「新建」或「批量导入」添加。</div>';

        container.innerHTML =
          '<div class="tth-header-sub">' +
          '<div class="tth-row">' +
          '<button type="button" class="tth-btn tth-btn-primary" data-tth-action="xj:new">' +
          ICONS.plus +
          '<span>新建</span></button>' +
          '<button type="button" class="tth-btn" data-tth-action="xj:open-bi">' +
          ICONS.upload +
          '<span>批量导入</span></button>' +
          '<button type="button" class="tth-btn" data-tth-action="xj:open-random">' +
          ICONS.shuffle +
          '<span>随机</span></button>' +
          '<button type="button" class="tth-btn" data-tth-action="xj:open-phrases">' +
          ICONS.phrase +
          '<span>短语</span></button>' +
          '<button type="button" class="tth-btn" data-tth-action="xj:open-tags">' +
          ICONS.tag +
          '<span>标签</span></button>' +
          '</div>' +
          '<div class="tth-row">' +
          '<div class="tth-search-wrap">' +
          ICONS.search +
          '<input id="tth-xj-search" type="text" class="tth-input tth-search-input" data-tth-input="xj:search" placeholder="搜索标题或正文..." value="' +
          esc(st.search) +
          '" />' +
          (st.search
            ? '<button type="button" class="tth-search-clear" data-tth-action="xj:clear-search">' +
              ICONS.close +
              '</button>'
            : '') +
          '</div>' +
          '<select class="tth-select" data-tth-change="xj:sort">' +
          '<option value="time_desc"' +
          (st.sort === 'time_desc' ? ' selected' : '') +
          '>时间倒序</option>' +
          '<option value="time_asc"' +
          (st.sort === 'time_asc' ? ' selected' : '') +
          '>时间正序</option>' +
          '<option value="title_asc"' +
          (st.sort === 'title_asc' ? ' selected' : '') +
          '>标题 A→Z</option>' +
          '<option value="title_desc"' +
          (st.sort === 'title_desc' ? ' selected' : '') +
          '>标题 Z→A</option>' +
          '</select>' +
          '</div></div>' +
          '<div class="tth-tag-bar"><div class="tth-tag-list">' +
          tagsHtml +
          '</div><button type="button" class="tth-btn" data-tth-action="xj:toggle-mode">' +
          ICONS.filter +
          '<span>' +
          (st.tagFilterMode === 'and' ? '同时满足' : '任意一个') +
          '</span></button></div>' +
          '<div class="tth-between" style="padding:6px 14px;border-bottom:1px solid var(--tth-border);font-size:12px;color:var(--tth-muted);">' +
          '<label class="tth-switch"><input type="checkbox" data-tth-change="xj:select-all"' +
          (allSel ? ' checked' : '') +
          ' /><span>全选当前（' +
          list.length +
          ' / ' +
          data.dramas.length +
          '）</span></label><span>点击条目直接填入输入栏（不发送）</span></div>' +
          '<div class="tth-scroll">' +
          listHtml +
          '</div>' +
          '<div class="tth-batch-bar"' +
          (st.selectedIds.size === 0 ? ' hidden' : '') +
          '><span>已选 <strong>' +
          st.selectedIds.size +
          '</strong> 条</span><div class="tth-row">' +
          '<button type="button" class="tth-btn" data-tth-action="xj:open-batch-tag">批量打标签</button>' +
          '<button type="button" class="tth-btn" data-tth-action="xj:open-batch-phrase">批量插短语</button>' +
          '<button type="button" class="tth-btn tth-btn-danger" data-tth-action="xj:open-batch-del">' +
          (st.filterTagIds.length ? '摘标 / 删除' : '批量删除') +
          '</button>' +
          '<button type="button" class="tth-btn tth-btn-ghost" data-tth-action="xj:clear-sel">取消</button></div></div>';
      },
      renderSettingsBlock() {
        return (
          '<div class="tth-row">' +
          '<div class="tth-field" style="flex:1;"><div class="tth-label-row"><span>默认排序</span></div>' +
          '<select id="tth-xj-set-sort" class="tth-select" style="width:100%;">' +
          '<option value="time_desc"' +
          (settings.defaultSort === 'time_desc' ? ' selected' : '') +
          '>时间倒序</option>' +
          '<option value="time_asc"' +
          (settings.defaultSort === 'time_asc' ? ' selected' : '') +
          '>时间正序</option>' +
          '<option value="title_asc"' +
          (settings.defaultSort === 'title_asc' ? ' selected' : '') +
          '>标题 A→Z</option>' +
          '<option value="title_desc"' +
          (settings.defaultSort === 'title_desc' ? ' selected' : '') +
          '>标题 Z→A</option></select></div>' +
          '<div class="tth-field" style="flex:1;"><div class="tth-label-row"><span>默认标签筛选</span></div>' +
          '<select id="tth-xj-set-mode" class="tth-select" style="width:100%;">' +
          '<option value="and"' +
          (settings.tagFilterMode === 'and' ? ' selected' : '') +
          '>同时满足 (AND)</option>' +
          '<option value="or"' +
          (settings.tagFilterMode === 'or' ? ' selected' : '') +
          '>任意一个 (OR)</option></select></div></div>'
        );
      },
      saveSettingsFromModal() {
        settings.defaultSort = document.getElementById('tth-xj-set-sort')?.value || 'time_desc';
        settings.tagFilterMode =
          document.getElementById('tth-xj-set-mode')?.value === 'or' ? 'or' : 'and';
        st.sort = settings.defaultSort;
        st.tagFilterMode = settings.tagFilterMode;
        shellApi.saveAppSettings(APP_ID, settings);
      },
      resetSettings() {
        settings = deepClone(DEFAULT_SET);
        st.sort = settings.defaultSort;
        st.tagFilterMode = settings.tagFilterMode;
        shellApi.saveAppSettings(APP_ID, settings);
      },
      exportBackup() {
        return {
          global: deepClone(data),
          byChat: {},
          settings: deepClone(settings),
        };
      },
      prepareImport(section) {
        const g = section?.global || {};
        const existing = titleSet();
        const previewDramas = (Array.isArray(g.dramas) ? g.dramas : []).map((d) => {
          const t = String(d?.title || '').trim() || '未命名小剧场';
          const isDup = existing.has(t);
          return {
            title: t,
            content: String(d?.content || ''),
            tags: Array.isArray(d?.tags) ? d.tags.map(String) : [],
            createdAt: Number(d?.createdAt) || Date.now(),
            isDup,
            checked: !isDup,
          };
        });
        return {
          previewDramas,
          tags: Array.isArray(g.tags) ? g.tags : [],
          phrases: Array.isArray(g.phrases) ? g.phrases : [],
          settings: section?.settings || null,
        };
      },
      renderImportPreview(prep) {
        if (!prep?.previewDramas?.length) return '<div class="tth-note">该节无小剧场条目</div>';
        return (
          '<div class="tth-note">重复标题已标红且默认不勾，勾选后自动加 (1)；设置以文件为准覆盖。</div>' +
          '<div class="tth-sub-list" style="max-height:180px;overflow-y:auto;">' +
          prep.previewDramas
            .map(
              (item, idx) =>
                '<div class="tth-sub-card' +
                (item.isDup ? ' tth-dup' : '') +
                '" style="padding:7px 9px;"><div class="tth-between"><label class="tth-switch">' +
                '<input type="checkbox" data-tth-change="xj:imp-toggle" data-index="' +
                idx +
                '"' +
                (item.checked ? ' checked' : '') +
                ' /><span>' +
                esc(item.title) +
                '</span></label>' +
                (item.isDup
                  ? '<span class="tth-dup-mark">重复（默认不勾）</span>'
                  : '<span class="tth-note">新增</span>') +
                '</div></div>'
            )
            .join('') +
          '</div>'
        );
      },
      applyImport(prep) {
        if (!prep) return '';
        const tagIdMap = new Map();
        const localByName = new Map(data.tags.map((t) => [t.name.toLowerCase(), t]));
        prep.tags.forEach((t) => {
          const name = String(t?.name || '').trim();
          if (!name) return;
          const hit = localByName.get(name.toLowerCase());
          if (hit) {
            if (t.id) tagIdMap.set(String(t.id), hit.id);
          } else {
            const nt = { id: genId('tag'), name, createdAt: Number(t.createdAt) || Date.now() };
            data.tags.push(nt);
            localByName.set(name.toLowerCase(), nt);
            if (t.id) tagIdMap.set(String(t.id), nt.id);
          }
        });
        const validTags = new Set(data.tags.map((t) => t.id));
        const phrSet = new Set(data.phrases.map((p) => p.text.trim()));
        prep.phrases.forEach((p) => {
          const txt = String(p?.text || '').trim();
          if (txt && !phrSet.has(txt)) {
            data.phrases.push({ id: genId('phr'), text: p.text, createdAt: Number(p.createdAt) || Date.now() });
            phrSet.add(txt);
          }
        });
        const ts = titleSet();
        let added = 0;
        let skipped = 0;
        prep.previewDramas.forEach((item) => {
          if (!item.checked) {
            skipped += 1;
            return;
          }
          const finalT = uniqueTitle(item.title, ts);
          ts.add(finalT);
          data.dramas.push({
            id: genId('drm'),
            title: finalT,
            content: item.content,
            tags: Array.from(
              new Set(item.tags.map((id) => tagIdMap.get(id) || id).filter((id) => validTags.has(id)))
            ),
            createdAt: item.createdAt || Date.now(),
            updatedAt: Date.now(),
          });
          added += 1;
        });
        if (prep.settings) {
          settings = Object.assign({}, deepClone(DEFAULT_SET), prep.settings);
          st.sort = settings.defaultSort;
          st.tagFilterMode = settings.tagFilterMode;
          shellApi.saveAppSettings(APP_ID, settings);
        }
        save();
        return '新增 ' + added + ' 条、跳过 ' + skipped + ' 条';
      },
    });
  })();

  /* ============================================================================
   * 应用 2：聊天纪念册 (chatMemoir v0.1.0)
   * 存储命名空间：tth.apps.chatMemoir.global / tth.apps.chatMemoir.byChat.<chatId>
   * 严格遵守统计口径：无 AI/User 占比、无连续打卡、无话痨指数、不含群聊
   * ============================================================================ */

  (function defineChatMemoirApp() {
    const APP_ID = 'chatMemoir';

    const DEFAULT_MILESTONES = [
      { id: 'ms_d3', type: 'days', threshold: 3, label: '初识 3 天' },
      { id: 'ms_d7', type: 'days', threshold: 7, label: '相伴 7 天' },
      { id: 'ms_d30', type: 'days', threshold: 30, label: '满月 30 天' },
      { id: 'ms_m50', type: 'floors', threshold: 50, label: '50 楼留念' },
      { id: 'ms_m100', type: 'floors', threshold: 100, label: '百楼同行' },
      { id: 'ms_m500', type: 'floors', threshold: 500, label: '500 楼长谈' },
      { id: 'ms_m1000', type: 'floors', threshold: 1000, label: '千楼纪念' },
      { id: 'ms_w10k', type: 'words', threshold: 10000, label: '万字篇章' },
      { id: 'ms_w100k', type: 'words', threshold: 100000, label: '十万字长卷' },
      { id: 'ms_d100', type: 'days', threshold: 100, label: '百日纪念' },
      { id: 'ms_d365', type: 'days', threshold: 365, label: '周年之约' },
    ];

    const CARD_TEMPLATES = [
      { id: 'heart', name: '1. 爱心纪念卡', w: 1080, h: 1440 },
      { id: 'dashboard', name: '2. 数据仪表盘卡', w: 1080, h: 1440 },
      { id: 'heatmap', name: '3. 热力图年卡', w: 1080, h: 1080 },
      { id: 'receipt', name: '4. 聊天小票卡', w: 720, h: 1280 },
      { id: 'profile', name: '5. 角色档案卡', w: 1080, h: 1440 },
      { id: 'badges', name: '6. 成就徽章卡', w: 1080, h: 1080 },
      { id: 'bookmark', name: '7. 简洁书签卡', w: 720, h: 1600 },
      { id: 'minimal', name: '8. 极简数字卡', w: 1080, h: 1080 },
    ];

    const QUOTE_TEMPLATES = [
      { id: 'poem', name: '文艺诗句', w: 960, h: 1200 },
      { id: 'sticky', name: '便签纸', w: 900, h: 900 },
      { id: 'polaroid', name: '拍立得', w: 920, h: 1120 },
      { id: 'newspaper', name: '报纸剪报', w: 960, h: 1200 },
      { id: 'minimal', name: '极简白', w: 960, h: 960 },
      { id: 'letter', name: '信纸情书', w: 960, h: 1280 },
      { id: 'bookmark', name: '简洁书签', w: 680, h: 1520 },
      { id: 'neon', name: '深色霓虹', w: 960, h: 1080 },
    ];

    const BG_PRESETS = [
      { id: 'slate', name: '暮夜深蓝', colors: ['#151926', '#232c45'], light: false },
      { id: 'paper', name: '温润米白', colors: ['#faf8f3', '#efeadd'], light: true },
      { id: 'rose', name: '柔雾晚霞', colors: ['#2b1b28', '#522c42'], light: false },
      { id: 'forest', name: '青松墨绿', colors: ['#13231f', '#1f3b34'], light: false },
      { id: 'sky', name: '晴空微蓝', colors: ['#eef5ff', '#dce8fb'], light: true },
    ];

    const DEFAULT_SET = {
      userName: '',
      userNickname: '',
      userAvatar: '',
      customFontName: '',
      cardWatermark: true,
      cardShowAvatars: true,
      cardShowHeatmap: true,
      cardShowBadges: true,
      cardBgPreset: 'slate',
      cardCustomBg: '',
    };

    let globalData = {
      charIndex: {}, // charId -> { charId, charName, charAvatarUrl, floors, chatDays, knowDays, totalWords, totalBytes, totalTokens, tokenEstimated, litBadges, todayKey, todayFloors, updatedAt }
      charOverrides: {}, // charId -> { charAvatar, charNickname, userAvatar, userName }
      quotes: [], // { id, text, charName, date, tag, createdAt }
      milestones: deepClone(DEFAULT_MILESTONES),
    };
    let settings = deepClone(DEFAULT_SET);

    const ui = {
      tab: 'overview', // overview | heatmap | cards | quotes | rank | badges | settings
      heatmapMonth: formatMonthKey(new Date()),
      cardTpl: 'heart',
      quoteTpl: 'bookmark',
      quoteSearch: '',
      quoteDraftText: '',
      quoteDraftChar: '',
      quoteDraftTag: '',
      activeQuoteId: null,
      rankDim: 'floors', // floors | chatDays | totalBytes | totalWords | totalTokens
      inspectCharId: null,
      lastFingerprint: '',
      cachedStats: null,
    };

    function load() {
      const raw = shellApi.loadAppData(APP_ID, 'global', null);
      if (raw && typeof raw === 'object') {
        globalData = {
          charIndex: raw.charIndex && typeof raw.charIndex === 'object' ? raw.charIndex : {},
          charOverrides: raw.charOverrides && typeof raw.charOverrides === 'object' ? raw.charOverrides : {},
          quotes: Array.isArray(raw.quotes) ? raw.quotes : [],
          milestones:
            Array.isArray(raw.milestones) && raw.milestones.length > 0
              ? raw.milestones
              : deepClone(DEFAULT_MILESTONES),
        };
      }
      settings = shellApi.loadAppSettings(APP_ID, DEFAULT_SET);
    }

    function save(opts) {
      shellApi.saveAppData(APP_ID, 'global', globalData, opts);
    }

    /* ---- 统计口径实现 ---- */

    function cleanDisplayText(raw) {
      let s = String(raw || '');
      // 去掉隐藏标签块与 HTML 标签
      s = s.replace(/<style[\s\S]*?<\/style>/gi, ' ');
      s = s.replace(/<script[\s\S]*?<\/script>/gi, ' ');
      s = s.replace(/<[^>]+>/g, ' ');
      s = s.replace(/\s+/g, ' ').trim();
      return s;
    }

    function countWordsAccurate(cleanText) {
      if (!cleanText) return 0;
      const cjk = (cleanText.match(/[\u4e00-\u9fff\u3400-\u4dbf\u3040-\u30ff\uac00-\ud7af]/g) || []).length;
      const en = (cleanText.match(/[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*/g) || []).length;
      return cjk + en;
    }

    function parseMsgDate(m, fallbackMs) {
      const raw = m.send_date || m.timestamp || m.createdAt || m.date;
      if (typeof raw === 'number' && !Number.isNaN(raw)) return new Date(raw);
      if (typeof raw === 'string' && raw.trim()) {
        const d = new Date(raw);
        if (!Number.isNaN(d.getTime())) return d;
      }
      return new Date(fallbackMs);
    }

    function computeCurrentChatStats(force) {
      const info = shellApi.getCurrentChatInfo();
      if (info.isGroup) {
        return { isGroup: true, info };
      }

      const rawMsgs = shellApi.getChatMessagesSafe();
      const nonSys = rawMsgs.filter((m) => m && !m.is_system && m.role !== 'system');
      const last = nonSys[nonSys.length - 1];
      const fp =
        info.chatId +
        '|' +
        nonSys.length +
        '|' +
        String(last?.mes || last?.content || '').length +
        '|' +
        String(last?.send_date || last?.timestamp || '');

      if (!force && ui.lastFingerprint === fp && ui.cachedStats) {
        return ui.cachedStats;
      }

      const todayKey = formatDateKey(new Date());
      const dateSet = new Set();
      const monthBuckets = {}; // 'YYYY-MM' -> { dayNum: count }
      const slots = { morning: 0, afternoon: 0, evening: 0, late: 0 };
      let totalWords = 0;
      let longestWords = 0;
      let firstDateMs = Infinity;
      let todayFloors = 0;
      let todayWords = 0;
      const todaySlots = { morning: 0, afternoon: 0, evening: 0, late: 0 };

      const nowMs = Date.now();
      for (let i = 0; i < nonSys.length; i += 1) {
        const m = nonSys[i];
        const text = cleanDisplayText(m.mes || m.content || '');
        const w = countWordsAccurate(text);
        totalWords += w;
        if (w > longestWords) longestWords = w;

        const d = parseMsgDate(m, nowMs - (nonSys.length - i) * 60000);
        if (d.getTime() < firstDateMs) firstDateMs = d.getTime();
        const dk = formatDateKey(d);
        dateSet.add(dk);

        const mk = formatMonthKey(d);
        if (!monthBuckets[mk]) monthBuckets[mk] = {};
        const dayNum = d.getDate();
        monthBuckets[mk][dayNum] = (monthBuckets[mk][dayNum] || 0) + 1;

        const hr = d.getHours();
        const slotKey = hr >= 6 && hr < 12 ? 'morning' : hr >= 12 && hr < 18 ? 'afternoon' : hr >= 18 ? 'evening' : 'late';
        slots[slotKey] += 1;

        if (dk === todayKey) {
          todayFloors += 1;
          todayWords += w;
          todaySlots[slotKey] += 1;
        }
      }

      const floors = nonSys.length;
      const chatDays = dateSet.size;
      let knowDays = 0;
      if (floors > 0 && Number.isFinite(firstDateMs)) {
        const startDay = new Date(firstDateMs);
        startDay.setHours(0, 0, 0, 0);
        const todayZero = new Date();
        todayZero.setHours(0, 0, 0, 0);
        knowDays = Math.max(1, Math.floor((todayZero.getTime() - startDay.getTime()) / 86400000) + 1);
      }

      const totalBytes = new Blob([JSON.stringify(nonSys)]).size;
      const avgWords = floors > 0 ? Math.round(totalWords / floors) : 0;

      // Token：优先尝试 ST tokenizer，失败则估算并标“约”
      let totalTokens = 0;
      let tokenEstimated = true;
      const ctx = shellApi.ctx();
      if (typeof ctx.getTokenCount === 'function' && floors > 0) {
        try {
          const joined = nonSys.map((m) => cleanDisplayText(m.mes || m.content || '')).join('\n');
          const exact = ctx.getTokenCount(joined);
          if (typeof exact === 'number' && !Number.isNaN(exact) && exact >= 0) {
            totalTokens = exact;
            tokenEstimated = false;
          }
        } catch (ignore) {
          // fallback below
        }
      }
      if (tokenEstimated) {
        totalTokens = Math.round(totalWords * 1.15);
      }
      const todayTokens = Math.round(todayWords * 1.15);

      const litBadges = evaluateBadges({ knowDays, chatDays, floors, totalWords });

      const result = {
        isGroup: false,
        info,
        floors,
        knowDays,
        chatDays,
        totalWords,
        longestWords,
        avgWords,
        totalBytes,
        totalTokens,
        tokenEstimated,
        slots,
        monthBuckets,
        today: {
          dateKey: todayKey,
          floors: todayFloors,
          words: todayWords,
          tokens: todayTokens,
          slots: todaySlots,
        },
        litBadges,
      };

      ui.lastFingerprint = fp;
      ui.cachedStats = result;

      // 增量写入聊天快照与全局排行榜索引
      if (floors > 0) {
        globalData.charIndex[info.charId] = {
          charId: info.charId,
          charName: info.charName,
          charAvatarUrl: info.charAvatarUrl,
          floors,
          knowDays,
          chatDays,
          totalWords,
          totalBytes,
          totalTokens,
          tokenEstimated,
          litBadgeCount: litBadges.length,
          todayKey,
          todayFloors,
          updatedAt: Date.now(),
        };
        save();
        shellApi.saveAppData(APP_ID, info.chatId, {
          floors,
          knowDays,
          chatDays,
          totalWords,
          totalBytes,
          totalTokens,
          updatedAt: Date.now(),
        });
      }

      return result;
    }

    function evaluateBadges(metrics) {
      return (globalData.milestones || []).filter((ms) => {
        if (ms.type === 'days') return (metrics.knowDays || 0) >= ms.threshold;
        if (ms.type === 'floors') return (metrics.floors || 0) >= ms.threshold;
        if (ms.type === 'words') return (metrics.totalWords || 0) >= ms.threshold;
        return false;
      });
    }

    function formatMB(bytes) {
      const mb = (bytes || 0) / (1024 * 1024);
      return mb < 0.01 && bytes > 0 ? '<0.01 MB' : mb.toFixed(2) + ' MB';
    }

    function getPersonaDisplay(charId, defaultCharName, defaultCharAvatar, defaultUserName) {
      const ov = globalData.charOverrides[charId] || {};
      return {
        charName: ov.charNickname || defaultCharName || '角色',
        charAvatar: ov.charAvatar || defaultCharAvatar || '',
        userName: ov.userName || settings.userNickname || settings.userName || defaultUserName || '你',
        userAvatar: ov.userAvatar || settings.userAvatar || '',
      };
    }

    function getTodayTopChar() {
      const todayKey = formatDateKey(new Date());
      const entries = Object.values(globalData.charIndex || {}).filter(
        (c) => c && c.todayKey === todayKey && (c.todayFloors || 0) > 0
      );
      if (!entries.length) return null;
      entries.sort((a, b) => (b.todayFloors || 0) - (a.todayFloors || 0));
      return entries[0];
    }

    /* ---- Canvas 卡片渲染（8 种版式 + 8 套金句模版 + 今日小票） ---- */

    function loadImgSafe(src) {
      return new Promise((resolve) => {
        if (!src) return resolve(null);
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => resolve(img);
        img.onerror = () => resolve(null);
        img.src = src;
      });
    }

    function drawRoundedRect(c, x, y, w, h, r) {
      c.beginPath();
      c.moveTo(x + r, y);
      c.arcTo(x + w, y, x + w, y + h, r);
      c.arcTo(x + w, y + h, x, y + h, r);
      c.arcTo(x, y + h, x, y, r);
      c.arcTo(x, y, x + w, y, r);
      c.closePath();
    }

    function drawCircleAvatar(c, img, cx, cy, radius, fallbackChar, fgColor) {
      c.save();
      c.beginPath();
      c.arc(cx, cy, radius, 0, Math.PI * 2);
      c.closePath();
      c.clip();
      if (img) {
        c.drawImage(img, cx - radius, cy - radius, radius * 2, radius * 2);
      } else {
        c.fillStyle = 'rgba(76, 123, 243, 0.25)';
        c.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);
        c.fillStyle = fgColor;
        c.font = '700 ' + Math.round(radius * 0.85) + 'px ' + getFontStack();
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        c.fillText(String(fallbackChar || '?').slice(0, 1), cx, cy + 2);
      }
      c.restore();
      c.beginPath();
      c.arc(cx, cy, radius, 0, Math.PI * 2);
      c.lineWidth = 4;
      c.strokeStyle = 'rgba(255,255,255,0.45)';
      c.stroke();
    }

    function wrapCanvasText(c, text, x, y, maxW, lineH, maxLines) {
      const chars = Array.from(String(text || ''));
      let line = '';
      let cy = y;
      let linesDrawn = 0;
      for (let i = 0; i < chars.length; i += 1) {
        const ch = chars[i];
        if (ch === '\n') {
          c.fillText(line, x, cy);
          line = '';
          cy += lineH;
          linesDrawn += 1;
          if (maxLines && linesDrawn >= maxLines) return cy;
          continue;
        }
        const test = line + ch;
        if (c.measureText(test).width > maxW && line) {
          c.fillText(line, x, cy);
          line = ch;
          cy += lineH;
          linesDrawn += 1;
          if (maxLines && linesDrawn >= maxLines) return cy;
        } else {
          line = test;
        }
      }
      if (line) c.fillText(line, x, cy);
      return cy + lineH;
    }

    function getFontStack() {
      return (
        (settings.customFontName ? '"' + settings.customFontName + '", ' : '') +
        '"PingFang SC", "Microsoft YaHei", system-ui, sans-serif'
      );
    }

    async function renderCardCanvas(canvas, stats) {
      if (!canvas || !stats || stats.isGroup) return;
      try {
        if (document.fonts && document.fonts.ready) await document.fonts.ready;
      } catch (ignore) {
        // ignore
      }

      const tpl = CARD_TEMPLATES.find((t) => t.id === ui.cardTpl) || CARD_TEMPLATES[0];
      canvas.width = tpl.w;
      canvas.height = tpl.h;
      const c = canvas.getContext('2d');
      if (!c) return;

      const preset = BG_PRESETS.find((p) => p.id === settings.cardBgPreset) || BG_PRESETS[0];
      const fg = preset.light ? '#171c26' : '#f1f4fa';
      const muted = preset.light ? '#5b6578' : '#a4aec4';
      const accent = preset.light ? '#2563eb' : '#6c95ff';
      const cardFill = preset.light ? 'rgba(255,255,255,0.78)' : 'rgba(255,255,255,0.07)';
      const borderStroke = preset.light ? 'rgba(15,23,42,0.12)' : 'rgba(255,255,255,0.14)';

      // 背景
      const grad = c.createLinearGradient(0, 0, tpl.w, tpl.h);
      grad.addColorStop(0, preset.colors[0]);
      grad.addColorStop(1, preset.colors[1]);
      c.fillStyle = grad;
      c.fillRect(0, 0, tpl.w, tpl.h);

      if (settings.cardCustomBg) {
        const bgImg = await loadImgSafe(settings.cardCustomBg);
        if (bgImg) {
          c.save();
          c.globalAlpha = 0.34;
          c.drawImage(bgImg, 0, 0, tpl.w, tpl.h);
          c.restore();
        }
      }

      const persona = getPersonaDisplay(
        stats.info.charId,
        stats.info.charName,
        stats.info.charAvatarUrl,
        stats.info.userName
      );
      const [charImg, userImg] = await Promise.all([
        loadImgSafe(persona.charAvatar),
        loadImgSafe(persona.userAvatar),
      ]);

      const font = getFontStack();
      const tokenStr = (stats.tokenEstimated ? '约 ' : '') + stats.totalTokens.toLocaleString();

      // 8 种版式绘制
      if (tpl.id === 'receipt') {
        // 4. 聊天小票卡
        c.fillStyle = '#fcfbf7';
        drawRoundedRect(c, 56, 60, tpl.w - 112, tpl.h - 120, 18);
        c.fill();
        c.fillStyle = '#18181b';
        c.textAlign = 'center';
        c.font = '700 42px ' + font;
        c.fillText('聊天纪念小票', tpl.w / 2, 160);
        c.font = '400 24px ' + font;
        c.fillStyle = '#64748b';
        c.fillText(persona.charName + ' × ' + persona.userName, tpl.w / 2, 212);
        c.fillText('DATE: ' + formatDateKey(new Date()), tpl.w / 2, 254);

        c.strokeStyle = '#cbd5e1';
        c.setLineDash([8, 8]);
        c.beginPath();
        c.moveTo(96, 294);
        c.lineTo(tpl.w - 96, 294);
        c.stroke();
        c.setLineDash([]);

        const rows = [
          ['相识与聊天', '相识 ' + stats.knowDays + ' 天 / 聊天 ' + stats.chatDays + ' 天'],
          ['总楼层数', stats.floors + ' 楼'],
          ['总字数', stats.totalWords.toLocaleString() + ' 字'],
          ['聊天大小', formatMB(stats.totalBytes)],
          ['总 Token', tokenStr],
          ['最长单条', stats.longestWords + ' 字'],
          ['平均每楼', stats.avgWords + ' 字'],
        ];
        let ry = 365;
        rows.forEach(([k, v]) => {
          c.textAlign = 'left';
          c.fillStyle = '#64748b';
          c.font = '400 26px ' + font;
          c.fillText(k, 100, ry);
          c.textAlign = 'right';
          c.fillStyle = '#0f172a';
          c.font = '700 28px ' + font;
          c.fillText(v, tpl.w - 100, ry);
          ry += 78;
        });

        c.strokeStyle = '#cbd5e1';
        c.setLineDash([8, 8]);
        c.beginPath();
        c.moveTo(96, ry + 20);
        c.lineTo(tpl.w - 96, ry + 20);
        c.stroke();
        c.setLineDash([]);
        c.textAlign = 'center';
        c.fillStyle = '#64748b';
        c.font = '400 22px ' + font;
        c.fillText('已点亮里程碑徽章 ' + stats.litBadges.length + ' 枚', tpl.w / 2, ry + 78);
      } else if (tpl.id === 'bookmark') {
        // 7. 简洁书签卡
        c.strokeStyle = borderStroke;
        c.lineWidth = 3;
        drawRoundedRect(c, 52, 52, tpl.w - 104, tpl.h - 104, 28);
        c.stroke();
        if (settings.cardShowAvatars) {
          drawCircleAvatar(c, charImg, tpl.w / 2, 230, 86, persona.charName, fg);
        }
        c.textAlign = 'center';
        c.fillStyle = fg;
        c.font = '700 44px ' + font;
        c.fillText(persona.charName, tpl.w / 2, 385);
        c.fillStyle = muted;
        c.font = '400 26px ' + font;
        c.fillText('相识 ' + stats.knowDays + ' 天，其中聊天 ' + stats.chatDays + ' 天', tpl.w / 2, 445);

        const q = globalData.quotes[0]?.text || '每一次对话，都是共同写下的纪念。';
        c.fillStyle = fg;
        c.font = '500 34px ' + font;
        wrapCanvasText(c, '“' + q + '”', tpl.w / 2, 660, tpl.w - 180, 58, 7);

        c.fillStyle = accent;
        c.font = '700 54px ' + font;
        c.fillText(stats.totalWords.toLocaleString() + ' 字', tpl.w / 2, 1280);
        c.fillStyle = muted;
        c.font = '400 26px ' + font;
        c.fillText(stats.floors + ' 楼 · ' + tokenStr + ' tokens', tpl.w / 2, 1345);
      } else if (tpl.id === 'minimal') {
        // 8. 极简数字卡
        c.textAlign = 'left';
        c.fillStyle = muted;
        c.font = '500 30px ' + font;
        c.fillText(persona.charName + ' · ' + formatDateKey(new Date()), 90, 140);
        c.fillStyle = fg;
        c.font = '700 132px ' + font;
        c.fillText(String(stats.knowDays), 86, 410);
        c.fillStyle = muted;
        c.font = '400 34px ' + font;
        c.fillText('DAYS TOGETHER · 聊天 ' + stats.chatDays + ' 天', 92, 476);

        c.fillStyle = fg;
        c.font = '700 72px ' + font;
        c.fillText(stats.totalWords.toLocaleString() + ' 字', 90, 680);
        c.fillStyle = muted;
        c.font = '400 32px ' + font;
        c.fillText(stats.floors + ' 楼  /  ' + formatMB(stats.totalBytes) + '  /  ' + tokenStr + ' token', 90, 748);
      } else {
        // 1.爱心纪念 / 2.仪表盘 / 3.热力图年卡 / 5.角色档案 / 6.成就徽章
        const pad = 76;
        c.textAlign = 'center';
        if (settings.cardShowAvatars) {
          drawCircleAvatar(c, charImg, tpl.w / 2 - 86, 210, 76, persona.charName, fg);
          drawCircleAvatar(c, userImg, tpl.w / 2 + 86, 210, 76, persona.userName, fg);
        }
        c.fillStyle = fg;
        c.font = '700 46px ' + font;
        c.fillText(persona.charName + '  ×  ' + persona.userName, tpl.w / 2, 355);
        c.fillStyle = accent;
        c.font = '600 32px ' + font;
        c.fillText('相识 ' + stats.knowDays + ' 天，其中聊天 ' + stats.chatDays + ' 天', tpl.w / 2, 416);

        // 指标卡片网格
        const kpis = [
          ['总楼层', stats.floors + ' 楼'],
          ['总字数', stats.totalWords.toLocaleString() + ' 字'],
          ['总大小', formatMB(stats.totalBytes)],
          ['总 Token', tokenStr],
        ];
        const boxW = (tpl.w - pad * 2 - 28) / 2;
        const boxH = 148;
        kpis.forEach(([label, val], idx) => {
          const col = idx % 2;
          const row = Math.floor(idx / 2);
          const bx = pad + col * (boxW + 28);
          const by = 480 + row * (boxH + 24);
          c.fillStyle = cardFill;
          drawRoundedRect(c, bx, by, boxW, boxH, 18);
          c.fill();
          c.strokeStyle = borderStroke;
          c.lineWidth = 2;
          c.stroke();

          c.textAlign = 'left';
          c.fillStyle = muted;
          c.font = '500 24px ' + font;
          c.fillText(label, bx + 30, by + 50);
          c.fillStyle = fg;
          c.font = '700 42px ' + font;
          c.fillText(val, bx + 30, by + 110);
        });

        let curY = 850;
        if ((tpl.id === 'heatmap' || tpl.id === 'dashboard' || settings.cardShowHeatmap) && curY + 180 < tpl.h) {
          c.fillStyle = cardFill;
          drawRoundedRect(c, pad, curY, tpl.w - pad * 2, 165, 18);
          c.fill();
          c.textAlign = 'left';
          c.fillStyle = muted;
          c.font = '500 22px ' + font;
          c.fillText('本月活跃热力缩略（' + ui.heatmapMonth + '）', pad + 26, curY + 42);
          const bucket = stats.monthBuckets[ui.heatmapMonth] || {};
          for (let d = 1; d <= 31; d += 1) {
            const cnt = bucket[d] || 0;
            const col = (d - 1) % 16;
            const row = Math.floor((d - 1) / 16);
            const cx = pad + 26 + col * 54;
            const cy = curY + 64 + row * 44;
            c.fillStyle =
              cnt >= 10
                ? '#4c7bf3'
                : cnt >= 5
                  ? 'rgba(76,123,243,0.68)'
                  : cnt >= 1
                    ? 'rgba(76,123,243,0.32)'
                    : borderStroke;
            drawRoundedRect(c, cx, cy, 38, 32, 6);
            c.fill();
          }
          curY += 196;
        }

        if ((tpl.id === 'badges' || settings.cardShowBadges) && curY + 120 < tpl.h) {
          c.textAlign = 'left';
          c.fillStyle = muted;
          c.font = '500 24px ' + font;
          const badgeLine = stats.litBadges.length
            ? stats.litBadges.slice(0, 6).map((b) => b.label).join(' · ')
            : '继续聊天解锁更多纪念徽章';
          c.fillText('已点亮徽章：' + badgeLine, pad, curY + 34);
        }
      }

      // 水印开关
      if (settings.cardWatermark) {
        c.textAlign = 'center';
        c.fillStyle = muted;
        c.font = '400 20px ' + font;
        c.fillText('聊天纪念册 · ' + formatDateKey(new Date()), tpl.w / 2, tpl.h - 32);
      }
    }

    async function renderQuoteCanvas(canvas, quoteObj) {
      if (!canvas || !quoteObj) return;
      const tpl = QUOTE_TEMPLATES.find((t) => t.id === ui.quoteTpl) || QUOTE_TEMPLATES[0];
      canvas.width = tpl.w;
      canvas.height = tpl.h;
      const c = canvas.getContext('2d');
      if (!c) return;
      const font = getFontStack();

      const dark = tpl.id === 'neon';
      c.fillStyle =
        tpl.id === 'sticky'
          ? '#fef3c7'
          : tpl.id === 'newspaper'
            ? '#f3efe6'
            : tpl.id === 'letter'
              ? '#fff7f8'
              : dark
                ? '#0f1320'
                : '#ffffff';
      c.fillRect(0, 0, tpl.w, tpl.h);

      c.strokeStyle = dark ? '#38bdf8' : 'rgba(15,23,42,0.16)';
      c.lineWidth = tpl.id === 'polaroid' ? 28 : 4;
      drawRoundedRect(c, 42, 42, tpl.w - 84, tpl.h - 84, tpl.id === 'bookmark' ? 26 : 14);
      c.stroke();

      c.fillStyle = dark ? '#e2e8f0' : '#18181b';
      c.textAlign = 'left';
      c.font = '600 26px ' + font;
      c.fillText(tpl.name, 88, 128);

      c.font = '500 38px ' + font;
      wrapCanvasText(c, '“' + quoteObj.text + '”', 88, 260, tpl.w - 176, 64, 12);

      c.fillStyle = dark ? '#94a3b8' : '#64748b';
      c.font = '400 24px ' + font;
      const meta = [quoteObj.charName, quoteObj.date, quoteObj.tag].filter(Boolean).join(' · ');
      c.fillText(meta || formatDateKey(new Date()), 88, tpl.h - 108);
    }

    function openTodayReceiptModal() {
      const stats = computeCurrentChatStats(false);
      if (stats.isGroup) {
        shellApi.showToast('群聊不计入今日小票统计', true);
        return;
      }
      const topChar = getTodayTopChar();
      const s = stats.today;
      const slotText =
        '早 ' +
        s.slots.morning +
        ' / 午 ' +
        s.slots.afternoon +
        ' / 晚 ' +
        s.slots.evening +
        ' / 深夜 ' +
        s.slots.late;

      shellApi.openModal({
        title: '今日数据小票（' + s.dateKey + '）',
        bodyHtml:
          '<div class="tth-sub-card">' +
          '<div class="tth-between"><span>今日楼层</span><strong>' +
          s.floors +
          ' 楼</strong></div>' +
          '<div class="tth-between"><span>今日字数</span><strong>' +
          s.words.toLocaleString() +
          ' 字</strong></div>' +
          '<div class="tth-between"><span>今日 Token</span><strong>约 ' +
          s.tokens.toLocaleString() +
          '</strong></div>' +
          '<div class="tth-between"><span>活跃时段</span><span class="tth-note">' +
          slotText +
          '</span></div>' +
          '<div class="tth-divider"></div>' +
          '<div class="tth-between"><span>今天聊得最多的角色</span><strong>' +
          (topChar ? esc(topChar.charName) + '（' + topChar.todayFloors + ' 楼）' : '今日暂无记录') +
          '</strong></div></div>' +
          '<div class="tth-canvas-wrap"><canvas id="tth-cm-today-canvas"></canvas></div>',
        footerHtml:
          '<button type="button" class="tth-btn" data-tth-action="shell:close-modal">关闭</button>' +
          '<button type="button" class="tth-btn tth-btn-primary" data-tth-action="cm:export-today">' +
          ICONS.download +
          '<span>导出今日小票 PNG</span></button>',
        afterRender() {
          const canvas = document.getElementById('tth-cm-today-canvas');
          if (!canvas) return;
          canvas.width = 680;
          canvas.height = 880;
          const c = canvas.getContext('2d');
          if (!c) return;
          const font = getFontStack();
          c.fillStyle = '#fcfbf7';
          c.fillRect(0, 0, 680, 880);
          c.strokeStyle = '#cbd5e1';
          c.lineWidth = 3;
          drawRoundedRect(c, 36, 36, 608, 808, 16);
          c.stroke();
          c.fillStyle = '#0f172a';
          c.textAlign = 'center';
          c.font = '700 38px ' + font;
          c.fillText('今日聊天小票', 340, 122);
          c.fillStyle = '#64748b';
          c.font = '400 22px ' + font;
          c.fillText(s.dateKey + ' · ' + stats.info.charName, 340, 166);
          const lines = [
            ['今日楼层', s.floors + ' 楼'],
            ['今日字数', s.words.toLocaleString() + ' 字'],
            ['今日 Token', '约 ' + s.tokens.toLocaleString()],
            ['活跃时段', slotText],
            ['今日最活跃角色', topChar ? topChar.charName + ' (' + topChar.todayFloors + '楼)' : '暂无'],
          ];
          let y = 260;
          lines.forEach(([k, v]) => {
            c.textAlign = 'left';
            c.fillStyle = '#64748b';
            c.font = '400 24px ' + font;
            c.fillText(k, 78, y);
            c.textAlign = 'right';
            c.fillStyle = '#0f172a';
            c.font = '700 25px ' + font;
            c.fillText(v, 602, y);
            y += 96;
          });
        },
      });
    }

    function renderHeatmapTab(stats) {
      const [yStr, mStr] = ui.heatmapMonth.split('-');
      const year = Number(yStr) || new Date().getFullYear();
      const month = Number(mStr) || new Date().getMonth() + 1;
      const firstDay = new Date(year, month - 1, 1);
      const daysInMonth = new Date(year, month, 0).getDate();
      const startWeekday = firstDay.getDay();
      const bucket = stats.monthBuckets[ui.heatmapMonth] || {};

      let monthTotal = 0;
      const cells = [];
      ['日', '一', '二', '三', '四', '五', '六'].forEach((w) => {
        cells.push('<div class="tth-hm-weekday">' + w + '</div>');
      });
      for (let e = 0; e < startWeekday; e += 1) {
        cells.push('<div class="tth-hm-cell tth-hm-empty"></div>');
      }
      for (let d = 1; d <= daysInMonth; d += 1) {
        const cnt = bucket[d] || 0;
        monthTotal += cnt;
        const lv = cnt >= 12 ? 'tth-hm-l4' : cnt >= 6 ? 'tth-hm-l3' : cnt >= 3 ? 'tth-hm-l2' : cnt >= 1 ? 'tth-hm-l1' : '';
        cells.push(
          '<div class="tth-hm-cell ' +
            lv +
            '" title="' +
            ui.heatmapMonth +
            '-' +
            String(d).padStart(2, '0') +
            '：' +
            cnt +
            ' 条"><span>' +
            d +
            '</span>' +
            (cnt > 0 ? '<span style="font-size:10px;opacity:.85;">' + cnt + '</span>' : '') +
            '</div>'
        );
      }

      return (
        '<div class="tth-between">' +
        '<div class="tth-row">' +
        '<button type="button" class="tth-btn" data-tth-action="cm:hm-prev">上一月</button>' +
        '<input type="month" class="tth-input" style="width:auto;" data-tth-change="cm:hm-pick" value="' +
        esc(ui.heatmapMonth) +
        '" />' +
        '<button type="button" class="tth-btn" data-tth-action="cm:hm-next">下一月</button>' +
        '</div><span class="tth-note">本月共 ' +
        monthTotal +
        ' 条消息（按月按需加载）</span></div>' +
        '<div class="tth-heatmap-grid">' +
        cells.join('') +
        '</div>'
      );
    }

    function renderCardsTab() {
      const tplOpts = CARD_TEMPLATES.map(
        (t) =>
          '<option value="' +
          esc(t.id) +
          '"' +
          (ui.cardTpl === t.id ? ' selected' : '') +
          '>' +
          esc(t.name) +
          '（' +
          t.w +
          '×' +
          t.h +
          '）</option>'
      ).join('');

      const bgOpts = BG_PRESETS.map(
        (b) =>
          '<option value="' +
          esc(b.id) +
          '"' +
          (settings.cardBgPreset === b.id ? ' selected' : '') +
          '>' +
          esc(b.name) +
          '</option>'
      ).join('');

      return (
        '<div class="tth-row">' +
        '<select class="tth-select" style="flex:1 1 200px;" data-tth-change="cm:card-tpl">' +
        tplOpts +
        '</select>' +
        '<select class="tth-select" data-tth-change="cm:card-bg">' +
        bgOpts +
        '</select>' +
        '<label class="tth-btn" style="cursor:pointer;">' +
        ICONS.upload +
        '<span>上传背景图</span><input type="file" accept="image/*" style="display:none;" data-tth-change="cm:card-upload-bg" /></label>' +
        '<button type="button" class="tth-btn tth-btn-primary" data-tth-action="cm:card-export">' +
        ICONS.download +
        '<span>导出 PNG</span></button>' +
        '</div>' +
        '<div class="tth-row">' +
        '<label class="tth-switch"><input type="checkbox" data-tth-change="cm:card-opt-avatars"' +
        (settings.cardShowAvatars ? ' checked' : '') +
        ' /><span>显示头像</span></label>' +
        '<label class="tth-switch"><input type="checkbox" data-tth-change="cm:card-opt-hm"' +
        (settings.cardShowHeatmap ? ' checked' : '') +
        ' /><span>热力图缩略</span></label>' +
        '<label class="tth-switch"><input type="checkbox" data-tth-change="cm:card-opt-badges"' +
        (settings.cardShowBadges ? ' checked' : '') +
        ' /><span>展示徽章</span></label>' +
        '<label class="tth-switch"><input type="checkbox" data-tth-change="cm:card-opt-wm"' +
        (settings.cardWatermark ? ' checked' : '') +
        ' /><span>底部水印</span></label>' +
        (settings.cardCustomBg
          ? '<button type="button" class="tth-btn tth-btn-ghost" data-tth-action="cm:card-clear-bg">清除自定义背景</button>'
          : '') +
        '</div>' +
        '<div class="tth-canvas-wrap"><canvas id="tth-cm-card-canvas"></canvas></div>'
      );
    }

    function renderQuotesTab(stats) {
      const kw = ui.quoteSearch.trim().toLowerCase();
      const filtered = globalData.quotes.filter((q) => {
        if (!kw) return true;
        return (
          String(q.text || '').toLowerCase().includes(kw) ||
          String(q.charName || '').toLowerCase().includes(kw) ||
          String(q.tag || '').toLowerCase().includes(kw)
        );
      });

      const activeQ =
        globalData.quotes.find((q) => q.id === ui.activeQuoteId) ||
        (ui.quoteDraftText.trim()
          ? {
              text: ui.quoteDraftText.trim(),
              charName: ui.quoteDraftChar || stats.info.charName,
              date: formatDateKey(new Date()),
              tag: ui.quoteDraftTag,
            }
          : globalData.quotes[0] || null);

      const tplOpts = QUOTE_TEMPLATES.map(
        (t) =>
          '<option value="' +
          esc(t.id) +
          '"' +
          (ui.quoteTpl === t.id ? ' selected' : '') +
          '>' +
          esc(t.name) +
          '</option>'
      ).join('');

      const listHtml = filtered.length
        ? filtered
            .map(
              (q) =>
                '<div class="tth-sub-card">' +
                '<div style="font-size:13.5px;white-space:pre-wrap;">“' +
                esc(q.text) +
                '”</div>' +
                '<div class="tth-between"><span class="tth-note">' +
                esc([q.charName, q.date, q.tag].filter(Boolean).join(' · ')) +
                '</span><div class="tth-row">' +
                '<button type="button" class="tth-btn" data-tth-action="cm:quote-preview" data-id="' +
                esc(q.id) +
                '">预览出图</button>' +
                '<button type="button" class="tth-btn tth-btn-danger" data-tth-action="cm:quote-del" data-id="' +
                esc(q.id) +
                '">删除</button></div></div></div>'
            )
            .join('')
        : '<div class="tth-note">暂无金句，可在上方输入或从当前聊天导入一句。</div>';

      return (
        '<div class="tth-sub-card">' +
        '<div class="tth-between"><strong>新增金句并生成纪念图</strong>' +
        '<button type="button" class="tth-btn" data-tth-action="cm:quote-pick-chat">从当前聊天挑选一句</button></div>' +
        '<textarea id="tth-cm-q-text" class="tth-textarea" style="min-height:68px;" placeholder="输入想要珍藏的一句话...">' +
        esc(ui.quoteDraftText) +
        '</textarea>' +
        '<div class="tth-row">' +
        '<input id="tth-cm-q-char" type="text" class="tth-input" style="flex:1 1 130px;" placeholder="出处角色" value="' +
        esc(ui.quoteDraftChar || stats.info.charName) +
        '" />' +
        '<input id="tth-cm-q-tag" type="text" class="tth-input" style="flex:1 1 120px;" placeholder="标签（可选）" value="' +
        esc(ui.quoteDraftTag) +
        '" />' +
        '<select class="tth-select" data-tth-change="cm:quote-tpl">' +
        tplOpts +
        '</select>' +
        '<button type="button" class="tth-btn tth-btn-primary" data-tth-action="cm:quote-save">' +
        ICONS.plus +
        '<span>保存并预览</span></button>' +
        '</div></div>' +
        (activeQ
          ? '<div class="tth-sub-card"><div class="tth-between"><strong>金句图片预览</strong>' +
            '<button type="button" class="tth-btn tth-btn-primary" data-tth-action="cm:quote-export">' +
            ICONS.download +
            '<span>导出金句 PNG</span></button></div>' +
            '<div class="tth-canvas-wrap"><canvas id="tth-cm-quote-canvas"></canvas></div></div>'
          : '') +
        '<div class="tth-row"><div class="tth-search-wrap">' +
        ICONS.search +
        '<input id="tth-cm-q-search" type="text" class="tth-input tth-search-input" data-tth-input="cm:quote-search" placeholder="搜索金句库..." value="' +
        esc(ui.quoteSearch) +
        '" /></div></div>' +
        '<div class="tth-sub-list">' +
        listHtml +
        '</div>'
      );
    }

    function renderRankTab() {
      const dims = [
        ['floors', '总条数'],
        ['chatDays', '聊天天数'],
        ['totalBytes', '总大小'],
        ['totalWords', '总字数'],
        ['totalTokens', '总 Token'],
      ];
      const list = Object.values(globalData.charIndex || {});
      list.sort((a, b) => (b[ui.rankDim] || 0) - (a[ui.rankDim] || 0));

      const rows = list.length
        ? list
            .map((c, idx) => {
              const rank = idx + 1;
              const cls = rank === 1 ? 'tth-rank-1' : rank === 2 ? 'tth-rank-2' : rank === 3 ? 'tth-rank-3' : '';
              const p = getPersonaDisplay(c.charId, c.charName, c.charAvatarUrl, '');
              const valStr =
                ui.rankDim === 'floors'
                  ? c.floors + ' 楼'
                  : ui.rankDim === 'chatDays'
                    ? c.chatDays + ' 天'
                    : ui.rankDim === 'totalBytes'
                      ? formatMB(c.totalBytes)
                      : ui.rankDim === 'totalWords'
                        ? (c.totalWords || 0).toLocaleString() + ' 字'
                        : (c.tokenEstimated ? '约 ' : '') + (c.totalTokens || 0).toLocaleString();
              return (
                '<button type="button" class="tth-rank-row" data-tth-action="cm:rank-jump" data-id="' +
                esc(c.charId) +
                '">' +
                '<span class="tth-rank-pos ' +
                cls +
                '">' +
                rank +
                '</span>' +
                '<span class="tth-avatar" style="width:36px;height:36px;font-size:14px;">' +
                (p.charAvatar ? '<img src="' + esc(p.charAvatar) + '" alt="" />' : esc(p.charName.slice(0, 1))) +
                '</span>' +
                '<div style="flex:1 1 auto;min-width:0;">' +
                '<div style="font-weight:600;">' +
                esc(p.charName) +
                '</div>' +
                '<div class="tth-note">相识 ' +
                (c.knowDays || 1) +
                ' 天 · 徽章 ' +
                (c.litBadgeCount || 0) +
                ' 枚</div></div>' +
                '<strong style="font-variant-numeric:tabular-nums;">' +
                esc(valStr) +
                '</strong></button>'
              );
            })
            .join('')
        : '<div class="tth-note">暂无排行记录，请先在聊天界面刷新统计（不含群聊）。</div>';

      return (
        '<div class="tth-between"><div class="tth-row">' +
        dims
          .map(
            ([k, label]) =>
              '<button type="button" class="tth-tag-btn' +
              (ui.rankDim === k ? ' tth-active' : '') +
              '" data-tth-action="cm:rank-dim" data-dim="' +
              k +
              '">' +
              label +
              '</button>'
          )
          .join('') +
        '</div><button type="button" class="tth-btn" data-tth-action="cm:refresh">' +
        ICONS.refresh +
        '<span>刷新排行</span></button></div>' +
        '<div class="tth-sub-list">' +
        rows +
        '</div>'
      );
    }

    function renderBadgesTab(stats) {
      const litIds = new Set(stats.litBadges.map((b) => b.id));
      const cards = (globalData.milestones || [])
        .map((ms) => {
          const lit = litIds.has(ms.id);
          const unit = ms.type === 'days' ? '天' : ms.type === 'floors' ? '楼' : '字';
          return (
            '<div class="tth-badge-card ' +
            (lit ? 'tth-badge-lit' : 'tth-badge-locked') +
            '">' +
            '<div class="tth-badge-svg">' +
            ICONS.medal +
            '</div>' +
            '<strong style="font-size:13px;">' +
            esc(ms.label) +
            '</strong>' +
            '<span class="tth-note">' +
            ms.threshold.toLocaleString() +
            ' ' +
            unit +
            ' · ' +
            (lit ? '已点亮' : '未达成') +
            '</span></div>'
          );
        })
        .join('');

      return (
        '<div class="tth-between"><span>当前已点亮 <strong>' +
        stats.litBadges.length +
        ' / ' +
        globalData.milestones.length +
        '</strong> 枚里程碑徽章</span><span class="tth-note">可在「设置」标签页自定义增删阈值</span></div>' +
        '<div class="tth-badge-grid">' +
        cards +
        '</div>'
      );
    }

    function renderSettingsTab(stats) {
      const ov = globalData.charOverrides[stats.info.charId] || {};
      const msRows = (globalData.milestones || [])
        .map(
          (ms) =>
            '<div class="tth-between" style="padding:4px 0;border-bottom:1px solid var(--tth-border);">' +
            '<span class="tth-note">' +
            esc(ms.label) +
            '（' +
            (ms.type === 'days' ? '相识天数' : ms.type === 'floors' ? '总楼层' : '总字数') +
            ' ≥ ' +
            ms.threshold +
            '）</span>' +
            '<button type="button" class="tth-btn tth-btn-danger" data-tth-action="cm:ms-del" data-id="' +
            esc(ms.id) +
            '">删除</button></div>'
        )
        .join('');

      return (
        '<div class="tth-sub-card"><strong>头像与昵称绑定（压缩 256×256 跨聊天复用）</strong>' +
        '<div class="tth-row">' +
        '<div class="tth-field" style="flex:1 1 180px;"><div class="tth-label-row"><span>全局 User 昵称</span></div>' +
        '<input id="tth-cm-user-nick" type="text" class="tth-input" value="' +
        esc(settings.userNickname || settings.userName) +
        '" placeholder="默认取酒馆用户名" /></div>' +
        '<div class="tth-field" style="flex:1 1 180px;"><div class="tth-label-row"><span>当前角色专属 User 昵称覆盖</span></div>' +
        '<input id="tth-cm-ov-user" type="text" class="tth-input" value="' +
        esc(ov.userName || '') +
        '" placeholder="留空则沿用全局" /></div>' +
        '<div class="tth-field" style="flex:1 1 180px;"><div class="tth-label-row"><span>当前角色爱称覆盖</span></div>' +
        '<input id="tth-cm-ov-char" type="text" class="tth-input" value="' +
        esc(ov.charNickname || '') +
        '" placeholder="默认：' +
        esc(stats.info.charName) +
        '" /></div></div>' +
        '<div class="tth-row">' +
        '<label class="tth-btn" style="cursor:pointer;">' +
        ICONS.upload +
        '<span>上传全局 User 头像</span><input type="file" accept="image/*" style="display:none;" data-tth-change="cm:up-user-avatar" /></label>' +
        '<label class="tth-btn" style="cursor:pointer;">' +
        ICONS.upload +
        '<span>覆盖当前角色 User 头像</span><input type="file" accept="image/*" style="display:none;" data-tth-change="cm:up-ov-user-avatar" /></label>' +
        '<label class="tth-btn" style="cursor:pointer;">' +
        ICONS.upload +
        '<span>覆盖当前角色头像</span><input type="file" accept="image/*" style="display:none;" data-tth-change="cm:up-char-avatar" /></label>' +
        '<button type="button" class="tth-btn tth-btn-primary" data-tth-action="cm:save-persona">保存昵称</button>' +
        '</div></div>' +
        '<div class="tth-sub-card"><strong>导出字体导入</strong>' +
        '<div class="tth-between"><span class="tth-note">当前字体：' +
        esc(settings.customFontName || '系统默认中文字体') +
        '</span>' +
        '<label class="tth-btn" style="cursor:pointer;">' +
        ICONS.upload +
        '<span>导入字体文件 (.ttf/.otf/.woff2)</span><input type="file" accept=".ttf,.otf,.woff,.woff2" style="display:none;" data-tth-change="cm:up-font" /></label>' +
        '</div></div>' +
        '<div class="tth-sub-card"><strong>里程碑阈值自定义</strong>' +
        '<div class="tth-row">' +
        '<input id="tth-cm-ms-label" type="text" class="tth-input" style="flex:1 1 130px;" placeholder="徽章名，如：两千楼" />' +
        '<select id="tth-cm-ms-type" class="tth-select"><option value="days">相识天数</option><option value="floors">总楼层</option><option value="words">总字数</option></select>' +
        '<input id="tth-cm-ms-val" type="number" min="1" class="tth-input" style="width:100px;" placeholder="阈值" />' +
        '<button type="button" class="tth-btn tth-btn-primary" data-tth-action="cm:ms-add">添加</button></div>' +
        '<div style="max-height:150px;overflow-y:auto;">' +
        msRows +
        '</div></div>' +
        '<div class="tth-sub-card"><strong>数据重置</strong>' +
        '<div class="tth-between"><span class="tth-note">备份导出与导入请使用顶栏「统一备份」。此处仅清空聊天纪念册本应用数据。</span>' +
        '<button type="button" class="tth-btn tth-btn-danger" data-tth-action="cm:clear-ask">清空纪念册数据</button></div></div>'
      );
    }

    shellApi.registerActions({
      'cm:tab': (el) => {
        ui.tab = el.getAttribute('data-tab') || 'overview';
        shellApi.refreshPanel();
      },
      'cm:refresh': () => {
        computeCurrentChatStats(true);
        shellApi.refreshPanel();
        shellApi.showToast('已刷新最新统计数据');
      },
      'cm:open-today': () => openTodayReceiptModal(),
      'cm:export-today': () => {
        const cv = document.getElementById('tth-cm-today-canvas');
        shellApi.exportImage(cv, 'today-receipt-' + formatDateKey(new Date()) + '.png');
      },
      'cm:hm-prev': () => {
        const [y, m] = ui.heatmapMonth.split('-').map(Number);
        ui.heatmapMonth = formatMonthKey(new Date(y, m - 2, 1));
        shellApi.refreshPanel();
      },
      'cm:hm-next': () => {
        const [y, m] = ui.heatmapMonth.split('-').map(Number);
        ui.heatmapMonth = formatMonthKey(new Date(y, m, 1));
        shellApi.refreshPanel();
      },
      'cm:hm-pick': (el) => {
        if (el.value) ui.heatmapMonth = el.value;
        shellApi.refreshPanel();
      },
      'cm:card-tpl': (el) => {
        ui.cardTpl = el.value;
        shellApi.refreshPanel();
      },
      'cm:card-bg': (el) => {
        settings.cardBgPreset = el.value;
        shellApi.saveAppSettings(APP_ID, settings);
        shellApi.refreshPanel();
      },
      'cm:card-upload-bg': (el) => {
        const f = el.files?.[0];
        if (!f) return;
        const r = new FileReader();
        r.onload = () => {
          settings.cardCustomBg = String(r.result || '');
          shellApi.saveAppSettings(APP_ID, settings);
          shellApi.refreshPanel();
        };
        r.readAsDataURL(f);
      },
      'cm:card-clear-bg': () => {
        settings.cardCustomBg = '';
        shellApi.saveAppSettings(APP_ID, settings);
        shellApi.refreshPanel();
      },
      'cm:card-opt-avatars': (el) => {
        settings.cardShowAvatars = Boolean(el.checked);
        shellApi.saveAppSettings(APP_ID, settings);
        shellApi.refreshPanel();
      },
      'cm:card-opt-hm': (el) => {
        settings.cardShowHeatmap = Boolean(el.checked);
        shellApi.saveAppSettings(APP_ID, settings);
        shellApi.refreshPanel();
      },
      'cm:card-opt-badges': (el) => {
        settings.cardShowBadges = Boolean(el.checked);
        shellApi.saveAppSettings(APP_ID, settings);
        shellApi.refreshPanel();
      },
      'cm:card-opt-wm': (el) => {
        settings.cardWatermark = Boolean(el.checked);
        shellApi.saveAppSettings(APP_ID, settings);
        shellApi.refreshPanel();
      },
      'cm:card-export': () => {
        const cv = document.getElementById('tth-cm-card-canvas');
        shellApi.exportImage(cv, 'chat-memoir-' + ui.cardTpl + '-' + formatDateKey(new Date()) + '.png');
      },
      'cm:quote-tpl': (el) => {
        ui.quoteTpl = el.value;
        shellApi.refreshPanel();
      },
      'cm:quote-search': (el) => {
        ui.quoteSearch = el.value;
        shellApi.refreshPanel();
      },
      'cm:quote-save': () => {
        const text = String(document.getElementById('tth-cm-q-text')?.value || '').trim();
        if (!text) return shellApi.showToast('请输入金句内容', true);
        const charName = String(document.getElementById('tth-cm-q-char')?.value || '').trim();
        const tag = String(document.getElementById('tth-cm-q-tag')?.value || '').trim();
        const q = {
          id: genId('qt'),
          text,
          charName: charName || shellApi.getCurrentChatInfo().charName,
          date: formatDateKey(new Date()),
          tag,
          createdAt: Date.now(),
        };
        globalData.quotes.unshift(q);
        ui.activeQuoteId = q.id;
        ui.quoteDraftText = '';
        ui.quoteDraftTag = '';
        save();
        shellApi.refreshPanel();
        shellApi.showToast('已收藏金句并更新预览');
      },
      'cm:quote-pick-chat': () => {
        const msgs = shellApi
          .getChatMessagesSafe()
          .filter((m) => m && !m.is_system && m.role !== 'system')
          .slice(-15)
          .reverse();
        if (!msgs.length) return shellApi.showToast('当前聊天暂无可选消息', true);
        shellApi.openModal({
          wide: true,
          title: '从当前聊天选择一句作为金句',
          bodyHtml:
            '<div class="tth-sub-list">' +
            msgs
              .map((m, idx) => {
                const txt = cleanDisplayText(m.mes || m.content || '');
                return (
                  '<button type="button" class="tth-sub-card" style="text-align:left;cursor:pointer;" data-tth-action="cm:quote-picked" data-idx="' +
                  idx +
                  '"><strong>' +
                  esc(m.name || (m.is_user ? '你' : '角色')) +
                  '</strong><span class="tth-note">' +
                  esc(txt.slice(0, 140)) +
                  '</span></button>'
                );
              })
              .join('') +
            '</div>',
          footerHtml:
            '<button type="button" class="tth-btn" data-tth-action="shell:close-modal">关闭</button>',
        });
      },
      'cm:quote-picked': (el) => {
        const msgs = shellApi
          .getChatMessagesSafe()
          .filter((m) => m && !m.is_system && m.role !== 'system')
          .slice(-15)
          .reverse();
        const m = msgs[Number(el.getAttribute('data-idx'))];
        if (m) {
          ui.quoteDraftText = cleanDisplayText(m.mes || m.content || '');
          ui.quoteDraftChar = m.name || shellApi.getCurrentChatInfo().charName;
        }
        shellApi.closeModal();
        shellApi.refreshPanel();
      },
      'cm:quote-preview': (el) => {
        ui.activeQuoteId = el.getAttribute('data-id');
        shellApi.refreshPanel();
      },
      'cm:quote-del': (el) => {
        const id = el.getAttribute('data-id');
        globalData.quotes = globalData.quotes.filter((q) => q.id !== id);
        if (ui.activeQuoteId === id) ui.activeQuoteId = null;
        save({ intentionalShrink: true });
        shellApi.refreshPanel();
        shellApi.showToast('已删除金句');
      },
      'cm:quote-export': () => {
        const cv = document.getElementById('tth-cm-quote-canvas');
        shellApi.exportImage(cv, 'quote-' + ui.quoteTpl + '-' + formatDateKey(new Date()) + '.png');
      },
      'cm:rank-dim': (el) => {
        ui.rankDim = el.getAttribute('data-dim') || 'floors';
        shellApi.refreshPanel();
      },
      'cm:rank-jump': (el) => {
        const cid = el.getAttribute('data-id');
        const target = globalData.charIndex[cid];
        if (!target) return;
        shellApi.openModal({
          title: '角色纪念档案：' + target.charName,
          bodyHtml:
            '<div class="tth-kpi-grid">' +
            '<div class="tth-kpi"><div class="tth-kpi-label">相识 / 聊天</div><div class="tth-kpi-val" style="font-size:15px;">' +
            (target.knowDays || 1) +
            ' 天 / ' +
            (target.chatDays || 1) +
            ' 天</div></div>' +
            '<div class="tth-kpi"><div class="tth-kpi-label">总楼层</div><div class="tth-kpi-val">' +
            (target.floors || 0) +
            '</div></div>' +
            '<div class="tth-kpi"><div class="tth-kpi-label">总字数</div><div class="tth-kpi-val">' +
            (target.totalWords || 0).toLocaleString() +
            '</div></div>' +
            '<div class="tth-kpi"><div class="tth-kpi-label">总 Token</div><div class="tth-kpi-val" style="font-size:16px;">' +
            (target.tokenEstimated ? '约 ' : '') +
            (target.totalTokens || 0).toLocaleString() +
            '</div></div></div>',
          footerHtml:
            '<button type="button" class="tth-btn" data-tth-action="shell:close-modal">关闭</button>' +
            '<button type="button" class="tth-btn tth-btn-primary" data-tth-action="cm:goto-cards">去导出纪念卡</button>',
        });
      },
      'cm:goto-cards': () => {
        shellApi.closeModal();
        ui.tab = 'cards';
        shellApi.refreshPanel();
      },
      'cm:save-persona': () => {
        const info = shellApi.getCurrentChatInfo();
        settings.userNickname = String(document.getElementById('tth-cm-user-nick')?.value || '').trim();
        if (!globalData.charOverrides[info.charId]) globalData.charOverrides[info.charId] = {};
        globalData.charOverrides[info.charId].userName = String(
          document.getElementById('tth-cm-ov-user')?.value || ''
        ).trim();
        globalData.charOverrides[info.charId].charNickname = String(
          document.getElementById('tth-cm-ov-char')?.value || ''
        ).trim();
        shellApi.saveAppSettings(APP_ID, settings);
        save();
        shellApi.refreshPanel();
        shellApi.showToast('已保存人物昵称绑定');
      },
      'cm:up-user-avatar': (el) => {
        const f = el.files?.[0];
        if (!f) return;
        shellApi.compressImageFileTo256(f, (b64) => {
          if (!b64) return shellApi.showToast('图片处理失败', true);
          settings.userAvatar = b64;
          shellApi.saveAppSettings(APP_ID, settings);
          shellApi.refreshPanel();
          shellApi.showToast('已更新全局 User 头像（256×256）');
        });
      },
      'cm:up-ov-user-avatar': (el) => {
        const f = el.files?.[0];
        if (!f) return;
        const info = shellApi.getCurrentChatInfo();
        shellApi.compressImageFileTo256(f, (b64) => {
          if (!b64) return shellApi.showToast('图片处理失败', true);
          if (!globalData.charOverrides[info.charId]) globalData.charOverrides[info.charId] = {};
          globalData.charOverrides[info.charId].userAvatar = b64;
          save();
          shellApi.refreshPanel();
          shellApi.showToast('已覆盖当前角色的 User 头像');
        });
      },
      'cm:up-char-avatar': (el) => {
        const f = el.files?.[0];
        if (!f) return;
        const info = shellApi.getCurrentChatInfo();
        shellApi.compressImageFileTo256(f, (b64) => {
          if (!b64) return shellApi.showToast('图片处理失败', true);
          if (!globalData.charOverrides[info.charId]) globalData.charOverrides[info.charId] = {};
          globalData.charOverrides[info.charId].charAvatar = b64;
          save();
          shellApi.refreshPanel();
          shellApi.showToast('已覆盖当前角色头像');
        });
      },
      'cm:up-font': (el) => {
        const f = el.files?.[0];
        if (!f) return;
        const reader = new FileReader();
        reader.onload = async () => {
          try {
            const fontName = 'TthUserFont_' + Date.now().toString(36);
            const ff = new FontFace(fontName, reader.result);
            await ff.load();
            document.fonts.add(ff);
            settings.customFontName = fontName;
            shellApi.saveAppSettings(APP_ID, settings);
            shellApi.refreshPanel();
            shellApi.showToast('已导入自定义导出字体：' + f.name);
          } catch (e) {
            shellApi.showToast('字体加载失败，请确认文件为 ttf/otf/woff2', true);
          }
        };
        reader.readAsArrayBuffer(f);
      },
      'cm:ms-add': () => {
        const label = String(document.getElementById('tth-cm-ms-label')?.value || '').trim();
        const type = document.getElementById('tth-cm-ms-type')?.value || 'floors';
        const threshold = Number(document.getElementById('tth-cm-ms-val')?.value || 0);
        if (!label || threshold <= 0) return shellApi.showToast('请填写徽章名和正整数阈值', true);
        globalData.milestones.push({ id: genId('ms'), type, threshold, label });
        save();
        computeCurrentChatStats(true);
        shellApi.refreshPanel();
        shellApi.showToast('已添加里程碑阈值');
      },
      'cm:ms-del': (el) => {
        const id = el.getAttribute('data-id');
        globalData.milestones = globalData.milestones.filter((m) => m.id !== id);
        save();
        computeCurrentChatStats(true);
        shellApi.refreshPanel();
      },
      'cm:clear-ask': () => {
        shellApi.openModal({
          title: '二次确认：清空聊天纪念册数据',
          bodyHtml: '<div class="tth-note">将清空排行榜索引、金句库与自定义头像覆盖（不影响小剧场库），确定继续吗？</div>',
          footerHtml:
            '<button type="button" class="tth-btn" data-tth-action="shell:close-modal">取消</button>' +
            '<button type="button" class="tth-btn tth-btn-danger-solid" data-tth-action="cm:clear-do">确认清空</button>',
        });
      },
      'cm:clear-do': () => {
        globalData = {
          charIndex: {},
          charOverrides: {},
          quotes: [],
          milestones: deepClone(DEFAULT_MILESTONES),
        };
        ui.lastFingerprint = '';
        ui.cachedStats = null;
        save({ intentionalShrink: true });
        shellApi.closeModal();
        shellApi.refreshPanel();
        shellApi.showToast('已清空聊天纪念册数据');
      },
    });

    registerApp({
      id: APP_ID,
      name: '聊天纪念册',
      description: '纯本地聊天统计、按月热力图、8 种 Canvas 纪念卡与 8 套金句导出、全局排行榜、徽章墙与今日小票。',
      icon: ICONS.memoir,
      implemented: true,
      enabled: true,
      init() {
        load();
      },
      reload() {
        ui.lastFingerprint = '';
        ui.cachedStats = null;
        load();
      },
      onOpen() {
        computeCurrentChatStats(true);
      },
      getSummary() {
        const chars = Object.keys(globalData.charIndex || {}).length;
        return chars + ' 个角色记录 · ' + globalData.quotes.length + ' 条金句';
      },
      renderPanel(container) {
        const stats = computeCurrentChatStats(false);
        const tabs = [
          ['overview', '总览', ICONS.chart],
          ['heatmap', '热力图', ICONS.calendar],
          ['cards', '卡片导出', ICONS.image],
          ['quotes', '金句', ICONS.quote],
          ['rank', '排行榜', ICONS.trophy],
          ['badges', '徽章墙', ICONS.medal],
          ['settings', '设置', ICONS.settings],
        ];

        const tabBar =
          '<div class="tth-tabs">' +
          tabs
            .map(
              ([id, label, icon]) =>
                '<button type="button" class="tth-tab' +
                (ui.tab === id ? ' tth-active' : '') +
                '" data-tth-action="cm:tab" data-tab="' +
                id +
                '">' +
                icon +
                '<span>' +
                label +
                '</span></button>'
            )
            .join('') +
          '</div>';

        let body = '';
        if (stats.isGroup && ui.tab !== 'rank' && ui.tab !== 'quotes') {
          body =
            '<div class="tth-sub-card">当前为群聊模式。按统计口径，群聊不计入纪念册统计与排行榜，请切换到单角色聊天后查看。</div>';
        } else if (ui.tab === 'overview') {
          const persona = getPersonaDisplay(
            stats.info.charId,
            stats.info.charName,
            stats.info.charAvatarUrl,
            stats.info.userName
          );
          const randQuote = globalData.quotes.length
            ? globalData.quotes[Math.floor(Math.random() * globalData.quotes.length)]
            : null;
          const tokenText =
            (stats.tokenEstimated ? '约 ' : '') + stats.totalTokens.toLocaleString();

          body =
            '<div class="tth-avatar-pair">' +
            '<span class="tth-avatar">' +
            (persona.charAvatar
              ? '<img src="' + esc(persona.charAvatar) + '" alt="" />'
              : esc(persona.charName.slice(0, 1))) +
            '</span>' +
            '<span class="tth-avatar">' +
            (persona.userAvatar
              ? '<img src="' + esc(persona.userAvatar) + '" alt="" />'
              : esc(persona.userName.slice(0, 1))) +
            '</span>' +
            '<div style="flex:1 1 auto;min-width:0;">' +
            '<div style="font-weight:700;font-size:15px;">' +
            esc(persona.charName) +
            ' × ' +
            esc(persona.userName) +
            '</div>' +
            '<div style="color:var(--tth-accent);font-weight:600;margin-top:2px;">相识 ' +
            stats.knowDays +
            ' 天，其中聊天 ' +
            stats.chatDays +
            ' 天</div></div>' +
            '<div class="tth-row">' +
            '<button type="button" class="tth-btn" data-tth-action="cm:open-today">' +
            ICONS.receipt +
            '<span>今日小票</span></button>' +
            '<button type="button" class="tth-btn" data-tth-action="cm:refresh">' +
            ICONS.refresh +
            '<span>刷新</span></button></div></div>' +
            '<div class="tth-kpi-grid">' +
            '<div class="tth-kpi"><div class="tth-kpi-label">总楼层（非 system）</div><div class="tth-kpi-val">' +
            stats.floors +
            '</div></div>' +
            '<div class="tth-kpi"><div class="tth-kpi-label">总字数（中文按字/英文按词）</div><div class="tth-kpi-val">' +
            stats.totalWords.toLocaleString() +
            '</div></div>' +
            '<div class="tth-kpi"><div class="tth-kpi-label">总大小</div><div class="tth-kpi-val">' +
            formatMB(stats.totalBytes) +
            '</div></div>' +
            '<div class="tth-kpi"><div class="tth-kpi-label">总 Token</div><div class="tth-kpi-val">' +
            tokenText +
            '</div></div>' +
            '<div class="tth-kpi"><div class="tth-kpi-label">最长单条消息</div><div class="tth-kpi-val">' +
            stats.longestWords +
            ' 字</div></div>' +
            '<div class="tth-kpi"><div class="tth-kpi-label">平均每楼字数</div><div class="tth-kpi-val">' +
            stats.avgWords +
            ' 字</div></div></div>' +
            '<div class="tth-sub-card"><strong>活跃时段分布</strong><div class="tth-slot-bars">' +
            '<div class="tth-slot-item"><div class="tth-note">早 (06-11)</div><strong>' +
            stats.slots.morning +
            '</strong></div>' +
            '<div class="tth-slot-item"><div class="tth-note">午 (12-17)</div><strong>' +
            stats.slots.afternoon +
            '</strong></div>' +
            '<div class="tth-slot-item"><div class="tth-note">晚 (18-23)</div><strong>' +
            stats.slots.evening +
            '</strong></div>' +
            '<div class="tth-slot-item"><div class="tth-note">深夜 (00-05)</div><strong>' +
            stats.slots.late +
            '</strong></div></div></div>' +
            (randQuote
              ? '<div class="tth-sub-card"><div class="tth-between"><strong>随机金句</strong><span class="tth-note">' +
                esc(randQuote.charName) +
                '</span></div><div style="font-size:13.5px;">“' +
                esc(randQuote.text) +
                '”</div></div>'
              : '');
        } else if (ui.tab === 'heatmap') {
          body = renderHeatmapTab(stats);
        } else if (ui.tab === 'cards') {
          body = renderCardsTab();
        } else if (ui.tab === 'quotes') {
          body = renderQuotesTab(stats);
        } else if (ui.tab === 'rank') {
          body = renderRankTab();
        } else if (ui.tab === 'badges') {
          body = renderBadgesTab(stats);
        } else if (ui.tab === 'settings') {
          body = renderSettingsTab(stats);
        }

        container.innerHTML = tabBar + '<div class="tth-scroll">' + body + '</div>';

        // 触发 Canvas 绘制
        if (ui.tab === 'cards' && !stats.isGroup) {
          const cv = document.getElementById('tth-cm-card-canvas');
          if (cv) renderCardCanvas(cv, stats);
        } else if (ui.tab === 'quotes') {
          const cv = document.getElementById('tth-cm-quote-canvas');
          const activeQ =
            globalData.quotes.find((q) => q.id === ui.activeQuoteId) || globalData.quotes[0];
          if (cv && activeQ) renderQuoteCanvas(cv, activeQ);
        }
      },
      exportBackup() {
        return {
          global: deepClone(globalData),
          byChat: deepClone(hubStore.apps[APP_ID]?.byChat || {}),
          settings: deepClone(settings),
        };
      },
      prepareImport(section) {
        const g = section?.global || {};
        return {
          quotes: Array.isArray(g.quotes) ? g.quotes : [],
          charIndex: g.charIndex && typeof g.charIndex === 'object' ? g.charIndex : {},
          charOverrides: g.charOverrides && typeof g.charOverrides === 'object' ? g.charOverrides : {},
          milestones: Array.isArray(g.milestones) ? g.milestones : null,
          settings: section?.settings || null,
          summary:
            '包含 ' +
            Object.keys(g.charIndex || {}).length +
            ' 个角色排行记录与 ' +
            (Array.isArray(g.quotes) ? g.quotes.length : 0) +
            ' 条金句（合并不覆盖）',
        };
      },
      applyImport(prep) {
        if (!prep) return '';
        let addedQuotes = 0;
        const qSet = new Set(globalData.quotes.map((q) => q.text.trim()));
        prep.quotes.forEach((q) => {
          const txt = String(q?.text || '').trim();
          if (txt && !qSet.has(txt)) {
            globalData.quotes.push({
              id: genId('qt'),
              text: txt,
              charName: q.charName || '',
              date: q.date || formatDateKey(new Date()),
              tag: q.tag || '',
              createdAt: Number(q.createdAt) || Date.now(),
            });
            qSet.add(txt);
            addedQuotes += 1;
          }
        });
        Object.keys(prep.charIndex).forEach((cid) => {
          const inc = prep.charIndex[cid];
          const cur = globalData.charIndex[cid];
          if (!cur || (inc.floors || 0) > (cur.floors || 0)) {
            globalData.charIndex[cid] = deepClone(inc);
          }
        });
        Object.assign(globalData.charOverrides, prep.charOverrides);
        if (prep.milestones && prep.milestones.length > 0) {
          globalData.milestones = deepClone(prep.milestones);
        }
        if (prep.settings) {
          settings = Object.assign({}, deepClone(DEFAULT_SET), prep.settings);
          shellApi.saveAppSettings(APP_ID, settings);
        }
        save();
        return '新增金句 ' + addedQuotes + ' 条，已合并角色索引';
      },
    });
  })();

  /* ============================================================================
   * 未来扩展接入模板（示例注释，未实现应用不注册、不在抽屉占位）
   * ============================================================================
   * registerApp({
   *   id: 'chatExport',           // 如：聊天导出 / dailySign 每日一签
   *   name: '聊天导出',
   *   description: '导出当前聊天为 Markdown / TXT / HTML。',
   *   icon: ICONS.download,
   *   implemented: true,
   *   enabled: true,
   *   init(shell) {},
   *   renderPanel(container, shell) {},
   *   exportBackup(shell) { return { global: {}, byChat: {}, settings: {} }; },
   *   prepareImport(section, shell) { return { summary: '' }; },
   *   applyImport(prep, shell) { return '完成'; },
   * });
   */

  /* ============================================================================
   * 壳启动入口（APP_READY + 250ms 轮询兜底 + 幂等 + 单应用异常隔离）
   * ============================================================================ */

  function mountRoot() {
    if (document.getElementById(ROOT_ID)) return;
    rootEl = document.createElement('div');
    rootEl.id = ROOT_ID;
    rootEl.innerHTML =
      '<button type="button" class="tth-fab" title="打开酒馆小应用集合（可拖拽）" aria-label="打开酒馆小应用集合">' +
      ICONS.grid +
      '</button>' +
      '<div class="tth-backdrop" hidden><div class="tth-panel" role="dialog" aria-label="酒馆小应用集合"></div></div>' +
      '<div class="tth-modal-backdrop" hidden></div>' +
      '<div class="tth-toast-wrap" aria-live="polite"></div>';
    document.body.appendChild(rootEl);

    fabEl = rootEl.querySelector('.tth-fab');
    backdropEl = rootEl.querySelector('.tth-backdrop');
    panelEl = rootEl.querySelector('.tth-panel');
    modalBackdropEl = rootEl.querySelector('.tth-modal-backdrop');
    toastWrapEl = rootEl.querySelector('.tth-toast-wrap');

    bindFabDrag();
    applyShellSettingsToDOM();
  }

  let initialized = false;

  function initHub() {
    loadHubStore();
    mountRoot();
    bindGlobalDelegation();

    // 按注册表逐个初始化，每个应用独立 try/catch 互不影响
    appRegistry.forEach((app) => {
      if (!app.implemented || app.enabled === false) return;
      try {
        if (typeof app.init === 'function') app.init(shellApi);
      } catch (e) {
        console.warn('[tth-hub] app init failed:', app.id, e);
      }
    });

    setTimeout(() => {
      syncTopBarButton();
      syncExtSettingsEntry();
      syncThemeMode();
    }, 600);

    if (pendingRecovery) {
      shellApi.openModal({
        title: '数据保护提示：检测到条目骤减',
        bodyHtml:
          '<div class="tth-row" style="color:var(--tth-warn);">' +
          ICONS.alert +
          '<strong>检测到集合数据异常减少</strong></div>' +
          '<div class="tth-note">上一次有效快照中有 ' +
          pendingRecovery.snapCount +
          ' 条记录，当前仅有 ' +
          pendingRecovery.curCount +
          ' 条，是否立即从快照恢复？</div>',
        footerHtml:
          '<button type="button" class="tth-btn" data-tth-action="shell:recovery-dismiss">忽略并保留当前</button>' +
          '<button type="button" class="tth-btn tth-btn-primary" data-tth-action="shell:recovery-restore">从快照恢复</button>',
      });
    }

    // 暴露轻量调试与沙盒桥接接口
    window.__TTH_HUB__ = {
      version: HUB_VERSION,
      openDrawer: shellApi.openDrawer,
      openApp: shellApi.openApp,
      closePanel: shellApi.closePanel,
      syncTopBarButton,
      syncExtSettingsEntry,
      syncThemeMode,
      getStore: () => deepClone(hubStore),
      reloadFromStorage: () => {
        pendingRecovery = null;
        loadHubStore();
        appRegistry.forEach((app) => {
          try {
            if (typeof app.reload === 'function') app.reload(shellApi);
          } catch (ignore) {
            // ignore
          }
        });
        applyShellSettingsToDOM();
        if (shellUi.open) renderMainPanel();
        if (pendingRecovery) {
          shellApi.openModal({
            title: '数据保护提示：检测到条目骤减',
            bodyHtml:
              '<div class="tth-note">快照中有 ' +
              pendingRecovery.snapCount +
              ' 条记录，当前仅有 ' +
              pendingRecovery.curCount +
              ' 条，是否从快照恢复？</div>',
            footerHtml:
              '<button type="button" class="tth-btn" data-tth-action="shell:recovery-dismiss">忽略</button>' +
              '<button type="button" class="tth-btn tth-btn-primary" data-tth-action="shell:recovery-restore">从快照恢复</button>',
          });
        }
      },
    };
  }

  function fireInit() {
    if (initialized) return;
    initialized = true;
    try {
      initHub();
    } catch (e) {
      console.warn('[tth-hub] fatal init error:', e);
    }
  }

  try {
    const ctx = tthCtx();
    if (ctx.eventSource && ctx.event_types && ctx.event_types.APP_READY) {
      ctx.eventSource.on(ctx.event_types.APP_READY, fireInit);
    }
  } catch (e) {
    console.warn('[tth-hub] APP_READY subscribe failed:', e);
  }

  const startAt = Date.now();
  const poll = setInterval(() => {
    try {
      const ready = Boolean(document.body && (window.extension_settings || window.SillyTavern));
      if (ready || Date.now() - startAt > 3500) {
        clearInterval(poll);
        if (document.body) fireInit();
        else document.addEventListener('DOMContentLoaded', fireInit, { once: true });
      }
    } catch (e) {
      clearInterval(poll);
    }
  }, 250);
})();
