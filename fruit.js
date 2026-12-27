/* ============================================================
   月下问剑 · 道果阁（v0.9 · 概念演示）
   独立假数据：刚完成第 1 转，带 47 枚先天道果（第一世 110 层结算）；
   道体 0 级、剑开天门初悟、离线效率 30%（0 档）。

   三处出口各自独立、全程手动：买不买、买哪一处、何时收手都由玩家亲手点选决定。
   本页没有任何替玩家做选择或代付道果的入口、按钮、函数或调试接口。

   规则与数值口径（不改文档、不改模拟器）：
   - 先天道体：每级全属性 ×1.10；第 L 级价格 = round(2 × 1.22^(L−1)) 果。
   - 神通升阶：初悟 → 小成 → 大成 → 圆满，价格 2 / 3 / 5 果；
     每阶主要数值 = 初悟数值 × 1.25^(阶−1)（约 +25%）；剑开天门攻击倍率
     ×2 → ×2.5 → ×3.125 → ×3.906（显示取三位小数）；冷却 45 秒，圆满冷却 ×0.8 → 36 秒；
     升阶只花道果，不花转世次数。
   - 离线效率：30% 起，35/40/50/60/70/80/90/100%，价格 8/12/24/40/60/85/120/160 果。
   本页不写入主界面、无存档、不是真实转世结算。
   ============================================================ */
(() => {
  "use strict";

  /* ---------------- 已批准口径（唯一数据源） ---------------- */
  const INITIAL_WALLET = 47;
  const SKILL_TIER_NAMES = Object.freeze(["初悟", "小成", "大成", "圆满"]);
  const SKILL_UPGRADE_COSTS = Object.freeze([2, 3, 5]); // 当前阶 → 下一阶
  const SKILL_MULT_BASE = 2;
  const SKILL_MULT_GROWTH = 1.25;
  const SKILL_COOLDOWN_BASE = 45;
  const SKILL_COOLDOWN_MAX_FACTOR = 0.8; // 仅圆满
  const SKILL_DURATION = 8;
  const ALL_SKILL_COUNT = 8;
  // 2–8 转未解锁神通：效果、冷却、自动施放条件按《数值设计 v0.6》§5.3.2 最新表。
  // 本轮只展示（锁定、不可购买/升阶），效果写入列表项的 title 与 aria-label 供悬停/读屏查看。
  const LOCKED_SKILLS = Object.freeze([
    { name: "追星赶月", unlockTurn: 2, effect: "8 秒内速度 ×2；冷却 45 秒；冷却好就放" },
    { name: "一念问天", unlockTurn: 3, effect: "立刻造成 6×DPS 的伤害；冷却 60 秒；冷却好就放" },
    { name: "金刚护体", unlockTurn: 4, effect: "10 秒内受到的伤害 −40%；冷却 60 秒；生命低于 70% 或 BOSS 战时施放" },
    { name: "回春诀", unlockTurn: 5, effect: "立刻回复最大生命的 40%；冷却 60 秒；生命低于 50% 时施放" },
    { name: "光阴逆流", unlockTurn: 6, effect: "本场 BOSS 剩余时间 +4 秒；冷却 60 秒；仅 BOSS 战，每场最多一次" },
    { name: "聚宝诀", unlockTurn: 7, effect: "12 秒内灵石收益 ×2.5；冷却 60 秒；冷却好就放" },
    { name: "法天象地", unlockTurn: 8, effect: "10 秒内攻击、速度、生命各 ×1.5（DPS ×2.25）；冷却 90 秒；冷却好就放" },
  ]);
  const OFFLINE_RATES = Object.freeze([30, 35, 40, 50, 60, 70, 80, 90, 100]); // 0 档 = 初始 30%
  const OFFLINE_COSTS = Object.freeze([8, 12, 24, 40, 60, 85, 120, 160]); // 0→1 档 起
  const DAO_COST_BASE = 2;
  const DAO_COST_GROWTH = 1.22;
  const DAO_MULT_PER_LEVEL = 1.1;

  const INITIAL_MANUAL_NOTE = "尚未花费道果：三处出口都待你亲手点选，不点购买，道果一枚也不会少。";

  /* ---------------- 纯规则函数（可被 __fruitDebug 复核） ---------------- */
  // 文档 / simulate.py 的 dao_cost：int(2 × 1.22^(L−1) + 0.5)，L 为目标等级（1 起）。
  const daoCost = (targetLevel) => Math.floor(DAO_COST_BASE * Math.pow(DAO_COST_GROWTH, targetLevel - 1) + 0.5);
  const daoMult = (level) => Math.pow(DAO_MULT_PER_LEVEL, level);
  // 当前阶 → 下一阶的费用；圆满（4）以后没有下一阶。
  const skillCost = (tier) => (tier >= 1 && tier < SKILL_TIER_NAMES.length ? SKILL_UPGRADE_COSTS[tier - 1] : null);
  const skillMult = (tier) => SKILL_MULT_BASE * Math.pow(SKILL_MULT_GROWTH, tier - 1);
  const skillCooldown = (tier) => (tier >= SKILL_TIER_NAMES.length ? SKILL_COOLDOWN_BASE * SKILL_COOLDOWN_MAX_FACTOR : SKILL_COOLDOWN_BASE);
  // 已购档数 level（0..8）→ 再买下一档的费用；满档为 null。
  const offlineCost = (level) => (level >= 0 && level < OFFLINE_COSTS.length ? OFFLINE_COSTS[level] : null);
  const offlineRate = (level) => OFFLINE_RATES[Math.max(0, Math.min(OFFLINE_RATES.length - 1, level))];

  const fmtDaoMult = (level) => "×" + daoMult(level).toFixed(3);
  const fmtSkillMult = (tier) => "×" + String(Number(skillMult(tier).toFixed(3)));
  const fmtPct = (rate) => rate + "%";
  const fmtSeconds = (seconds) => seconds + " 秒";

  function createInitialState() {
    return {
      wallet: INITIAL_WALLET,
      daoLevel: 0,
      skillTiers: Array.from({ length: ALL_SKILL_COUNT }, () => 1),
      unlockedSkills: 1, // 本轮演示只解锁第 1 门「剑开天门」
      offlineLevel: 0, // 已购档数；0 = 初始 30%
    };
  }

  let state = createInitialState();

  function snapshot() {
    return {
      wallet: state.wallet,
      daoLevel: state.daoLevel,
      skillTier: state.skillTiers[0],
      skillTierName: SKILL_TIER_NAMES[state.skillTiers[0] - 1],
      skillTiers: state.skillTiers.slice(),
      unlockedSkills: state.unlockedSkills,
      offlineLevel: state.offlineLevel,
      offlinePct: offlineRate(state.offlineLevel),
    };
  }

  /* ---------------- 小工具 ---------------- */
  const byId = (id) => document.getElementById(id);
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const still = document.documentElement.classList.contains("still");
  const pulseTimers = new WeakMap();

  function pulse(el) {
    if (!el || still || reduceMotion.matches) return;
    el.classList.remove("is-bump");
    void el.offsetWidth; // 重启动画
    el.classList.add("is-bump");
    const previous = pulseTimers.get(el);
    if (previous) clearTimeout(previous);
    pulseTimers.set(el, setTimeout(() => el.classList.remove("is-bump"), 520));
  }

  function setText(el, value, shouldPulse = false) {
    const text = String(value);
    if (!el || el.textContent === text) return false;
    el.textContent = text;
    if (shouldPulse) pulse(el);
    return true;
  }

  /* ---------------- 元素引用 ---------------- */
  let els = null;

  function cacheEls() {
    els = {
      walletNum: byId("walletNum"),
      resetDemo: byId("resetDemo"),
      summaryDao: byId("summaryDao"),
      summarySkill: byId("summarySkill"),
      summaryOffline: byId("summaryOffline"),
      manualNote: byId("manualNote"),
      daoCard: byId("exit-dao"),
      daoLevel: byId("daoLevel"),
      daoNextLevel: byId("daoNextLevel"),
      daoMultNow: byId("daoMultNow"),
      daoMultNext: byId("daoMultNext"),
      buyDao: byId("buyDao"),
      daoBuyLabel: byId("daoBuyLabel"),
      daoBuyLevel: byId("daoBuyLevel"),
      daoCost: byId("daoCost"),
      daoHint: byId("daoHint"),
      skillTierName: byId("skillTierName"),
      skillMultNow: byId("skillMultNow"),
      skillCdNow: byId("skillCdNow"),
      skillNext: byId("skillNext"),
      skillNextName: byId("skillNextName"),
      skillMultAfter: byId("skillMultAfter"),
      skillCdAfter: byId("skillCdAfter"),
      skillNextExtra: byId("skillNextExtra"),
      skillMaxNote: byId("skillMaxNote"),
      tierItems: Array.from(document.querySelectorAll("#exit-skill .tier")),
      buySkill: byId("buySkill"),
      skillBuyLabel: byId("skillBuyLabel"),
      skillBuyName: byId("skillBuyName"),
      skillCostWrap: byId("skillCostWrap"),
      skillCost: byId("skillCost"),
      skillBuyDone: byId("skillBuyDone"),
      skillHint: byId("skillHint"),
      lockedSkills: byId("lockedSkills"),
      offlineNow: byId("offlineNow"),
      offlineNext: byId("offlineNext"),
      offlineBar: byId("offlineBar"),
      offlineFill: byId("offlineFill"),
      offlineLadder: byId("offlineLadder"),
      ladderItems: Array.from(document.querySelectorAll("#offlineLadder .ladder__step")),
      buyOffline: byId("buyOffline"),
      offlineBuyLabel: byId("offlineBuyLabel"),
      offlineBuyPct: byId("offlineBuyPct"),
      offlineCostWrap: byId("offlineCostWrap"),
      offlineCost: byId("offlineCost"),
      offlineBuyDone: byId("offlineBuyDone"),
      offlineHint: byId("offlineHint"),
      srStatus: byId("srStatus"),
    };
  }

  /* ---------------- 构建动态列表 ---------------- */
  function buildLockedSkills() {
    const lockIcon = '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false"><rect x="3.2" y="7" width="9.6" height="6.6" rx="1.6" stroke="currentColor" stroke-width="1.2"/><path d="M5.4 7V5.3a2.6 2.6 0 0 1 5.2 0V7" stroke="currentColor" stroke-width="1.2"/></svg>';
    const fragment = document.createDocumentFragment();
    for (const skill of LOCKED_SKILLS) {
      const li = document.createElement("li");
      li.className = "locked__item";
      li.dataset.unlockTurn = String(skill.unlockTurn);
      li.dataset.locked = "true";
      li.setAttribute("aria-label", `${skill.name}：未解锁，${skill.unlockTurn} 转解锁（随转世自动开悟，本轮不可购买或升阶）。效果：${skill.effect}。`);
      li.title = `${skill.name} · ${skill.unlockTurn} 转解锁 · ${skill.effect}`;
      const lock = document.createElement("span");
      lock.className = "locked__lock";
      lock.setAttribute("aria-hidden", "true");
      lock.innerHTML = lockIcon;
      const name = document.createElement("span");
      name.className = "locked__name";
      name.textContent = skill.name;
      const turn = document.createElement("span");
      turn.className = "locked__turn";
      const turnNum = document.createElement("b");
      turnNum.textContent = String(skill.unlockTurn);
      turn.append(turnNum, " 转解锁");
      li.append(lock, name, turn);
      fragment.append(li);
    }
    byId("lockedSkills").append(fragment);
  }

  function buildOfflineLadder() {
    const ladder = byId("offlineLadder");
    const fragment = document.createDocumentFragment();
    OFFLINE_COSTS.forEach((cost, index) => {
      const step = index + 1;
      const li = document.createElement("li");
      li.className = "ladder__step";
      li.dataset.level = String(step);
      li.dataset.rate = String(OFFLINE_RATES[step]);
      li.dataset.cost = String(cost);
      const pct = document.createElement("b");
      pct.textContent = fmtPct(OFFLINE_RATES[step]);
      const price = document.createElement("small");
      price.textContent = `${cost} 果`;
      li.append(pct, price);
      fragment.append(li);
    });
    ladder.append(fragment);
  }

  /* ---------------- 结果 / 提示文案 ---------------- */
  // 只回报玩家亲手点下的那一笔；文案不再引导任何“交给按钮代花”的路径。
  function setManualNote(text, kind = "") {
    els.manualNote.className = "manual__result" + (kind ? " is-" + kind : "");
    els.manualNote.textContent = text;
  }

  function setHint(el, stateName, text) {
    el.dataset.state = stateName;
    if (el.textContent !== text) el.textContent = text;
  }

  function announce(message) {
    els.srStatus.textContent = message;
  }

  /* ---------------- 渲染：把所有数字从 state 刷新 ---------------- */
  function render() {
    const wallet = state.wallet;
    const daoLevel = state.daoLevel;
    const swordTier = state.skillTiers[0];
    const offlineLevel = state.offlineLevel;

    setText(els.walletNum, wallet, true);

    // 顶部总览
    setText(els.summaryDao, `Lv.${daoLevel}`, true);
    setText(els.summarySkill, SKILL_TIER_NAMES[swordTier - 1], true);
    setText(els.summaryOffline, fmtPct(offlineRate(offlineLevel)), true);

    /* ---------- 出口 · 壹：先天道体 ---------- */
    const nextDaoLevel = daoLevel + 1;
    const daoNextCost = daoCost(nextDaoLevel);
    setText(els.daoLevel, `Lv.${daoLevel}`, true);
    setText(els.daoNextLevel, `Lv.${nextDaoLevel}`, true);
    setText(els.daoMultNow, fmtDaoMult(daoLevel), true);
    setText(els.daoMultNext, fmtDaoMult(nextDaoLevel), true);
    setText(els.daoBuyLevel, `Lv.${nextDaoLevel}`, false);
    setText(els.daoCost, daoNextCost, false);
    const canDao = wallet >= daoNextCost;
    els.buyDao.disabled = !canDao;
    els.buyDao.dataset.cost = String(daoNextCost);
    els.buyDao.dataset.targetLevel = String(nextDaoLevel);
    els.buyDao.setAttribute(
      "aria-label",
      `提升先天道体至 Lv.${nextDaoLevel}，花费 ${daoNextCost} 枚先天道果${canDao ? "" : "，道果不足"}`
    );
    setHint(els.daoHint, canDao ? "ok" : "short", canDao ? `可购买 · 余 ${wallet} 果` : `道果不足 · 还差 ${daoNextCost - wallet} 果`);
    els.daoCard.dataset.level = String(daoLevel);
    els.daoCard.dataset.nextCost = String(daoNextCost);

    /* ---------- 出口 · 贰：神通升阶（演示只解锁第 1 门「剑开天门」） ---------- */
    const swordName = SKILL_TIER_NAMES[swordTier - 1];
    setText(els.skillTierName, swordName, true);
    setText(els.skillMultNow, fmtSkillMult(swordTier), true);
    els.skillMultNow.dataset.exact = String(skillMult(swordTier));
    els.skillMultNow.dataset.tier = String(swordTier);
    setText(els.skillCdNow, fmtSeconds(skillCooldown(swordTier)), true);
    els.skillCdNow.dataset.seconds = String(skillCooldown(swordTier));

    els.tierItems.forEach((li, index) => {
      const tier = index + 1;
      const done = tier < swordTier;
      const current = tier === swordTier;
      const next = tier === swordTier + 1;
      li.classList.toggle("is-done", done);
      li.classList.toggle("is-current", current);
      li.classList.toggle("is-next", next);
      li.classList.toggle("is-locked-future", tier > swordTier + 1);
      if (current) li.setAttribute("aria-current", "step");
      else li.removeAttribute("aria-current");
      const priceEl = li.querySelector(".tier__price");
      const tierName = SKILL_TIER_NAMES[tier - 1];
      if (tier === 1) {
        setText(priceEl, current ? "当前" : "起点");
        li.setAttribute("aria-label", current ? "初悟，当前阶（起点）" : "初悟，已过（起点）");
      } else if (current) {
        setText(priceEl, "当前");
        li.setAttribute("aria-label", `${tierName}，当前阶；升至此阶花费 ${SKILL_UPGRADE_COSTS[tier - 2]} 果`);
      } else if (done) {
        setText(priceEl, "已过");
        li.setAttribute("aria-label", `${tierName}，已过；升至此阶花费 ${SKILL_UPGRADE_COSTS[tier - 2]} 果`);
      } else {
        const priceText = `${SKILL_UPGRADE_COSTS[tier - 2]} 果`;
        setText(priceEl, priceText);
        priceEl.dataset.price = String(SKILL_UPGRADE_COSTS[tier - 2]);
        li.setAttribute("aria-label", `${tierName}，未达，升至此阶需 ${priceText}`);
      }
    });

    const nextTier = swordTier + 1;
    if (swordTier < SKILL_TIER_NAMES.length) {
      const nextName = SKILL_TIER_NAMES[nextTier - 1];
      const cost = skillCost(swordTier);
      const canSkill = wallet >= cost;
      els.skillNext.hidden = false;
      els.skillMaxNote.hidden = true;
      setText(els.skillNextName, nextName, true);
      setText(els.skillMultAfter, fmtSkillMult(nextTier), true);
      setText(els.skillCdAfter, fmtSeconds(skillCooldown(nextTier)), true);
      setText(els.skillNextExtra, nextTier === 4 ? "圆满冷却 ×0.8" : "", false);
      els.buySkill.disabled = !canSkill;
      els.buySkill.classList.remove("is-max");
      els.skillBuyLabel.hidden = false;
      els.skillCostWrap.hidden = false;
      els.skillBuyDone.hidden = true;
      setText(els.skillBuyName, nextName, false);
      setText(els.skillCost, cost, false);
      els.buySkill.dataset.cost = String(cost);
      els.buySkill.dataset.nextTier = String(nextTier);
      els.buySkill.setAttribute(
        "aria-label",
        `将剑开天门升阶至${nextName}，花费 ${cost} 枚先天道果，只花道果不花转世次数${canSkill ? "" : "，道果不足"}`
      );
      setHint(
        els.skillHint,
        canSkill ? "ok" : "short",
        canSkill ? "只花道果，不花转世次数 · 可购买" : `道果不足 · 还差 ${cost - wallet} 果`
      );
    } else {
      els.skillNext.hidden = true;
      els.skillMaxNote.hidden = false;
      els.buySkill.disabled = true;
      els.buySkill.classList.add("is-max");
      els.skillBuyLabel.hidden = true;
      els.skillCostWrap.hidden = true;
      els.skillBuyDone.hidden = false;
      delete els.buySkill.dataset.cost;
      delete els.buySkill.dataset.nextTier;
      els.buySkill.setAttribute("aria-label", "剑开天门已至圆满，最高阶，无法继续升阶");
      setHint(els.skillHint, "max", "已至圆满 · 最高阶，不再花费道果");
    }
    els.skillNext.dataset.nextTier = swordTier < SKILL_TIER_NAMES.length ? String(nextTier) : "";

    /* ---------- 出口 · 叁：离线效率 ---------- */
    const rate = offlineRate(offlineLevel);
    const offlineMax = offlineLevel >= OFFLINE_COSTS.length;
    const nextRate = offlineMax ? null : OFFLINE_RATES[offlineLevel + 1];
    setText(els.offlineNow, fmtPct(rate), true);
    setText(els.offlineNext, offlineMax ? "已满" : fmtPct(nextRate), true);
    els.offlineBar.setAttribute("aria-valuenow", String(rate));
    els.offlineBar.setAttribute("aria-valuetext", `离线效率 ${rate}%`);
    els.offlineFill.style.width = rate + "%";
    els.ladderItems.forEach((li, index) => {
      const step = index + 1;
      const owned = step <= offlineLevel;
      const next = step === offlineLevel + 1;
      li.classList.toggle("is-owned", owned);
      li.classList.toggle("is-next", next);
      if (next) li.setAttribute("aria-current", "step");
      else li.removeAttribute("aria-current");
      li.setAttribute("aria-label", `${OFFLINE_RATES[step]}% 档，${OFFLINE_COSTS[index]} 果，${owned ? "已开启" : next ? "下一档，可购买" : "未开启"}`);
    });
    if (!offlineMax) {
      const cost = OFFLINE_COSTS[offlineLevel];
      const canOffline = wallet >= cost;
      els.buyOffline.disabled = !canOffline;
      els.buyOffline.classList.remove("is-max");
      els.offlineBuyLabel.hidden = false;
      els.offlineCostWrap.hidden = false;
      els.offlineBuyDone.hidden = true;
      setText(els.offlineBuyPct, fmtPct(nextRate), false);
      setText(els.offlineCost, cost, false);
      els.buyOffline.dataset.cost = String(cost);
      els.buyOffline.dataset.nextRate = String(nextRate);
      els.buyOffline.setAttribute("aria-label", `离线效率升至 ${nextRate}% 档，花费 ${cost} 枚先天道果${canOffline ? "" : "，道果不足"}`);
      setHint(els.offlineHint, canOffline ? "ok" : "short", canOffline ? `可购买 · 余 ${wallet} 果` : `道果不足 · 还差 ${cost - wallet} 果`);
    } else {
      els.buyOffline.disabled = true;
      els.buyOffline.classList.add("is-max");
      els.offlineBuyLabel.hidden = true;
      els.offlineCostWrap.hidden = true;
      els.offlineBuyDone.hidden = false;
      delete els.buyOffline.dataset.cost;
      delete els.buyOffline.dataset.nextRate;
      els.buyOffline.setAttribute("aria-label", "离线效率已满档 100%，无法继续提升");
      setHint(els.offlineHint, "max", "八档全开，离线效率已满 100%，不再扣果");
    }
    els.ladderItems.forEach((li, index) => { li.dataset.owned = String(index + 1 <= offlineLevel); });

  }

  /* ---------------- 单笔购买（内部再守一次余额，绝不扣成负数） ---------------- */
  function actionBuyDao() {
    const cost = daoCost(state.daoLevel + 1);
    if (state.wallet < cost) return false;
    state.wallet -= cost;
    state.daoLevel += 1;
    render();
    setManualNote(`已手动提升先天道体至 Lv.${state.daoLevel}，花去 ${cost} 果，余 ${state.wallet} 果。下一处想提升哪里，仍由你自己选择。`, "done");
    announce(`先天道体升至 Lv.${state.daoLevel}，花去 ${cost} 枚先天道果，余 ${state.wallet} 枚。`);
    return true;
  }

  function actionBuySkill(index = 0) {
    if (index < 0 || index >= state.unlockedSkills) return false; // 未解锁神通不可购买/升阶
    const tier = state.skillTiers[index];
    const cost = skillCost(tier);
    if (cost === null || state.wallet < cost) return false;
    state.wallet -= cost;
    state.skillTiers[index] += 1;
    const newTier = state.skillTiers[index];
    render();
    setManualNote(`已手动将剑开天门升至「${SKILL_TIER_NAMES[newTier - 1]}」，花去 ${cost} 果，余 ${state.wallet} 果。升阶只花道果，不花转世次数；下一处仍由你自己选择。`, "done");
    announce(`剑开天门升至${SKILL_TIER_NAMES[newTier - 1]}，花去 ${cost} 枚先天道果，余 ${state.wallet} 枚。升阶只花道果，不花转世次数。`);
    return true;
  }

  function actionBuyOffline() {
    const cost = offlineCost(state.offlineLevel);
    if (cost === null || state.wallet < cost) return false;
    state.wallet -= cost;
    state.offlineLevel += 1;
    render();
    setManualNote(`已手动将离线效率升至 ${offlineRate(state.offlineLevel)}%，花去 ${cost} 果，余 ${state.wallet} 果。下一处想提升哪里，仍由你自己选择。`, "done");
    announce(`离线效率升至 ${offlineRate(state.offlineLevel)}%，花去 ${cost} 枚先天道果，余 ${state.wallet} 枚。`);
    return true;
  }

  function actionResetDemo() {
    state = createInitialState();
    render();
    setManualNote(INITIAL_MANUAL_NOTE);
    announce("已重置演示：先天道果 47 枚，先天道体 0 级，剑开天门初悟阶，离线效率 30%。");
  }

  /* ---------------- 演示适配：宽屏按视口高度缩放手机框 ---------------- */
  function fitDevice() {
    const wide = window.matchMedia("(min-width: 1120px) and (min-height: 760px)").matches;
    const fit = wide ? Math.max(0.5, Math.min(1, (window.innerHeight - 44) / 932)) : 1;
    document.documentElement.style.setProperty("--fit", fit.toFixed(4));
  }

  function bindEvents() {
    els.buyDao.addEventListener("click", actionBuyDao);
    els.buySkill.addEventListener("click", () => actionBuySkill(0));
    els.buyOffline.addEventListener("click", actionBuyOffline);
    els.resetDemo.addEventListener("click", actionResetDemo);
    window.addEventListener("resize", fitDevice);
    window.addEventListener("orientationchange", fitDevice);
  }

  /* ---------------- 验收辅助（只读 + QA 注水；页面本体不依赖它） ---------------- */
  function hydrateDemo(partial = {}) {
    const next = createInitialState();
    if (Number.isFinite(partial.wallet)) next.wallet = Math.max(0, Math.floor(partial.wallet));
    if (Number.isFinite(partial.daoLevel)) next.daoLevel = Math.max(0, Math.floor(partial.daoLevel));
    if (Number.isFinite(partial.unlockedSkills)) next.unlockedSkills = Math.min(ALL_SKILL_COUNT, Math.max(1, Math.floor(partial.unlockedSkills)));
    if (Array.isArray(partial.skillTiers) && partial.skillTiers.length === ALL_SKILL_COUNT) {
      next.skillTiers = partial.skillTiers.map((tier, index) => (index < next.unlockedSkills ? Math.min(SKILL_TIER_NAMES.length, Math.max(1, Math.floor(Number(tier) || 1))) : 1));
    }
    if (Number.isFinite(partial.offlineLevel)) next.offlineLevel = Math.min(OFFLINE_COSTS.length, Math.max(0, Math.floor(partial.offlineLevel)));
    state = next;
    render();
    setManualNote(INITIAL_MANUAL_NOTE);
    announce("");
    return snapshot();
  }

  function exposeDebug() {
    window.__fruitDebug = Object.freeze({
      version: "0.9",
      config: Object.freeze({
        initialWallet: INITIAL_WALLET,
        skillTierNames: SKILL_TIER_NAMES,
        skillUpgradeCosts: SKILL_UPGRADE_COSTS,
        skillMultBase: SKILL_MULT_BASE,
        skillMultGrowth: SKILL_MULT_GROWTH,
        skillCooldownBase: SKILL_COOLDOWN_BASE,
        skillCooldownMaxFactor: SKILL_COOLDOWN_MAX_FACTOR,
        skillDuration: SKILL_DURATION,
        offlineRates: OFFLINE_RATES,
        offlineCosts: OFFLINE_COSTS,
        daoCostBase: DAO_COST_BASE,
        daoCostGrowth: DAO_COST_GROWTH,
        daoMultPerLevel: DAO_MULT_PER_LEVEL,
        allSkillCount: ALL_SKILL_COUNT,
        lockedSkills: LOCKED_SKILLS.map((skill) => ({ ...skill })),
      }),
      rules: Object.freeze({ daoCost, daoMult, skillCost, skillMult, skillCooldown, offlineCost, offlineRate }),
      getState: snapshot,
      hydrateDemo, // QA 用：写入自定义演示状态（重置会回到 47 果初态）；正常玩法不会调用
    });
  }

  function init() {
    buildLockedSkills();
    buildOfflineLadder();
    cacheEls();
    fitDevice();
    render();
    setManualNote(INITIAL_MANUAL_NOTE);
    bindEvents();
    exposeDebug();
  }

  init();
})();
