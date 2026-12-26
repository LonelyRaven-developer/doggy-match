(() => {
  "use strict";
  const TOTAL_LEVELS = 100;
  const GOALS = ["score", "collect", "clean", "bones"];
  const EXTRA_KINDS = ["kennel", "ice"];
  const SHAPE_CYCLE = ["full", "corners", "ring", "bone", "diamond", "cross"];
  const DAILY_SHAPES = ["corners", "ring", "bone", "diamond", "cross"];

  const SHAPES = {
    full: [],
    corners: [
      [0, 0], [7, 0], [0, 7], [7, 7]
    ],
    ring: [
      [3, 3], [4, 3], [3, 4], [4, 4]
    ],
    bone: [
      [3, 0], [4, 0], [3, 7], [4, 7],
      [0, 3], [0, 4], [7, 3], [7, 4]
    ],
    diamond: [
      [0, 0], [1, 0], [0, 1],
      [6, 0], [7, 0], [7, 1],
      [0, 6], [0, 7], [1, 7],
      [7, 6], [6, 7], [7, 7]
    ],
    cross: [
      [0, 0], [1, 0], [0, 1], [1, 1],
      [6, 0], [7, 0], [6, 1], [7, 1],
      [0, 6], [1, 6], [0, 7], [1, 7],
      [6, 6], [7, 6], [6, 7], [7, 7]
    ]
  };

  function makeRng(seed) {
    let a = seed >>> 0;
    return () => {
      a = (a + 0x6D2B79F5) >>> 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function hashString(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function getTodayKey() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function shuffleWithRng(arr, rng) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function pickShapeForLevel(number) {
    if (number <= 4) return "full";
    if (number <= 12) return number % 2 === 0 ? "corners" : "full";
    if (number <= 24) {
      const pool = ["full", "corners", "ring", "bone"];
      return pool[(number - 13) % pool.length];
    }
    return SHAPE_CYCLE[(number - 25) % SHAPE_CYCLE.length];
  }

  function pickBoneColumns(rows, cols, holeSet) {
    const counts = [];
    for (let x = 0; x < cols; x++) {
      let open = 0;
      for (let y = 0; y < rows; y++) {
        if (!holeSet.has(`${x},${y}`)) open++;
      }
      counts.push({ x, open });
    }
    const preferredOrder = [1, 4, 6, 2, 5, 3, 0, 7];
    counts.sort((a, b) => {
      if (b.open !== a.open) return b.open - a.open;
      return preferredOrder.indexOf(a.x) - preferredOrder.indexOf(b.x);
    });
    return counts.filter(c => c.open >= 4).slice(0, 3).map(c => c.x);
  }

  function buildCandidates(rows, cols, holeSet, rng) {
    const inner = [];
    const outer = [];
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        if (holeSet.has(`${x},${y}`)) continue;
        if (x >= 1 && x <= cols - 2 && y >= 1 && y <= rows - 2) inner.push({ x, y });
        else outer.push({ x, y });
      }
    }
    return [...shuffleWithRng(inner, rng), ...shuffleWithRng(outer, rng)];
  }

  function buildLevelConfig(opts) {
    const rows = 8, cols = 8;
    const shape = SHAPES[opts.shape] ? opts.shape : "full";
    const holes = SHAPES[shape].map(([x, y]) => ({ x, y }));
    const holeSet = new Set(holes.map(p => `${p.x},${p.y}`));
    const playableCells = rows * cols - holes.length;
    const rng = makeRng(opts.seed);
    const goal = opts.goal;
    const candidates = buildCandidates(rows, cols, holeSet, rng);
    const boneCols = pickBoneColumns(rows, cols, holeSet);
    const boneColSet = new Set(boneCols);

    const cells = [];
    const used = new Set(holeSet);
    const pushUnique = (x, y, kind, hp = 1) => {
      const key = `${x},${y}`;
      if (used.has(key)) return false;
      used.add(key);
      cells.push({ x, y, kind, hp });
      return true;
    };

    let idx = 0;
    let dirtPlaced = 0;
    const maxBlockersForShape = Math.max(4, Math.floor(playableCells * 0.28));

    if (goal === "clean") {
      const targetDirt = Math.min(opts.cleanCount, Math.floor(playableCells * 0.42));
      while (dirtPlaced < targetDirt && idx < candidates.length) {
        const p = candidates[idx++];
        if (pushUnique(p.x, p.y, "dirt", 1)) dirtPlaced++;
      }
      const maxExtra = Math.min(opts.extraBlockers, Math.max(0, Math.floor(playableCells * 0.14)));
      let extraAdded = 0;
      while (extraAdded < maxExtra && idx < candidates.length) {
        const p = candidates[idx++];
        const kind = (opts.index + extraAdded) % 2 === 0 ? "ice" : "kennel";
        if (pushUnique(p.x, p.y, kind, opts.kennelHp)) extraAdded++;
      }
    } else {
      const targetBlockers = Math.min(opts.blockersCount, maxBlockersForShape);
      let added = 0;
      while (added < targetBlockers && idx < candidates.length) {
        const p = candidates[idx++];
        let kind = EXTRA_KINDS[(added + opts.index) % EXTRA_KINDS.length];
        if (goal === "bones" && kind === "kennel" && boneColSet.has(p.x)) kind = "ice";
        if (pushUnique(p.x, p.y, kind, opts.kennelHp)) added++;
      }
    }

    return {
      number: opts.number,
      rows,
      cols,
      shape,
      holes,
      boneCols,
      moves: opts.moves,
      goal,
      target: opts.target,
      collectType: opts.collectType,
      collectCount: opts.collectCount,
      cleanCount: goal === "clean" ? dirtPlaced : opts.cleanCount,
      boneCount: opts.boneCount,
      blockers: cells,
      isDaily: !!opts.isDaily,
      dateKey: opts.dateKey || ""
    };
  }

  const Levels = Array.from({ length: TOTAL_LEVELS }, (_, i) => {
    const number = i + 1;
    const goal = GOALS[Math.floor(i / 4) % GOALS.length];
    const shape = pickShapeForLevel(number);
    const cleanCount = Math.min(22, 5 + Math.floor(number / 5));
    const boneCount = Math.min(7, 2 + Math.floor(number / 18));
    const collectCount = Math.min(34, 8 + Math.floor(number * 0.27));
    const target = Math.round((850 + number * 95 + Math.floor(number / 10) * 120) / 50) * 50;

    // Плавное снижение базовых ходов от 30 до 18 с небольшим напряжением на каждом 5-м уровне
    const wave = number > 5 && number % 5 === 0 ? -1 : 0;
    const baseMoves = Math.max(18, 30 - Math.floor(i / 8) + wave);
    const moves = goal === "clean"
      ? Math.max(baseMoves, cleanCount + 11)
      : goal === "bones"
        ? Math.max(baseMoves, 19 + boneCount * 2)
        : goal === "collect"
          ? Math.max(baseMoves, Math.ceil(collectCount * 0.68) + 6)
          : baseMoves;

    const kennelHp = number > 70 ? 3 : number > 25 ? 2 : 1;

    return buildLevelConfig({
      number,
      index: i,
      seed: (number * 2654435761) ^ 0x9e3779b9,
      shape,
      goal,
      moves,
      target,
      collectType: (number - 1) % 6,
      collectCount,
      cleanCount,
      boneCount,
      blockersCount: Math.min(14, Math.floor(i / 7)),
      extraBlockers: Math.min(8, Math.floor(i / 12)),
      kennelHp,
      isDaily: false
    });
  });

  function getDailyLevel(dateKey = getTodayKey()) {
    const key = String(dateKey || getTodayKey());
    const seed = hashString(`doggy_daily_${key}`);
    const rng = makeRng(seed);
    const goal = GOALS[Math.floor(rng() * GOALS.length)];
    const shape = DAILY_SHAPES[Math.floor(rng() * DAILY_SHAPES.length)];
    const collectType = Math.floor(rng() * 6);
    const cleanCount = 9 + Math.floor(rng() * 6);
    const boneCount = 3 + Math.floor(rng() * 3);
    const collectCount = 15 + Math.floor(rng() * 7);
    const target = 3400 + Math.floor(rng() * 9) * 200;
    const moves = goal === "clean"
      ? Math.max(24, cleanCount + 12)
      : goal === "bones"
        ? 24 + boneCount * 2
        : 24;

    return buildLevelConfig({
      number: 0,
      index: seed % 100,
      seed: seed ^ 0x517cc1b7,
      shape,
      goal,
      moves,
      target,
      collectType,
      collectCount,
      cleanCount,
      boneCount,
      blockersCount: 6 + Math.floor(rng() * 5),
      extraBlockers: 3,
      kennelHp: rng() > 0.55 ? 2 : 1,
      isDaily: true,
      dateKey: key
    });
  }

  window.Levels = Levels;
  window.getDailyLevel = getDailyLevel;
  window.getTodayKey = getTodayKey;
})();