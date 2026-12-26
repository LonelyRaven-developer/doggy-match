(() => {
  "use strict";
  const STORAGE_KEY = "doggyMatchData";
  const VK_BRIDGE_CDN = "https://unpkg.com/@vkontakte/vk-bridge/dist/browser.min.js";
  const INTERSTITIAL_COOLDOWN_MS = 45000;

  const params = new URLSearchParams(location.search);
  const isLocal = ["localhost", "127.0.0.1", ""].includes(location.hostname) || location.protocol === "file:";
  const vkPlatform = (params.get("vk_platform") || "").toLowerCase();
  const hasVkParams = params.has("vk_app_id") || params.has("vk_user_id") || !!vkPlatform;
  const forceVkMobile = params.get("vk_mobile") === "1";
  const isVkMobilePlatform = /^mobile_(android|iphone|ipad)/.test(vkPlatform) || forceVkMobile;

  function isInIframe() {
    try {
      return window.self !== window.top;
    } catch (err) {
      return true;
    }
  }

  const shouldUseRealSdk = !isLocal && (isInIframe() || hasVkParams || !!window.vkBridge);

  const VALID_THEMES = new Set(["meadow", "beach", "autumn", "winter"]);
  const VALID_ACCESSORIES = new Set(["none", "bandana", "glasses", "beanie"]);
  const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

  function validDate(v) {
    const s = String(v || "");
    return DATE_RE.test(s) ? s : "";
  }
  function latestDate(a, b) {
    const da = validDate(a), db = validDate(b);
    if (!da) return db;
    if (!db) return da;
    return da >= db ? da : db;
  }
  function pickBool(remoteVal, localVal, fallback = true) {
    if (typeof remoteVal === "boolean") return remoteVal;
    if (typeof localVal === "boolean") return localVal;
    return fallback;
  }
  function nonNegInt(v, fallback = 0) {
    const n = Number(v);
    return Number.isFinite(n) && n >= 0 ? Math.floor(n) : fallback;
  }

  function detectLang() {
    const forced = (params.get("lang") || "").toLowerCase();
    if (forced.startsWith("ru")) return "ru";
    if (forced.startsWith("en")) return "en";

    if (vkPlatform || params.has("vk_language")) {
      const vkLang = (params.get("vk_language") || "").toLowerCase();
      if (vkLang) return vkLang.startsWith("en") ? "en" : "ru";
    }

    const navLang = (navigator.language || "ru").toLowerCase();
    return navLang.startsWith("en") ? "en" : "ru";
  }

  function applyVkSafeArea(isMobile, cfg = null) {
    if (!document.body) return;
    document.body.classList.toggle("vk-mobile", !!isMobile);
    if (!isMobile) {
      document.body.style.removeProperty("--vk-top-offset");
      document.body.style.removeProperty("--vk-bottom-offset");
      document.body.style.removeProperty("--vk-inset-left");
      document.body.style.removeProperty("--vk-inset-right");
      return;
    }
    const insets = cfg?.insets;
    if (insets && typeof insets === "object") {
      const top = nonNegInt(insets.top, 0);
      // Если VK уже передал суммарный отступ (статус-бар + капсула >= 76px), не удваиваем его
      const topOffset = top >= 76 ? top : top + 44;
      document.body.style.setProperty("--vk-top-offset", `${topOffset}px`);
      document.body.style.setProperty("--vk-bottom-offset", `${nonNegInt(insets.bottom, 0)}px`);
      document.body.style.setProperty("--vk-inset-left", `${nonNegInt(insets.left, 0)}px`);
      document.body.style.setProperty("--vk-inset-right", `${nonNegInt(insets.right, 0)}px`);
    }
    requestAnimationFrame(() => {
      try { window.dispatchEvent(new Event("resize")); } catch (err) {}
    });
  }

  const defaults = {
    level: 1,
    best: 0,
    blitzBest: 0,
    starsByLevel: {},
    boosters: { paw: 3, whistle: 3, bomb: 2 },
    sound: true,
    music: true,
    starChestsClaimed: 0,
    dailyStreak: 0,
    lastDailyRewardDate: "",
    lastDailyChallengeDate: "",
    dailyChallengesWon: 0,
    theme: "meadow",
    accessory: "none"
  };

  function loadVkBridge() {
    if (window.vkBridge) return Promise.resolve(window.vkBridge);
    return new Promise(resolve => {
      const script = document.createElement("script");
      script.src = VK_BRIDGE_CDN;
      script.async = true;
      script.onload = () => resolve(window.vkBridge || null);
      script.onerror = () => resolve(null);
      document.head.appendChild(script);
      setTimeout(() => resolve(window.vkBridge || null), 8000);
    });
  }

  function withTimeout(promise, ms, fallbackValue) {
    return new Promise(resolve => {
      let settled = false;
      const done = val => {
        if (settled) return;
        settled = true;
        resolve(val);
      };
      const timer = setTimeout(() => done(fallbackValue), ms);
      Promise.resolve(promise)
        .then(val => { clearTimeout(timer); done(val); })
        .catch(() => { clearTimeout(timer); done(fallbackValue); });
    });
  }

  const Platform = {
    bridge: null,
    lang: "ru",
    isMock: !shouldUseRealSdk,
    userName: "",
    _isMobileClient: isVkMobilePlatform,
    _lastInterstitialAt: 0,
    _inAd: false,
    _subscribed: false,
    data: { ...defaults, starsByLevel: {}, boosters: { ...defaults.boosters } },

    async init() {
      this.lang = detectLang();
      this.userName = this.lang === "ru" ? "Вы" : "You";
      applyVkSafeArea(this._isMobileClient);

      if (shouldUseRealSdk) {
        const bridge = await loadVkBridge();
        if (bridge && typeof bridge.send === "function") {
          this.bridge = bridge;
          this._isMobileClient = isVkMobilePlatform || !!bridge.isWebView?.();
          applyVkSafeArea(this._isMobileClient);
          this.subscribeLifecycle();
          try {
            await withTimeout(this.bridge.send("VKWebAppInit"), 5000, null);
            this.isMock = false;
          } catch (err) {
            console.warn("VK Bridge init failed, falling back to local mode", err);
            this.isMock = true;
          }
        } else {
          this.isMock = true;
        }
      } else {
        this.isMock = true;
      }

      if (!this.isMock && this.bridge) {
        withTimeout(this.bridge.send("VKWebAppGetConfig"), 3000, null).then(cfg => {
          if (cfg) applyVkSafeArea(this._isMobileClient, cfg);
        });
        withTimeout(this.bridge.send("VKWebAppGetUserInfo"), 3000, null).then(info => {
          if (info && (info.first_name || info.last_name)) {
            this.userName = [info.first_name, info.last_name].filter(Boolean).join(" ").trim();
          }
        });
        this.bridge.send("VKWebAppCheckNativeAds", { ad_format: "reward" }).catch(() => {});
        this.bridge.send("VKWebAppCheckNativeAds", { ad_format: "interstitial" }).catch(() => {});
      }

      await this.load();
      return this;
    },

    subscribeLifecycle() {
      if (this._subscribed || !this.bridge || typeof this.bridge.subscribe !== "function") return;
      this._subscribed = true;
      this.bridge.subscribe(event => {
        const type = event?.detail?.type;
        if (type === "VKWebAppUpdateConfig" && event?.detail?.data) {
          applyVkSafeArea(this._isMobileClient, event.detail.data);
        } else if (type === "VKWebAppViewHide") {
          window.AudioFX?.silence();
          try { window.dispatchEvent(new Event("blur")); } catch (err) {}
        } else if (type === "VKWebAppViewRestore") {
          if (!this._inAd && !document.hidden) {
            window.AudioFX?.resume();
          }
        }
      });
    },

    async load() {
      let remote = {};
      if (!this.isMock && this.bridge) {
        try {
          const res = await withTimeout(
            this.bridge.send("VKWebAppStorageGet", { keys: [STORAGE_KEY] }),
            4000,
            null
          );
          const item = Array.isArray(res?.keys)
            ? res.keys.find(k => k.key === STORAGE_KEY)
            : null;
          if (item && item.value) {
            remote = JSON.parse(item.value);
          }
        } catch (err) {
          console.warn("VK storage load failed", err);
        }
      }

      let local = {};
      try {
        local = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      } catch (err) {}

      const mergedStars = {};
      const starKeys = new Set([
        ...Object.keys(local.starsByLevel || {}),
        ...Object.keys(remote.starsByLevel || {})
      ]);
      for (const k of starKeys) {
        const val = Math.max(
          nonNegInt(local.starsByLevel?.[k], 0),
          nonNegInt(remote.starsByLevel?.[k], 0)
        );
        if (val > 0) mergedStars[k] = Math.min(3, val);
      }

      const locRewardDate = validDate(local.lastDailyRewardDate);
      const remRewardDate = validDate(remote.lastDailyRewardDate);
      const lastDailyRewardDate = latestDate(locRewardDate, remRewardDate);
      let dailyStreak = 0;
      if (lastDailyRewardDate) {
        if (remRewardDate === lastDailyRewardDate && locRewardDate !== lastDailyRewardDate) {
          dailyStreak = nonNegInt(remote.dailyStreak, 0);
        } else if (locRewardDate === lastDailyRewardDate && remRewardDate !== lastDailyRewardDate) {
          dailyStreak = nonNegInt(local.dailyStreak, 0);
        } else {
          dailyStreak = Math.max(nonNegInt(local.dailyStreak, 0), nonNegInt(remote.dailyStreak, 0));
        }
      }

      const rawBoosters = {
        ...defaults.boosters,
        ...(local.boosters || {}),
        ...(remote.boosters || {})
      };
      const boosters = {
        paw: nonNegInt(rawBoosters.paw, defaults.boosters.paw),
        whistle: nonNegInt(rawBoosters.whistle, defaults.boosters.whistle),
        bomb: nonNegInt(rawBoosters.bomb, defaults.boosters.bomb)
      };

      const theme = VALID_THEMES.has(remote.theme)
        ? remote.theme
        : VALID_THEMES.has(local.theme)
          ? local.theme
          : defaults.theme;

      const accessory = VALID_ACCESSORIES.has(remote.accessory)
        ? remote.accessory
        : VALID_ACCESSORIES.has(local.accessory)
          ? local.accessory
          : defaults.accessory;

      this.data = {
        ...defaults,
        level: Math.max(1, nonNegInt(local.level, 1), nonNegInt(remote.level, 1)),
        best: Math.max(0, nonNegInt(local.best, 0), nonNegInt(remote.best, 0)),
        blitzBest: Math.max(0, nonNegInt(local.blitzBest, 0), nonNegInt(remote.blitzBest, 0)),
        starsByLevel: mergedStars,
        boosters,
        sound: pickBool(remote.sound, local.sound, true),
        music: pickBool(remote.music, local.music, true),
        starChestsClaimed: Math.max(
          nonNegInt(local.starChestsClaimed, 0),
          nonNegInt(remote.starChestsClaimed, 0)
        ),
        dailyStreak: Math.min(7, dailyStreak),
        lastDailyRewardDate,
        lastDailyChallengeDate: latestDate(local.lastDailyChallengeDate, remote.lastDailyChallengeDate),
        dailyChallengesWon: Math.max(
          nonNegInt(local.dailyChallengesWon, 0),
          nonNegInt(remote.dailyChallengesWon, 0)
        ),
        theme,
        accessory
      };
    },

    async save() {
      const compactStars = {};
      for (const [k, v] of Object.entries(this.data.starsByLevel || {})) {
        const n = nonNegInt(v, 0);
        if (n > 0) compactStars[k] = Math.min(3, n);
      }
      const snapshot = { ...this.data, starsByLevel: compactStars };
      const serialized = JSON.stringify(snapshot);

      try {
        localStorage.setItem(STORAGE_KEY, serialized);
      } catch (err) {}

      if (!this.isMock && this.bridge && serialized.length <= 4096) {
        try {
          await withTimeout(
            this.bridge.send("VKWebAppStorageSet", { key: STORAGE_KEY, value: serialized }),
            4000,
            null
          );
        } catch (err) {
          console.warn("VK storage save failed", err);
        }
      }
    },

    start() {},
    stop() {},
    ready() {},

    async fullscreen() {
      window.AudioFX?.silence();
      if (this.isMock || !this.bridge) {
        await new Promise(r => setTimeout(r, 250));
        return;
      }
      const now = Date.now();
      if (now - this._lastInterstitialAt < INTERSTITIAL_COOLDOWN_MS) return;

      this._inAd = true;
      try {
        const res = await withTimeout(
          this.bridge.send("VKWebAppShowNativeAds", { ad_format: "interstitial" }),
          45000,
          { result: false }
        );
        if (res?.result) this._lastInterstitialAt = Date.now();
      } catch (err) {
        console.warn("VK interstitial ad skipped", err);
      } finally {
        this._inAd = false;
      }
    },

    async rewarded(grant) {
      window.AudioFX?.silence();
      if (this.isMock || !this.bridge) {
        await new Promise(r => setTimeout(r, 250));
        try { grant(); } catch (err) { console.error(err); }
        return true;
      }

      this._inAd = true;
      let rewarded = false;
      try {
        const res = await withTimeout(
          this.bridge.send("VKWebAppShowNativeAds", { ad_format: "reward" }),
          60000,
          { result: false }
        );
        if (res && res.result === true) {
          rewarded = true;
          try { grant(); } catch (err) { console.error(err); }
        }
      } catch (err) {
        console.warn("VK rewarded ad failed", err);
      } finally {
        this._inAd = false;
      }
      return rewarded;
    },

    async submitScore(board, score) {
      return true;
    },

    async leaders(board) {
      const isBlitz = board === "timeAttackTop" || board === "time_attack_top";
      const completedLevels = Object.values(this.data.starsByLevel || {}).filter(s => Number(s) > 0).length;
      const score = isBlitz
        ? nonNegInt(this.data.blitzBest, 0)
        : Math.max(completedLevels, Math.max(0, nonNegInt(this.data.level, 1) - 1));

      if (!this.isMock && this.bridge && !isBlitz) {
        withTimeout(
          this.bridge.send("VKWebAppShowLeaderBoardBox", { user_result: score }),
          4000,
          null
        ).catch(() => {});
      }

      return {
        entries: score > 0
          ? [{ player: { publicName: this.userName || (this.lang === "ru" ? "Вы" : "You") }, score }]
          : []
      };
    }
  };

  window.Platform = Platform;
})();