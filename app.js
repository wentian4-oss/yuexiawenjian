/* ============================================================
   修仙挂机 · UI 概念稿 v0.8
   - 缩放适配：--fit，把 430 × 932 的画布装进当前窗口
   - 可点演示：伤害飘字 / 一键升级 / 自动 / 转世弹层 / 场景切换
   - 主动神通「剑开天门」：1转解锁、初悟阶 8 秒攻击 ×2、冷却 45 秒（正式）；全自动施放
     本页概念演示把冷却压缩为 12 秒，仅用于看效果，不是正式数值
   - 展示用数值与真实战斗结算无关；正式数值见《数值设计》
   - v0.8：主界面演示逻辑不变；宽屏与两个弹层新增「道果阁」链接（fruit.html 独立页面，不共享本页状态）
   ============================================================ */

(() => {
  "use strict";

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const root = document.documentElement;
  const still = root.classList.contains("still");
  const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  const app = $("#app");
  const intro = $(".intro");
  const damageLayer = $("#damageLayer");
  const toast = $("#toast");
  const autoBtn = $("#autoBtn");
  const autoLabel = $("#autoLabel");
  const dockStatus = $("#dockStatus");
  const dockStatusText = $("#dockStatusText");
  const helpOverlay = $("#helpOverlay");
  const rebirthOverlay = $("#rebirthOverlay");
  const bossTimer = $("#bossTimer");
  const timerNum = $("#timerNum");
  const bossHpFill = $("#bossHpFill");
  const bossHpBar = $("#bossHpBar");
  const floorDots = $("#floorDots");
  const bossArtEl = $(".boss-art");
  const mobArtEl = $(".mob-art");
  const bossNameEl = $("#bossName");
  const enemyNameEl = $("#enemyName");
  const introBossNameEl = $("#introBossName");
  const introEl = $(".intro");
  const skillStrip = $("#skillStrip");
  const skillStateText = $("#skillStateText");
  const skillBarFill = $("#skillBarFill");
  const skillFlash = $("#skillFlash");

  const numberFormat = new Intl.NumberFormat("en-US");
  const fmt = (value) => numberFormat.format(Math.round(value));
  const rand = (min, max) => min + Math.random() * (max - min);
  // 只属于这一页 UI 演示：每秒一笔挂机入账，让「自动升级」能持续看到反馈。
  // 它不是正式数值设计；正式收益以《数值设计》的模拟为准。
  const DEMO_INCOME_PER_SEC = 1500;

  /* ---------------- 主动神通：剑开天门（全自动施放） ----------------
     规则见《道果与后续系统方案》3.1~3.3：
     - 1转解锁，初悟阶持续 8 秒、攻击 ×2，冷却 45 秒；
     - 冷却好就自动施放；没有蓝条、没有手动技能按钮、没有公共冷却；
     - 冷却跨阵亡 / 换层不重置，转世保留神通（只有新的一世开始才回到就绪）。
     这里只是 UI 概念演示：为了不必盯着屏幕等 45 秒，把演示冷却压缩为 12 秒
     （首次进入后读条 12 秒，之后每次施放完也按 12 秒回气）。正式数值仍是 45 秒。 */
  const SKILL = Object.freeze({
    name: "剑开天门",
    unlockTurn: 1,
    tier: "初悟阶",
    durationSec: 8,
    cooldownSec: 45, // 正式冷却（《道果与后续系统方案》3.2）
    demoCooldownSec: 12, // 仅本 UI 概念演示的压缩冷却，不是正式数值
    atkMult: 2,
  });
  const SKILL_DEMO_INITIAL_REMAINING = 6.8; // ?still=1 定格在施放中时的示例剩余秒数

  /* ---------------- 功法数值（取自《数值设计》第一世成长表） ---------------- */
  const TRACKS = [
    { name: "引气诀", stat: "攻击", effect: "攻击 +5% / 级", eff: 1.05, c0: 10, cg: 1.15, lvId: "qiLv", key: "atk" },
    { name: "御风诀", stat: "速度", effect: "速度 +2% / 级", eff: 1.02, c0: 30, cg: 1.20, lvId: "windLv", key: "speed" },
    { name: "玄龟诀", stat: "生命", effect: "生命 +5% / 级", eff: 1.05, c0: 12, cg: 1.15, lvId: "guardLv", key: "hp" },
  ];

  /* ---------------- 十五种妖兽：普通怪与 BOSS 共用一个出怪池 ----------------
     取自《数值设计》v0.5 §2.4。抽到谁只换立绘和名字；普通位置用本色小兵形态，
     每 10 层的第 10 个位置（BOSS）用同一只的暗红加冕形态。 */
  const BOSS_EVERY = 10;
  const isBossFloor = (floor) => floor > 0 && floor % BOSS_EVERY === 0;
  const SPECIES = [
    { id: "slime", name: "碧露史莱姆" },
    { id: "wolf", name: "青鬃妖狼" },
    { id: "goblin", name: "哥布林" },
    { id: "rat", name: "紫金鼠王" },
    { id: "ox", name: "裂地青牛" },
    { id: "tiger", name: "啸月白虎" },
    { id: "rabbit", name: "霜月玉兔" },
    { id: "dragon", name: "噬月玄蛟" },
    { id: "snake", name: "碧磷玄蛇" },
    { id: "horse", name: "踏焰赤骥" },
    { id: "goat", name: "云角灵羊" },
    { id: "monkey", name: "裂空金猴" },
    { id: "rooster", name: "司晨金鸡" },
    { id: "dog", name: "天罡灵獒" },
    { id: "pig", name: "撼岳山猪" },
  ];
  const SPECIES_BY_ID = new Map(SPECIES.map((item) => [item.id, item]));

  const GEAR = [
    { name: "头盔", stat: "生命", ratio: 1.5625, multId: "helmetMult", tierId: "helmetTier" },
    { name: "武器", stat: "攻击", ratio: 1.44, multId: "weaponMult", tierId: "weaponTier" },
    { name: "鞋子", stat: "速度", ratio: 1.1025, multId: "bootsMult", tierId: "bootsTier" },
  ];

  const SCENES = {
    boss: { floor: 30, stage: 9, realm: "金丹境" },
    normal: { floor: 29, stage: 3, realm: "金丹境" },
  };

  const DAMAGE_AREAS = {
    // 正视图的双眼位于舞台中上部，随机飘字落在两侧鬃鳍 / 颊边，避开眼鼻。
    boss: [
      { x: [48, 102], y: [440, 590] },
      { x: [330, 382], y: [430, 590] },
    ],
    normal: [
      { x: [48, 110], y: [520, 600] },
      { x: [322, 378], y: [440, 600] },
    ],
  };

  const queryScene = new URLSearchParams(location.search).get("scene");
  const initialScene = queryScene === "normal" ? "normal" : "boss";

  const state = {
    scene: initialScene,
    floor: SCENES[initialScene].floor,
    stage: SCENES[initialScene].stage,
    realm: SCENES[initialScene].realm,
    spirit: 28641,
    xp: 64,
    fruits: 9,
    levels: [48, 30, 47],
    gearTier: 2,
    species: { boss: null, normal: null },
    stats: { atk: 1294, speed: 11.56, hp: 15115 },
    auto: true,
    bossHp: 86,
    timer: 24.8,
    skill: {
      phase: "cooldown", // "cooldown" 冷却中 | "active" 施放中
      remaining: SKILL.demoCooldownSec,
      total: SKILL.demoCooldownSec, // 当前阶段总时长（秒）
      casts: 0,
      startedAt: 0, // 本次施放开始时间（performance.now 毫秒）
      endsAt: 0, // 当前阶段结束时间（performance.now 毫秒）
      lastActiveMs: 0, // 最近一次施放实际持续时长（毫秒）
    },
  };

  let toastTimer = 0;
  let activeOverlay = null;
  let lastFocus = null;
  let speciesBag = [];
  let lastSpeciesDrawn = null;

  /* ---------------- 共用洗牌袋：15 只全放进同一个袋子，抽完再洗 ---------------- */
  function refillSpeciesBag() {
    const next = SPECIES.slice();
    for (let i = next.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [next[i], next[j]] = [next[j], next[i]];
    }
    // 新袋第一只若与上一只相同，就和袋中另一张交换，避免连续重复。
    if (lastSpeciesDrawn && next.length > 1 && next[0].id === lastSpeciesDrawn.id) {
      const j = 1 + Math.floor(Math.random() * (next.length - 1));
      [next[0], next[j]] = [next[j], next[0]];
    }
    speciesBag = next;
  }

  function drawSpecies() {
    if (!speciesBag.length) refillSpeciesBag();
    const picked = speciesBag.shift();
    lastSpeciesDrawn = picked;
    return picked;
  }

  function applySpecies() {
    const bossSpecies = state.species.boss;
    const normalSpecies = state.species.normal;
    if (bossSpecies) {
      bossArtEl.src = `assets/bosses/${bossSpecies.id}.svg`;
      bossArtEl.alt = `${bossSpecies.name} · 暗红加冕妖王形态`;
      bossNameEl.textContent = bossSpecies.name;
      if (introBossNameEl) introBossNameEl.textContent = bossSpecies.name;
    }
    if (normalSpecies) {
      mobArtEl.src = `assets/bestiary/${normalSpecies.id}.svg`;
      mobArtEl.alt = `${normalSpecies.name} · 本色小兵形态`;
      enemyNameEl.textContent = normalSpecies.name;
    }
  }

  /* ---------------- 自适应缩放 ---------------- */
  function fitScreen() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    let fit;
    const introVisible = intro && getComputedStyle(intro).display !== "none";

    if (introVisible) {
      const gap = Math.max(40, Math.min(112, w * 0.07));
      const sidePad = w >= 1400 ? 96 : 48;
      const availW = w - intro.getBoundingClientRect().width - gap - sidePad;
      fit = Math.min(0.94, (h - 64) / 932, availW / 430);
    } else {
      const pad = w <= 520 ? 0 : 40;
      fit = Math.min((w - pad) / 430, (h - pad) / 932, 1);
    }
    fit = Math.max(0.3, Math.min(1, fit));
    root.style.setProperty("--fit", fit.toFixed(4));
  }

  /* ---------------- 基础渲染 ---------------- */
  function renderDots() {
    const fragment = document.createDocumentFragment();
    for (let i = 0; i < 10; i += 1) {
      const dot = document.createElement("i");
      // 十格 = 本层的 10 只怪进度；只有每 10 层的第 10 只（妖王）才标朱砂菱形。
      if (i === 9 && isBossFloor(state.floor)) dot.classList.add("is-boss");
      if (i < state.stage) dot.classList.add("is-done");
      else if (i === state.stage) dot.classList.add("is-now");
      fragment.appendChild(dot);
    }
    floorDots.replaceChildren(fragment);
  }

  function costOf(index) {
    const track = TRACKS[index];
    return Math.round(track.c0 * Math.pow(track.cg, state.levels[index]));
  }

  function renderGear() {
    const tier = state.gearTier;
    GEAR.forEach((item) => {
      const multiplier = Math.pow(item.ratio, tier).toFixed(2);
      const multEl = document.getElementById(item.multId);
      const tierEl = document.getElementById(item.tierId);
      if (multEl) multEl.textContent = `${item.stat} ×${multiplier}`;
      if (tierEl) tierEl.textContent = `${tier}阶`;
    });

    const gearEls = $$(".gear");
    [...gearEls].forEach((el, index) => {
      const item = GEAR[index];
      if (!item) return;
      el.title = `${item.name} · ${item.stat} ×${Math.pow(item.ratio, tier).toFixed(2)}（${tier}阶）`;
    });
  }

  function renderState() {
    $("#floorNum").textContent = String(state.floor);
    $("#realmName").textContent = state.realm;
    $("#spiritNum").textContent = fmt(state.spirit);
    $("#xpFill").style.width = `${state.xp}%`;
    $("#xpPct").textContent = `${state.xp}%`;
    $("#rebirthBadge").textContent = String(state.fruits);
    $("#rewardNum").textContent = String(state.fruits);
    $("#rebirthBtn").setAttribute("aria-label", `转世重修，当前可获 ${state.fruits} 枚先天道果`);

    TRACKS.forEach((track, index) => {
      const lvEl = document.getElementById(track.lvId);
      if (lvEl) lvEl.textContent = String(state.levels[index]);
    });
    $$(".tech").forEach((el, index) => {
      const track = TRACKS[index];
      if (!track) return;
      el.title = `${track.name}：${track.effect} · 当前 Lv.${state.levels[index]} · 下一级 ${fmt(costOf(index))} 灵石`;
    });

    renderGear();
    renderDots();
    updateBossHp();
    updateTimer();
    refreshAutoStatus();
    renderSkill();
  }

  function updateBossHp() {
    bossHpFill.style.width = `${state.bossHp}%`;
    bossHpBar.setAttribute("aria-valuenow", String(Math.round(state.bossHp)));
  }

  function updateTimer() {
    timerNum.textContent = state.timer.toFixed(1);
    bossTimer.classList.toggle("is-low", state.timer <= 5);
  }

  /* ---------------- 主动神通「剑开天门」：全自动施放（界面上没有任何手动技能按钮） ---------------- */
  function skillMultiplier() {
    return state.skill.phase === "active" ? SKILL.atkMult : 1;
  }

  function renderSkill() {
    const s = state.skill;
    const active = s.phase === "active";
    const remaining = Math.max(0, s.remaining);
    const total = Math.max(0.001, s.total);
    // 冷却中：进度条从 0 走到满（回气）；施放中：从满走到 0（剩余持续时间）。
    const pct = active ? (remaining / total) * 100 : (1 - remaining / total) * 100;
    skillBarFill.style.width = `${Math.max(0, Math.min(100, pct)).toFixed(1)}%`;
    skillStateText.textContent = active ? `攻击 ×2 · ${remaining.toFixed(1)}s` : `冷却 ${remaining.toFixed(1)}s`;
    skillStrip.classList.toggle("is-active", active);
    skillStrip.dataset.phase = s.phase;
    app.classList.toggle("is-skill-active", active);
    skillStrip.setAttribute(
      "aria-label",
      active
        ? `剑开天门施放中：初悟阶，攻击 ×2，剩余 ${remaining.toFixed(1)} 秒（自动施放）`
        : `剑开天门冷却中：初悟阶，1转解锁，剩余 ${remaining.toFixed(1)} 秒，冷却好自动施放`
    );
  }

  function startSkillCooldown(now, seconds = SKILL.demoCooldownSec) {
    const s = state.skill;
    s.phase = "cooldown";
    s.total = seconds;
    s.remaining = seconds;
    s.startedAt = 0;
    s.endsAt = now + seconds * 1000;
    renderSkill();
  }

  function castSkill(now) {
    const s = state.skill;
    s.phase = "active";
    s.casts += 1;
    s.total = SKILL.durationSec;
    s.remaining = SKILL.durationSec;
    s.startedAt = now;
    s.endsAt = now + SKILL.durationSec * 1000;
    renderSkill();
    flashSkill();
  }

  function finishSkill(now) {
    const s = state.skill;
    s.lastActiveMs = Math.round(s.endsAt - s.startedAt);
    // 冷却只由神通自己的计时推进；换层、超时重开都不会重置它。下一次施放完全自动。
    startSkillCooldown(now, SKILL.demoCooldownSec);
  }

  function tickSkill(now = performance.now()) {
    if (still) return;
    const s = state.skill;
    if (s.phase === "cooldown") {
      if (now >= s.endsAt) castSkill(now);
      else {
        s.remaining = (s.endsAt - now) / 1000;
        renderSkill();
      }
      return;
    }
    if (now >= s.endsAt) finishSkill(now);
    else {
      s.remaining = (s.endsAt - now) / 1000;
      renderSkill();
    }
  }

  let skillFlashTimer = 0;
  function flashSkill() {
    if (!skillFlash) return;
    // 只是施放瞬间的装饰题字；8 秒持续状态由状态条与 #app.is-skill-active 表达。
    skillFlash.classList.remove("is-show");
    void skillFlash.offsetWidth;
    skillFlash.classList.add("is-show");
    window.clearTimeout(skillFlashTimer);
    skillFlashTimer = window.setTimeout(() => skillFlash.classList.remove("is-show"), 1950);
  }

  function setScene(name, announce = false) {
    if (!SCENES[name]) return;
    state.scene = name;
    state.floor = SCENES[name].floor;
    state.stage = SCENES[name].stage;
    state.realm = SCENES[name].realm;
    // 静态预览固定示例；可玩演示每次切换场景都从同一个池里重新抽一只。
    state.species[name] = still
      ? SPECIES_BY_ID.get(name === "boss" ? "dragon" : "wolf")
      : drawSpecies();
    applySpecies();
    app.dataset.scene = name;

    $$(".scene-btn").forEach((button) => {
      const selected = button.dataset.setScene === name;
      button.classList.toggle("is-active", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
    renderState();
    // 切换场景时丢掉旧场景的演示飘字；静态预览则补上新场景的固定飘字。
    damageLayer.replaceChildren();
    if (still) seedStaticDamage();
    // 注意：这里刻意不碰 state.skill —— 换层不会重置神通冷却 / 持续时间（规则 3.1 第 5 条）。
    if (announce) {
      showToast(name === "boss" ? "首领战 · 第 30 层（演示）" : "普通层 · 第 29 层（演示）");
    }
  }

  /* ---------------- 轻提示 ---------------- */
  function showToast(message, duration = 1900) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("is-show"), duration);
  }

  /* ---------------- 一键升级（演示） ---------------- */
  function bestTrack() {
    let best = -1;
    let bestScore = -1;
    for (let i = 0; i < TRACKS.length; i += 1) {
      const cost = costOf(i);
      if (cost > state.spirit) continue;
      const relativeGain = TRACKS[i].eff - 1;
      const score = relativeGain / cost;
      if (score > bestScore) {
        bestScore = score;
        best = i;
      }
    }
    return best;
  }

  function refreshAutoStatus() {
    const waiting = state.auto && !activeOverlay && bestTrack() < 0;
    let text = "自动升级中";
    if (!state.auto) text = "自动升级已暂停";
    else if (activeOverlay) text = "自动升级中 · 弹窗暂停";
    else if (waiting) text = "灵石不足 · 入账中";
    dockStatusText.textContent = text;
    dockStatus.classList.toggle("is-off", !state.auto);
    dockStatus.classList.toggle("is-wait", waiting);
  }

  function doUpgrade(isAuto = false) {
    const index = bestTrack();
    if (index < 0) {
      if (!isAuto) showToast("灵石不足 · 再挂一会儿（演示）");
      return false;
    }

    const track = TRACKS[index];
    const cost = costOf(index);
    const oldLevel = state.levels[index];
    state.spirit -= cost;
    state.levels[index] += 1;
    state.stats[track.key] *= track.eff;
    renderState();

    const gainText = track.effect.split(" / ")[0];
    showToast(`${isAuto ? "自动升级" : "升级"} · ${track.name} Lv.${oldLevel} → ${state.levels[index]}　${gainText}`);
    return true;
  }

  /* ---------------- 自动开关 ---------------- */
  function setAuto(enabled, announce = true) {
    state.auto = Boolean(enabled);
    autoBtn.classList.toggle("is-on", state.auto);
    autoBtn.classList.toggle("is-off", !state.auto);
    autoBtn.setAttribute("aria-pressed", String(state.auto));
    autoLabel.textContent = state.auto ? "自动·开" : "自动·关";
    refreshAutoStatus();
    if (announce) showToast(state.auto ? "自动升级：开（演示）" : "自动升级：关（演示）");
  }

  /* ---------------- 伤害飘字 ---------------- */
  function spawnDamage(x, y, value, variant, rotation = "-4deg", persist = false) {
    const el = document.createElement("span");
    el.className = `float-dmg ${variant || "float-dmg--lg"}`;
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    el.style.setProperty("--rot", rotation);
    el.textContent = `- ${fmt(value)}`;
    damageLayer.appendChild(el);
    if (!persist) {
      window.setTimeout(() => el.remove(), 1280);
    }
    return el;
  }

  function spawnRandomDamage() {
    if (activeOverlay || motionQuery.matches) return;
    const boxes = DAMAGE_AREAS[state.scene] || DAMAGE_AREAS.boss;
    const area = boxes[Math.floor(Math.random() * boxes.length)];
    const jian = state.skill.phase === "active";
    const value = state.stats.atk * (jian ? SKILL.atkMult : 1) * rand(2.45, 4.8);
    const roll = Math.random();
    const variant = roll < 0.22 ? "float-dmg--md" : roll < 0.6 ? "float-dmg--lg" : "float-dmg--xl";
    spawnDamage(
      rand(area.x[0], area.x[1]),
      rand(area.y[0], area.y[1]),
      value,
      variant + (jian ? " float-dmg--jian" : ""),
      `${rand(-8, 8).toFixed(1)}deg`
    );
  }

  function seedStaticDamage() {
    // 为 ?still=1 的截图/预览提供可重复的固定飘字；静态预览定格在剑开天门施放中，带更亮的剑光飘字。
    const jian = state.skill.phase === "active" ? " float-dmg--jian" : "";
    if (state.scene === "normal") {
      // 正视妖狼：大数字在右耳侧畔，中数字在左颊外，小数字在右侧尾鬃，避开双眼。
      spawnDamage(318, 458, 4982, "float-dmg--xl" + jian, "-7deg", true);
      spawnDamage(89, 555, 1534, "float-dmg--lg" + jian, "5deg", true);
      spawnDamage(341, 594, 667, "float-dmg--md" + jian, "-3deg", true);
      return;
    }
    // 正视 BOSS：大数字压在右角外焰，中数字落左侧颊须，小数字落右侧颈环。
    spawnDamage(330, 350, 4982, "float-dmg--xl" + jian, "-7deg", true);
    spawnDamage(86, 465, 1534, "float-dmg--lg" + jian, "5deg", true);
    spawnDamage(341, 545, 667, "float-dmg--md" + jian, "-3deg", true);
  }

  function hitAt(x, y) {
    const jian = state.skill.phase === "active";
    const value = state.stats.atk * (jian ? SKILL.atkMult : 1) * rand(2.6, 4.9);
    const roll = Math.random();
    const variant = roll < 0.2 ? "float-dmg--md" : roll < 0.48 ? "float-dmg--lg" : "float-dmg--xl";
    spawnDamage(x, y, value, variant + (jian ? " float-dmg--jian" : ""), `${rand(-9, 9).toFixed(1)}deg`);

    if (state.scene === "boss" && state.bossHp > 3) {
      state.bossHp = Math.max(3, state.bossHp - 0.28);
      updateBossHp();
    }
  }

  /* ---------------- 弹层 ---------------- */
  function setBackgroundInert(inert) {
    // 弹层在 #app 内部，不能把整个 #app inert 掉；只锁住除弹层外的直系区域与桌面说明栏。
    if (intro) intro.inert = inert;
    Array.from(app.children).forEach((child) => {
      if (!child.classList.contains("overlay")) child.inert = inert;
    });
  }

  function overlayFocusables(overlay) {
    return $$("button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])", overlay)
      .filter((el) => !el.disabled && el.getClientRects().length > 0);
  }

  function focusOverlayStart(overlay) {
    const target = overlay.querySelector(".modal-close, .sheet-btn--gold, .sheet-btn");
    if (target) target.focus({ preventScroll: true });
    return target;
  }

  function openOverlay(overlay, trigger = document.activeElement) {
    if (!overlay) return;
    if (activeOverlay && activeOverlay !== overlay) closeOverlay(activeOverlay, false);
    // 由哪个按钮打开就记下哪个按钮：即使是用脚本触发 click，也能在关闭后把焦点还回去。
    lastFocus = trigger && typeof trigger.focus === "function" ? trigger : document.activeElement;
    activeOverlay = overlay;
    overlay.classList.add("is-open");
    overlay.setAttribute("aria-hidden", "false");
    setBackgroundInert(true);
    refreshAutoStatus();
    // 打开的 visibility 是即时的（见 styles.css），所以现在就能聚焦；再留一帧和一个短兜底。
    focusOverlayStart(overlay);
    window.requestAnimationFrame(() => {
      if (activeOverlay === overlay && !overlay.contains(document.activeElement)) focusOverlayStart(overlay);
    });
    window.setTimeout(() => {
      if (activeOverlay === overlay && !overlay.contains(document.activeElement)) focusOverlayStart(overlay);
    }, 60);
  }

  function closeOverlay(overlay = activeOverlay, restoreFocus = true) {
    if (!overlay) return;
    overlay.classList.remove("is-open");
    overlay.setAttribute("aria-hidden", "true");
    if (activeOverlay === overlay) activeOverlay = null;
    if (!activeOverlay) setBackgroundInert(false);
    refreshAutoStatus();
    if (restoreFocus && lastFocus && typeof lastFocus.focus === "function") {
      lastFocus.focus({ preventScroll: true });
    }
  }

  function handleOverlayKeydown(event) {
    if (!activeOverlay) return;
    if (event.key === "Escape") {
      closeOverlay(activeOverlay);
      return;
    }
    if (event.key !== "Tab") return;
    const focusables = overlayFocusables(activeOverlay);
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (!activeOverlay.contains(document.activeElement)) {
      event.preventDefault();
      (event.shiftKey ? last : first).focus();
      return;
    }
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  /* ---------------- 事件绑定 ---------------- */
  function bindEvents() {
    window.addEventListener("resize", fitScreen);
    if (window.visualViewport) window.visualViewport.addEventListener("resize", fitScreen);

    $("#upgradeBtn").addEventListener("click", () => doUpgrade(false));
    autoBtn.addEventListener("click", () => setAuto(!state.auto));

    $("#rebirthBtn").addEventListener("click", () => openOverlay(rebirthOverlay, $("#rebirthBtn")));
    $("#helpBtn").addEventListener("click", () => openOverlay(helpOverlay, $("#helpBtn")));

    $("#rebirthConfirm").addEventListener("click", () => {
      closeOverlay(rebirthOverlay);
      showToast(`转世演示 · 可获 ${state.fruits} 枚先天道果 · 神通保留（本页不重置）`, 2600);
    });

    [helpOverlay, rebirthOverlay].forEach((overlay) => {
      overlay.addEventListener("click", (event) => {
        if (event.target === overlay || event.target.closest("[data-close]")) closeOverlay(overlay);
      });
    });
    document.addEventListener("keydown", handleOverlayKeydown);
    document.addEventListener("focusin", (event) => {
      if (activeOverlay && !activeOverlay.contains(event.target)) focusOverlayStart(activeOverlay);
    });

    $$(".scene-btn").forEach((button) => {
      button.addEventListener("click", () => setScene(button.dataset.setScene, true));
    });

    let soundOn = true;
    $("#soundBtn").addEventListener("click", () => {
      soundOn = !soundOn;
      const button = $("#soundBtn");
      button.classList.toggle("is-off", !soundOn);
      button.setAttribute("aria-pressed", String(soundOn));
      showToast("音效占位 · 只切换图标，尚未接入声音");
    });

    app.addEventListener("pointerdown", (event) => {
      if (event.pointerType === "mouse" && event.button !== 0) return;
      if (activeOverlay) return;
      if (event.target.closest("button, a, .topbar, .dock, .overlay, .toast")) return;
      const rect = app.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 430;
      const y = ((event.clientY - rect.top) / rect.height) * 932;
      if (y < 64 || y > 648) return;
      hitAt(x, y);
    });
  }

  /* ---------------- 时钟（截图 still 模式不跑） ---------------- */
  function tickTimer() {
    if (state.scene !== "boss") return;
    state.timer -= 0.1;
    if (state.timer <= 0) {
      state.timer = 30;
      state.bossHp = 86;
      updateBossHp();
      // 超时重打是本页的阵亡 / 重开占位：只重置首领计时与血条，刻意不碰 state.skill 的冷却。
      showToast("首领超时 · 本层从头重打（演示占位）", 2200);
    }
    updateTimer();
  }

  function tickIncome() {
    state.spirit += DEMO_INCOME_PER_SEC;
    renderState();
  }

  /* ---------------- 启动 ---------------- */
  function init() {
    fitScreen();
    bindEvents();
    if (still) {
      // 静态预览定格在「剑开天门 · 施放中」：攻击 ×2、示例剩余 6.8 秒，方便截图一眼看见施放状态。
      // 它不跑任何计时器，只是一个定格的展示画面。
      Object.assign(state.skill, {
        phase: "active",
        total: SKILL.durationSec,
        remaining: SKILL_DEMO_INITIAL_REMAINING,
        casts: 1,
        startedAt: 0,
        endsAt: 0,
      });
    }
    setScene(initialScene, false);
    setAuto(true, false);

    if (still) {
      renderSkill();
      return;
    }
    // 首次进入后先读一段压缩演示冷却（12 秒），冷却好就自动施放「剑开天门」。
    startSkillCooldown(performance.now(), SKILL.demoCooldownSec);

    if (!motionQuery.matches) {
      window.setTimeout(spawnRandomDamage, 520);
      window.setInterval(spawnRandomDamage, 860);
    }
    window.setInterval(tickTimer, 100);
    window.setInterval(tickSkill, 100);
    window.setInterval(tickIncome, 1000);
    window.setInterval(() => {
      if (state.auto && !activeOverlay && !doUpgrade(true)) refreshAutoStatus();
    }, 2700);
  }

  // 暴露少量调试入口，方便验收时在控制台查看。
  window.__uiDebug = {
    state,
    setScene,
    setAuto,
    doUpgrade,
    spawnDamage,
    isBossFloor,
    drawSpecies,
    skillConfig: SKILL,
    skillMultiplier,
    speciesPool: SPECIES.map((item) => item.id),
    getActiveOverlay: () => activeOverlay && activeOverlay.id,
  };

  init();
})();
