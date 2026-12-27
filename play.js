/* ============================================================
 * 《月下问剑》可玩 DEMO · play.js（classic script）
 * 真源：game-engine.global.js（由 game-engine.mjs 构建）→ window.GameEngine
 * 数值、战斗、神通、转世、悟道全部由引擎导出函数推进；本文件只做
 * 表现、随机妖兽袋、输入、保存/离线调用与测试挂钩。不复制数值公式。
 * ============================================================ */
(function () {
  'use strict';

  var E = window.GameEngine;
  var $ = function (id) { return document.getElementById(id); };
  if (!E || typeof E.createRun !== 'function' || typeof E.stepRun !== 'function') {
    var errBox = $('engineError');
    if (errBox) errBox.hidden = false;
    return;
  }

  /* ───────────────────────── 常量与妖兽池 ───────────────────────── */
  var LS_KEY = 'yuexiawenjian.play.v1';
var SAVE_VERSION = 5; // v5（v0.9 规则）：最高层只解锁下一境「心魔」挑战，击败心魔才晋境（不给倍率）；旧 v4 及更早存档不兼容，载入时归档重开
  var ARCHIVE_KEY = LS_KEY + '.archive';
  var SAVE_EVERY_MS = 6000;
  var RENDER_MS = 120;
  var MAX_DT = 0.3;
  var OFFLINE_MODAL_MIN = 1.0;

  // 与 ui/bestiary.js 的 BEASTS 顺序、id、名号、称号、本色一致。
  var BEASTS = [
    { id: 'slime',   glyph: '壹', name: '碧露史莱姆', title: '青苔覆身，软糯弹糯',   tone: '#68e0b5' },
    { id: 'wolf',    glyph: '贰', name: '青鬃妖狼',   title: '月下一声低嗥，林间便起回风', tone: '#6bd4d4' },
    { id: 'goblin',  glyph: '叁', name: '哥布林',     title: '破篓一背，顺走半山亮晶晶', tone: '#d8bd79' },
    { id: 'rat',     glyph: '子', name: '紫金鼠王',   title: '紫金冠下列千军',         tone: '#cdb0ff' },
    { id: 'ox',      glyph: '丑', name: '裂地青牛',   title: '一蹄踏开千丈壑',         tone: '#7edac5' },
    { id: 'tiger',   glyph: '寅', name: '啸月白虎',   title: '一声长啸万山醒',         tone: '#e3d8af' },
    { id: 'rabbit',  glyph: '卯', name: '霜月玉兔',   title: '清光一杵落广寒',         tone: '#c3e8ff' },
    { id: 'dragon',  glyph: '辰', name: '噬月玄蛟',   title: '吞尽月轮不肯休',         tone: '#ff9177' },
    { id: 'snake',   glyph: '巳', name: '碧磷玄蛇',   title: '磷火沿鳞照夜行',         tone: '#9bea87' },
    { id: 'horse',   glyph: '午', name: '踏焰赤骥',   title: '赤鬃追风踏焰来',         tone: '#ff9d70' },
    { id: 'goat',    glyph: '未', name: '云角灵羊',   title: '卷角生云步月阶',         tone: '#cfdcff' },
    { id: 'monkey',  glyph: '申', name: '裂空金猴',   title: '金睛一棒裂青冥',         tone: '#ffd06f' },
    { id: 'rooster', glyph: '酉', name: '司晨金鸡',   title: '一声金啼破晓天',         tone: '#ffd774' },
    { id: 'dog',     glyph: '戌', name: '天罡灵獒',   title: '玄甲镇关寸步不让',       tone: '#a9d8eb' },
    { id: 'pig',     glyph: '亥', name: '撼岳山猪',   title: '饱睡一拱撼山河',         tone: '#f3a7ac' }
  ];
  var BEAST_IDS = BEASTS.map(function (b) { return b.id; });
  var BEAST_MAP = {};
  BEASTS.forEach(function (b) { BEAST_MAP[b.id] = b; });
  var CHAIN_STAT_GLYPH = { atk: '攻', aps: '速' };
  // 下标 3「金刚裂甲」（四转·易伤）、下标 4「回灵诀」（五转·瞬时灵石），其余沿用。
  var SKILL_GLYPH = ['剑', '星', '念', '甲', '灵', '时', '宝', '天'];

  /* ───────────────────────── 运行时状态 ───────────────────────── */
  var state = null;
  var meta = emptyMeta();
  var lastEventSeq = 0;
  var autoFx = { owner: null, pending: 0, lastAt: 0, total: 0, shown: 0, lastDamage: 0 };
  var AUTO_FX_INTERVAL_MS = 500;
  var lastFrame = performance.now();
  var lastRender = 0;
  var lastSave = 0;
  var lastOnlineAt = Date.now();
  var modalMode = null;
  var modalReturnFocus = null;
  var testPaused = false; // 仅 __playDebug.setPaused(true) 会打开；给自测提供可控的静止时刻
  var lastFruitNotice = '';
  var lastOfflineReport = null;
  var prestigeResult = null;
  var rafStarted = false;
  var storageOk = true;
  var skillById = {};
  E.SKILLS.forEach(function (s, i) { skillById[s.key] = { info: s, index: i }; });

  var prev = {
    chainLevel: null,
    chainIndex: null,
    z: null,
    artKey: null,
    realm: null,
    ascended: null,
    autoAllowed: null,
    speed2Allowed: null,
    speed3Allowed: null,
    prestigeAllowed: null,
    fruitAllowed: null,
    heartReady: null,
    heartActive: null
  };
  var chainRefs = null;
  var skillRefs = [];
  var skillBuilt = false;

  // DOM
  var modal = $('modal');
  var modalBody = $('modalBody');
  var modalActions = $('modalActions');
  var sheet = $('sheet');
  var toastEl = $('toast');

  /* ───────────────────────── 小工具 / 格式化 ───────────────────────── */
  function setText(el, text) {
    if (el && el.textContent !== text) el.textContent = text;
  }
  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
  function trimZero(s) { return s.indexOf('.') >= 0 ? s.replace(/\.?0+$/, '') : s; }
  function fmtInt(n) {
    var x = Math.floor(Number(n) || 0);
    return x.toLocaleString('en-US');
  }
  function fmt(n) {
    var x = Number(n) || 0;
    var a = Math.abs(x);
    if (a < 1e5) return Math.round(x).toLocaleString('en-US');
    if (a < 1e8) return trimZero((x / 1e4).toFixed(a < 1e6 ? 1 : 0)) + '万';
    if (a < 1e12) return trimZero((x / 1e8).toFixed(a < 1e10 ? 2 : 1)) + '亿';
    if (a < 1e16) return trimZero((x / 1e12).toFixed(a < 1e14 ? 2 : 1)) + '兆';
    return x.toExponential(2);
  }
  // 试剑点伤 = 1 + 5% × 当前最终 DPS × 易伤（小数，不取整）；保留两位小数让每次升级都看得见。
  function fmtTap(n) {
    var x = Number(n);
    if (!isFinite(x)) return '—';
    var a = Math.abs(x);
    if (a < 100) return x.toFixed(2);
    if (a < 1e4) return trimZero(x.toFixed(1));
    return fmt(x);
  }
  function fmtMult(v) {
    var x = Number(v);
    if (!isFinite(x)) return '—';
    var a = Math.abs(x);
    if (a >= 1e8) return fmt(x);
    if (a >= 1e4) return fmt(Math.round(x));
    if (a >= 100) return trimZero(x.toFixed(1));
    return x.toFixed(2);
  }
  function fmtSec(v, digits) {
    var x = Number(v);
    if (!isFinite(x)) return '—';
    return trimZero(Math.max(0, x).toFixed(digits == null ? 1 : digits));
  }
  function fmtDuration(sec) {
    var x = Math.max(0, Number(sec) || 0);
    if (x < 60) return trimZero(x.toFixed(1)) + ' 秒';
    var total = Math.round(x);
    var h = Math.floor(total / 3600);
    var m = Math.floor((total % 3600) / 60);
    var s = total % 60;
    if (h > 0) return h + ' 小时 ' + m + ' 分';
    return m + ' 分 ' + (s < 10 ? '0' : '') + s + ' 秒';
  }
  function fmtClock(t) {
    var total = Math.floor(Math.max(0, Number(t) || 0));
    var h = Math.floor(total / 3600);
    var m = Math.floor((total % 3600) / 60);
    var s = total % 60;
    var mm = (m < 10 ? '0' : '') + m;
    var ss = (s < 10 ? '0' : '') + s;
    return h > 0 ? h + ':' + mm + ':' + ss : mm + ':' + ss;
  }
  function pulseClass(el, cls, ms) {
    if (!el) return;
    el.classList.remove(cls);
    void el.offsetWidth;
    el.classList.add(cls);
    if (ms) setTimeout(function () { el.classList.remove(cls); }, ms);
  }

  /* ───────────────────────── 新手门槛（数值全部取自引擎导出，不复制成长公式） ─────────────────────────
   * 开局只有试剑点击：击败 3 只 → 凑够灵石学「引灵剑式」Lv.1 → 才有每秒伤害（自动攻击）。
   * 「自动」购买 30 层后开放，初始关闭，必须玩家亲手开启；「转世」100 层后开放（且要二次确认）；
   * 「道果阁」首次转世后开放；道果一律由玩家在阁内亲手分配，没有任何一键代花。 */
  function gateAutoZone() { return typeof E.AUTO_UNLOCK_ZONE === 'number' ? E.AUTO_UNLOCK_ZONE : 30; }
  function gatePrestigeZone() { return typeof E.PRESTIGE_UNLOCK_ZONE === 'number' ? E.PRESTIGE_UNLOCK_ZONE : 100; }
  function gateFruitPrestiges() { return typeof E.FRUIT_UNLOCK_PRESTIGES === 'number' ? E.FRUIT_UNLOCK_PRESTIGES : 1; }
  function speedGate(mult) {
    return mult === 2 ? 10 : mult === 3 ? 50 : 0;
  }
  function maxSpeedAllowed() {
    if (!state) return 1;
    return typeof E.maxSpeedUnlocked === 'function' ? E.maxSpeedUnlocked(state) : ((state.max_zone || 1) >= 50 ? 3 : (state.max_zone || 1) >= 10 ? 2 : 1);
  }
  function speedAllowed(mult) {
    if (!state) return false;
    if (typeof E.speedUnlocked === 'function') return !!E.speedUnlocked(state, mult);
    return mult >= 1 && mult <= maxSpeedAllowed();
  }
  function currentSpeed() {
    if (!state) return 1;
    var chosen = (meta && (meta.speed === 2 || meta.speed === 3)) ? meta.speed : 1;
    return Math.min(chosen, maxSpeedAllowed());
  }
  function autoAllowed() {
    if (!state) return false;
    return typeof E.autoUnlocked === 'function' ? !!E.autoUnlocked(state) : ((state.max_zone || 1) >= gateAutoZone());
  }
  function prestigeAllowed() {
    if (!state) return false;
    return typeof E.prestigeUnlocked === 'function' ? !!E.prestigeUnlocked(state) : ((state.max_zone || 1) >= gatePrestigeZone());
  }
  function fruitAllowed() {
    if (!state) return false;
    return typeof E.fruitUnlocked === 'function' ? !!E.fruitUnlocked(state) : ((state.prestige_count || 0) >= gateFruitPrestiges());
  }

  /* ───────────── 心魔版境界：最高层只解锁挑战资格，击败心魔才晋升；仍无属性倍率 ───────────── */
  function ascensionZone() {
    return typeof E.ASCENSION_ZONE === 'number' ? E.ASCENSION_ZONE : 5000;
  }
  function realmLabel(name) {
    var n = String(name || '练气');
    return n === '飞升' ? '飞升' : n + '期';
  }
  // 统一读取引擎 getRealmInfo / getHeartInfo：只换算进度条与文案，不自己复制规则。
  function readRealm() {
    var info = E.getRealmInfo(state);
    var heart = E.getHeartInfo(state);
    var maxZone = Math.max(0, Math.floor(Number(state.max_zone) || 0));
    var goal = (typeof info.ascension_zone === 'number') ? info.ascension_zone : ascensionZone();
    var nx = info.next || null;
    var next = null;
    if (nx) {
      var needZone = (typeof nx.need_zone === 'number') ? nx.need_zone : ((typeof nx.zone === 'number') ? nx.zone : goal);
      var remaining = (typeof nx.remaining_zones === 'number') ? nx.remaining_zones : Math.max(0, needZone - maxZone);
      next = { index: nx.index, name: nx.name, needZone: needZone, remaining: Math.max(0, remaining), unlocked: !!nx.unlocked };
    }
    // 当前境界的起算层：已达成列表中最后一项的里程碑层数（练气从 0 层起算）。
    var list = Array.isArray(E.REALMS) ? E.REALMS : [];
    var realmIndex = Math.max(0, Math.min(list.length, Number(info.realm) || 0));
    var startZone = 0;
    if (realmIndex > 0 && list[realmIndex - 1]) {
      var cur = list[realmIndex - 1];
      if (typeof cur.zone === 'number') startZone = cur.zone;
      else if (typeof cur.need_zone === 'number') startZone = cur.need_zone;
    }
    var ascended = !!info.ascended;
    var pct = 100;
    if (next && !ascended) {
      var span = Math.max(1, next.needZone - startZone);
      pct = clamp((maxZone - startZone) / span * 100, 0, 100);
    }
    return {
      realm: realmIndex, name: info.name || '练气', next: next, goal: goal,
      maxZone: maxZone, startZone: startZone, pct: pct, ascended: ascended,
      heart: heart, unlocked: !!(next && maxZone >= next.needZone)
    };
  }
  // 任何低于 30 层（含新局、旧档恢复、转世后回到第 1 层）的状态都不能带着自动购买：强制关闭。
  function applyLockRules() {
    if (!state || !state.settings) return;
    if (!autoAllowed()) state.settings.auto_buy = false;
  }
  // 新局统一入口：强制 autoBuy=false（引擎默认可能为 true），并套用门槛规则。
  function newStarterRun() {
    var s = E.createRun({ autoBuy: false, autoSkill: false });
    if (s && s.settings) { s.settings.auto_buy = false; s.settings.auto_skill = false; }
    return s;
  }

  /* ───────────────────────── 随机妖兽袋（UI meta，与引擎 state 一同保存） ───────────────────────── */
  function emptyMeta() {
    return {
      v: 1,
      tipDismissed: false,
      speed: 1,
      bag: { remaining: [], currentId: null, drawnZone: 0, history: [], refills: 0 }
    };
  }
  function shuffled(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }
  function refillBag(bag, previousId) {
    var order = shuffled(BEAST_IDS);
    if (previousId && order[0] === previousId && order.length > 1) {
      var j = 1 + Math.floor(Math.random() * (order.length - 1));
      var tmp = order[0]; order[0] = order[j]; order[j] = tmp;
    }
    bag.remaining = order;
    bag.refills = (bag.refills || 0) + 1;
  }
  function freshMeta() {
    var m = emptyMeta();
    refillBag(m.bag, null);
    return m;
  }
  function validBag(b) {
    var out = { remaining: [], currentId: null, drawnZone: 0, history: [], refills: 0 };
    if (!b || typeof b !== 'object') return out;
    if (b.currentId && BEAST_MAP[b.currentId]) out.currentId = b.currentId;
    if (typeof b.drawnZone === 'number' && isFinite(b.drawnZone)) out.drawnZone = Math.floor(b.drawnZone);
    if (Array.isArray(b.remaining)) {
      var seen = {};
      b.remaining.forEach(function (id) {
        if (BEAST_MAP[id] && id !== out.currentId && !seen[id]) { seen[id] = 1; out.remaining.push(id); }
      });
    }
    if (Array.isArray(b.history)) out.history = b.history.filter(function (id) { return !!BEAST_MAP[id]; }).slice(-30);
    out.refills = Math.max(0, Math.floor(Number(b.refills) || 0));
    if (!out.currentId) { out.remaining = []; out.drawnZone = 0; }
    return out;
  }
  function ensureMob() {
    if (!state) return null;
    var bag = meta.bag;
    var invalid = !bag.currentId || !BEAST_MAP[bag.currentId];
    if (!invalid && bag.drawnZone === state.z) return BEAST_MAP[bag.currentId];
    // 新的一层：从袋中抽一只；袋空则重洗整副 15 只，且首只不与此前当前妖重复。
    if (!Array.isArray(bag.remaining) || bag.remaining.some(function (id) { return !BEAST_MAP[id]; })) {
      bag.remaining = validBag(bag).remaining;
    }
    if (invalid) { bag.currentId = null; bag.remaining = []; bag.history = []; }
    if (!bag.remaining.length) refillBag(bag, invalid ? null : bag.currentId);
    var next = bag.remaining.shift();
    bag.currentId = next;
    bag.drawnZone = state.z;
    bag.history.push(next);
    if (bag.history.length > 30) bag.history.shift();
    return BEAST_MAP[next];
  }

  /* ───────────────────────── 扫描：百技能链面板 / 八神通槽 ───────────────────────── */
  function buildChain() {
    if (chainRefs) return;
    var root = $('tracks');
    root.innerHTML =
      '<div class="chain__head">' +
        '<span class="section-title">百技能链 <i>100 式 · 无限升级</i></span>' +
        '<button class="chain__link" id="btnChain" type="button" data-chain-open aria-haspopup="dialog">百式总览</button>' +
      '</div>' +
      '<button class="chain-card" id="chainCard" type="button" data-chain-buy="1">' +
        '<span class="chain-card__top">' +
          '<span class="chain-card__seal" data-c-glyph aria-hidden="true">攻</span>' +
          '<span class="chain-card__name" data-c-name>引灵剑式</span>' +
          '<span class="chain-card__idx" data-c-idx>前沿 · 第 1 / 100 式</span>' +
          '<span class="chain-card__lv">Lv.<b data-c-lv>0</b></span>' +
        '</span>' +
        '<span class="chain-card__eff">' +
          '<span class="chain-card__stat"><span data-c-statname>攻击</span> <b data-c-mult>×1.00</b><small data-c-per>下阶 +5%</small></span>' +
          '<span class="chain-card__next" data-c-next>下一级 攻击 → <b>×1.05</b></span>' +
        '</span>' +
        '<span class="chain-card__bar" aria-hidden="true"><i data-c-fill></i></span>' +
        '<span class="chain-card__cost"><i class="coin coin--sm" aria-hidden="true"></i><b data-c-cost>10</b><span data-c-state>点此买 1 级</span></span>' +
      '</button>' +
      '<p class="chain__foot"><span class="chain__meta" id="chainMeta">已学 0/100 式 · 总 0 级 · 前沿第 1 式 Lv.0</span>' +
        '<span class="chain__onboard" id="chainOnboard" hidden>✦ 点击试剑台击败妖兽 · 击败 3 只凑灵石学习引灵剑式后自动攻击</span></p>';
    var card = $('chainCard');
    chainRefs = {
      card: card,
      glyph: card.querySelector('[data-c-glyph]'),
      name: card.querySelector('[data-c-name]'),
      idx: card.querySelector('[data-c-idx]'),
      lv: card.querySelector('[data-c-lv]'),
      statName: card.querySelector('[data-c-statname]'),
      mult: card.querySelector('[data-c-mult]'),
      per: card.querySelector('[data-c-per]'),
      next: card.querySelector('[data-c-next]'),
      nextHTML: '',
      fill: card.querySelector('[data-c-fill]'),
      cost: card.querySelector('[data-c-cost]'),
      state: card.querySelector('[data-c-state]'),
      meta: $('chainMeta'),
      onboard: $('chainOnboard')
    };
  }

  function buildSkills() {
    if (skillBuilt) return;
    skillBuilt = true;
    var root = $('skillsGrid');
    for (var i = 0; i < E.SKILLS.length; i++) {
      var sk = E.SKILLS[i];
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'skill is-locked';
      b.dataset.skill = String(i);
      b.innerHTML =
        '<span class="skill__top">' +
          '<span class="skill__rune" aria-hidden="true">' + (SKILL_GLYPH[i] || '诀') + '</span>' +
          '<span class="skill__name">' + sk.name + '</span>' +
        '</span>' +
        '<span class="skill__status" data-status>' + sk.unlock_at + ' 转解锁</span>' +
        '<span class="skill__foot" aria-hidden="true">' +
          '<span class="skill__bar"><i data-bar></i></span>' +
          '<span class="skill__casts" data-casts title="累计施放">×0</span>' +
        '</span>';
      root.appendChild(b);
      skillRefs[i] = {
        root: b,
        status: b.querySelector('[data-status]'),
        bar: b.querySelector('[data-bar]'),
        casts: b.querySelector('[data-casts]')
      };
    }
  }

  /* ───────────────────────── 渲染：主循环 8fps 调用的全量视图更新 ───────────────────────── */
  function render() {
    if (!state) return;
    ensureMob();
    renderHud();
    renderEnemy();
    renderTracks();
    renderSkills();
    renderActions();
    renderSpeedControl();
    renderSide();
    $('tipBar').hidden = !!meta.tipDismissed;
  }

  function renderHud() {
    var info = readRealm();
    setText($('floorNum'), fmtInt(state.z));
    setText($('maxZone'), fmtInt(state.max_zone));
    setText($('goalZone'), fmtInt(info.goal));
    setText($('realmName'), realmLabel(info.name));
    setText($('goldNum'), fmt(state.gold));
    setText($('walletNum'), fmtInt(state.wallet));
    var stats = E.computeStats(state);
    setText($('powerNum'), fmt(stats.power));
    var tapNow = E.tapDamage(state);
    try {
      $('clickStage').setAttribute('aria-label',
        '试剑台：点按或回车，对当前妖兽造成约 ' + fmtTap(tapNow) + ' 点真实剑伤（1 + 5% × 每秒伤害 × 易伤）；击杀即得灵石并推进本层。');
    } catch (err) {}
    setText($('stageHint'), '点按试剑 · 每剑 ' + fmtTap(tapNow));

    // 心魔版境界：最高层只解锁挑战资格；击败心魔才晋升。进行中心魔战时，把这一条进度条切成心魔气血与剩余时间。
    var hi = info.heart || E.getHeartInfo(state);
    var pct = info.pct, realmText, realmTitle, realmAria;
    if (hi.active) {
      pct = hi.max_hp > 0 ? clamp(hi.hp / hi.max_hp * 100, 0, 100) : 0;
      realmText = '心魔战 · ' + hi.next_name + ' · 剩 ' + fmtSec(hi.remaining, 1) + ' 秒';
      realmTitle = '心魔试炼进行中：在限时 ' + fmtSec(hi.limit, 1) + ' 秒内击败「' + hi.next_name + '」心魔，即可晋入' +
        realmLabel(hi.next_name) + '。超时只记一次失败、退回主战斗，不扣任何资源；限时可被「光阴逆流」延长。';
      realmAria = '心魔试炼进行中，' + hi.next_name + '心魔气血 ' + fmt(hi.hp) + ' / ' + fmt(hi.max_hp) + '，剩余 ' + fmtSec(hi.remaining, 1) + ' 秒';
    } else if (!info.ascended && info.next) {
      if (info.next.unlocked) {
        pct = 100;
        realmText = '心魔已现 · 点「心魔」挑战' + info.next.name;
        realmTitle = '最高层已达 ' + fmtInt(info.next.needZone) + ' 层，解锁「' + info.next.name + '」心魔试炼。点底部「心魔」查看并由你亲手选择是否挑战；击败它才会晋入' +
          realmLabel(info.next.name) + '。境界只作称号与通关证明，不提供属性倍率。';
        realmAria = '已达心魔门槛，可挑战' + info.next.name + '心魔';
      } else {
        realmText = '距心魔门槛还差 ' + fmtInt(info.next.remaining) + ' 层 · ' + info.next.name;
        realmTitle = '下一境「' + info.next.name + '」：最高层达到 ' + fmtInt(info.next.needZone) + ' 层只解锁心魔挑战（当前最高 ' +
          fmtInt(info.maxZone) + ' 层，还差 ' + fmtInt(info.next.remaining) + ' 层）；击败心魔后才晋升。境界只作称号与通关证明，不提供属性倍率。';
        realmAria = '距' + info.next.name + '心魔门槛还差 ' + fmtInt(info.next.remaining) + ' 层';
      }
    } else {
      pct = 100;
      realmText = '已至飞升 · 最高 ' + fmtInt(info.maxZone) + ' 层';
      realmTitle = '已至飞升（' + fmtInt(info.goal) + ' 层）：飞升心魔已被击败，本世圆满。不会自动转世，仍可自行决定何时转世。';
      realmAria = '已至飞升，本世九重心魔已伏';
    }
    var bar = $('realmBar');
    setText($('realmText'), realmText);
    $('realmFill').style.width = pct.toFixed(1) + '%';
    bar.title = realmTitle;
    bar.setAttribute('aria-valuenow', String(Math.round(pct)));
    bar.setAttribute('aria-valuetext', realmAria);
    bar.classList.toggle('is-full', info.ascended);
    var row = $('realmRow');
    row.dataset.realm = info.name;
    row.dataset.nextRealm = info.next && !info.ascended ? info.next.name : '';
    row.dataset.layersToNext = String(info.next && !info.ascended ? info.next.remaining : 0);
    row.dataset.nextZone = String(info.next && !info.ascended ? info.next.needZone : info.goal);
    row.dataset.goalZone = String(info.goal);
    row.dataset.maxZone = String(info.maxZone);
    row.dataset.ascended = info.ascended ? 'true' : 'false';
    row.dataset.heartActive = hi.active ? 'true' : 'false';
    row.dataset.heartUnlocked = hi.unlocked ? 'true' : 'false';
    bar.classList.toggle('is-heart', !!hi.active);
    var badge = $('realmBadge');
    badge.dataset.realm = info.name;
    badge.classList.toggle('is-ascended', info.ascended);
    $('ascendFlag').hidden = !info.ascended;
    var maxChip = $('maxChip');
    if (maxChip) maxChip.title = '本世最高层 ' + fmtInt(state.max_zone) + ' / 飞升线 ' + fmtInt(info.goal) + ' 层';
    fitFloorRow();

    if (prev.realm !== null && prev.realm !== info.realm) {
      pulseClass($$('.realm-badge'), 'is-realm-up', 700);
    }
    prev.realm = info.realm;
    prev.ascended = info.ascended;

    if (prev.z !== null && prev.z !== state.z) {
      pulseClass($('floorNum'), 'is-pop', 520);
    }
    prev.z = state.z;
  }
  function $$(sel) { return document.querySelector(sel); }

  // v0.9：层数可到 5,000（5 个字符），大号数字 + 「层」右侧的空间会变窄。
  // 右上角「最高 N / 5,000 层」药丸默认绝对定位；若它会压住「层」字（或越出本行），
  // 就给 .hud__floor 加 is-docked，让药丸回到文档流同行居中（见 play.css），避免 5000 层时文字重叠。
  function fitFloorRow() {
    var row = $$('.hud__floor');
    var chip = $('maxChip');
    if (!row || !chip) return;
    var sides = row.querySelectorAll('.hud__floor-side');
    var unit = sides[sides.length - 1];
    if (!unit) return;
    row.classList.remove('is-docked');
    var u = unit.getBoundingClientRect(), c = chip.getBoundingClientRect(), r = row.getBoundingClientRect();
    // 预留 10px：数字 is-pop 放大 1.16 时也不会碰到药丸
    if (!(u.width && c.width && r.width) || u.right + 10 > c.left || c.right > r.right + 0.5) row.classList.add('is-docked');
  }

  function renderEnemy() {
    var beast = BEAST_MAP[meta.bag.currentId] || BEASTS[0];
    var hi = E.getHeartInfo(state);
    var heartOn = !!hi.active;
    var isBoss = heartOn || !!state.enemy_is_boss;
    var battle = $('battle');
    var enKind = $('enemyKind');
    battle.style.setProperty('--tone', beast.tone);
    battle.classList.toggle('is-boss', isBoss);
    battle.classList.toggle('is-heart', heartOn);
    enKind.textContent = heartOn ? '心魔试炼 · 暗红加冕' : (isBoss ? '妖王 · 暗红加冕' : '普通妖兽 · 本色');
    enKind.classList.toggle('chip--boss', isBoss);
    var mpz = (state.settings && state.settings.mobs_per_zone) || 10;
    setText($('slotChip'), heartOn ? '心魔副本 · 第 ' + hi.next_index + ' 重' : ('本层第 ' + (state.idx + 1) + ' / ' + mpz + ' 只'));
    setText($('enemyName'), heartOn ? ('心魔 · ' + hi.next_name) : (beast.name + (isBoss ? ' · 妖王' : '')));
    setText($('enemyTitle'), heartOn ? ('击败心魔，晋入' + realmLabel(hi.next_name)) : ((isBoss ? '暗红加冕 · ' : '') + beast.title));

    var artKey = beast.id + '|' + ((heartOn || state.enemy_is_boss) ? 'boss' : 'normal') + (heartOn ? '|heart' : '');
    var img = $('enemyArt');
    var wrap = $('enemyWrap');
    if (prev.artKey !== artKey) {
      img.src = ((heartOn || state.enemy_is_boss) ? 'assets/bosses/' : 'assets/bestiary/') + beast.id + '.svg';
      img.alt = heartOn ? (hi.next_name + '心魔 · 暗红加冕妖王形态') : (beast.name + (isBoss ? ' · 暗红加冕妖王形态' : ' · 本色形态正面像'));
      wrap.classList.remove('is-enter');
      void wrap.offsetWidth;
      wrap.classList.add('is-enter');
      prev.artKey = artKey;
    }

    // 敌人血条
    var maxHp = heartOn ? hi.max_hp : E.enemyMaxHp(state);
    var hp = heartOn ? clamp(hi.hp, 0, maxHp) : clamp(state.enemy_hp, 0, maxHp);
    var hpPct = maxHp > 0 ? hp / maxHp * 100 : 0;
    $('enemyHpFill').style.width = hpPct.toFixed(1) + '%';
    $('enemyHpBar').setAttribute('aria-valuenow', String(Math.round(hpPct)));
    $('enemyHpBar').setAttribute('aria-valuetext', fmt(Math.ceil(hp)) + ' / ' + fmt(Math.ceil(maxHp)));
    setText($('enemyHpText'), fmt(Math.ceil(hp)) + ' / ' + fmt(Math.ceil(maxHp)));

    // 本层进度 / 30 秒妖王倒计时（引擎 state.boss_elapsed、settings.boss_timer）
    var line = $('bossLine');
    var tag = $('bossTag');
    var fill = $('bossTimeFill');
    var timerBase = (state.settings && state.settings.boss_timer) || 30;
    var bonus = state.boss_time_bonus || 0;
    if (heartOn) {
      var heartLimit = hi.limit;
      var heartRemain = Math.max(0, hi.remaining);
      line.classList.add('is-boss');
      line.classList.add('is-heart');
      tag.hidden = false;
      setText(tag, hi.time_bonus > 0 ? '心魔试炼 · 逆流加时' : '心魔试炼');
      $('bossText').innerHTML = '心魔限时 <b>' + fmtSec(heartRemain, 1) + ' 秒</b> / ' + fmtSec(heartLimit, heartLimit % 1 ? 1 : 0) + ' 秒 · 击败后晋入' + realmLabel(hi.next_name);
      fill.style.width = clamp(heartRemain / Math.max(1, heartLimit) * 100, 0, 100).toFixed(1) + '%';
      line.setAttribute('aria-label', '心魔试炼限时 ' + fmtSec(heartLimit, 1) + ' 秒，剩余 ' + fmtSec(heartRemain, 1) + ' 秒');
      line.setAttribute('role', 'timer');
    } else if (isBoss) {
      var limit = timerBase + bonus;
      var remain = Math.max(0, limit - (state.boss_elapsed || 0));
      line.classList.remove('is-heart');
      line.classList.add('is-boss');
      tag.hidden = false;
      setText(tag, bonus > 0 ? '妖王降世 · 逆流加时' : '妖王降世');
      $('bossText').innerHTML = '限时 <b>' + fmtSec(remain, 1) + ' 秒</b> / ' + fmtSec(limit, bonus > 0 ? 1 : 0) + ' 秒' +
        (bonus > 0 ? ' · 加时 +' + fmtSec(bonus, 1) + 's' : '');
      fill.style.width = clamp(remain / Math.max(1, limit) * 100, 0, 100).toFixed(1) + '%';
      line.setAttribute('aria-label', '妖王限时 ' + fmtSec(limit, 0) + ' 秒，剩余 ' + fmtSec(remain, 1) + ' 秒');
      line.setAttribute('role', 'timer');
    } else {
      var left = Math.max(0, mpz - (state.idx + 1));
      line.classList.remove('is-boss');
      line.classList.remove('is-heart');
      tag.hidden = true;
      $('bossText').textContent = left > 0
        ? '本层进度 ' + (state.idx + 1) + ' / ' + mpz + ' · 距妖王还有 ' + left + ' 只'
        : '妖王降至 · 限时 ' + timerBase + ' 秒';
      fill.style.width = '0%';
      line.setAttribute('aria-label', '本层进度 ' + (state.idx + 1) + ' / ' + mpz);
      line.removeAttribute('role');
      line.removeAttribute('aria-live');
    }

  }

  function renderTracks() {
    if (!chainRefs || !state) return;
    var ci;
    try { ci = E.getChainInfo(state); } catch (err) { return; }
    var card = chainRefs.card;
    var cur = ci.current;
    if (!cur) return;
    var unlockLv = ci.unlock_level || 10;
    var count = ci.count || cur.count || 100;
    var isLast = cur.index === count - 1;
    setText(chainRefs.meta, '已学 ' + ci.learned_skills + '/' + count + ' 式 · 总 ' + fmtInt(ci.total_levels) + ' 级 · 前沿第 ' + (ci.frontier + 1) + ' 式 Lv.' + cur.level);
    chainRefs.meta.title = '共 ' + count + ' 式，每式等级无上限，越升越贵；前一式达到 ' + unlockLv + ' 级才解锁下一式（前沿式' +
      (isLast ? '已是末式' : ' Lv.' + cur.level + ' → 再升 ' + Math.max(0, unlockLv - cur.level) + ' 级解锁第 ' + (cur.index + 2) + ' 式') +
      '）；已解锁的任意式都能在「百式总览」里回头单独买；每级只加攻击或攻速；转世清零。';
    var cost = Math.ceil(cur.next_cost - 1e-9);
    var gap = Math.max(0, Math.ceil(cur.next_cost - state.gold));
    var step = cur.current_mult > 0 ? cur.next_mult / cur.current_mult : 1;
    var stepPct = Math.round((step - 1) * 1000) / 10;
    card.className = 'chain-card chain-card--' + cur.stat + (cur.affordable ? '' : ' is-off');
    setText(chainRefs.glyph, CHAIN_STAT_GLYPH[cur.stat] || '诀');
    setText(chainRefs.name, cur.name);
    setText(chainRefs.idx, '前沿 · 第 ' + (cur.index + 1) + ' / ' + count + ' 式');
    setText(chainRefs.lv, String(cur.level));
    setText(chainRefs.statName, cur.stat_name);
    setText(chainRefs.mult, '×' + fmtMult(cur.current_mult));
    setText(chainRefs.per, '下阶 +' + trimZero(String(stepPct)) + '%');
    var nextHtml = '下一级 ' + cur.stat_name + ' → <b>×' + fmtMult(cur.next_mult) + '</b>';
    if (chainRefs.nextHTML !== nextHtml) {
      chainRefs.next.innerHTML = nextHtml;
      chainRefs.nextHTML = nextHtml;
    }
    chainRefs.fill.style.width = (isLast ? 100 : clamp(cur.level / unlockLv * 100, 0, 100)).toFixed(1) + '%';
    setText(chainRefs.cost, fmt(cost));
    setText(chainRefs.state, cur.affordable ? '点此买 1 级' : '灵石不足 · 还差 ' + fmt(gap));
    card.dataset.affordable = cur.affordable ? '1' : '0';
    card.dataset.level = String(cur.level);
    card.dataset.index = String(cur.index);
    card.dataset.stat = cur.stat;
    card.dataset.unlockLevel = String(unlockLv);
    card.setAttribute('aria-disabled', cur.affordable ? 'false' : 'true');
    card.setAttribute('aria-label',
      cur.name + '，前沿第 ' + (cur.index + 1) + ' / ' + count + ' 式，Lv.' + cur.level + '（无等级上限）。' +
      '当前' + cur.stat_name + ' ×' + fmtMult(cur.current_mult) + '（下阶 +' + trimZero(String(stepPct)) + '%）。' +
      '下一级需 ' + fmt(cost) + ' 灵石，' + cur.stat_name + ' → ×' + fmtMult(cur.next_mult) + '。' +
      (isLast ? '' : '升至 Lv.' + unlockLv + ' 解锁第 ' + (cur.index + 2) + ' 式。') +
      (cur.affordable ? '点击购买下一级。' : '灵石不足，还差 ' + fmt(gap) + ' 灵石；点击查看差额。'));
    if (prev.chainLevel !== null && (cur.level > prev.chainLevel || cur.index > prev.chainIndex)) {
      // 新买的一级（手动或引擎自动）→ 轻弹一下；前沿跨式（解锁下一式）时也弹。
      pulseClass(card, 'is-buy', 560);
    }
    prev.chainLevel = cur.level;
    prev.chainIndex = cur.index;
    // 新手引导：还没学过任何一式（引灵剑式 Lv.0）时，在技能链脚下明说「先点试剑、击败 3 只、学引灵剑式才有自动攻击」。
    var starter = ci.total_levels === 0 && ci.learned_skills === 0;
    if (chainRefs.onboard) chainRefs.onboard.hidden = !starter;
    if (chainRefs.meta) chainRefs.meta.hidden = starter;
  }

  function renderSkills() {
    var infos = E.getSkills(state);
    var unlocked = 0, totalCasts = 0;
    var autoSkillOn = !(state.settings && state.settings.auto_skill === false);
    var autoBtn = $('autoSkillBtn');
    if (autoBtn) {
      autoBtn.classList.toggle('is-on', autoSkillOn);
      autoBtn.classList.toggle('is-off', !autoSkillOn);
      autoBtn.setAttribute('aria-pressed', autoSkillOn ? 'true' : 'false');
      autoBtn.textContent = autoSkillOn ? '自动施放 · 开' : '自动施放 · 关';
      autoBtn.setAttribute('aria-label', '八神通自动施放：' + (autoSkillOn ? '已开启，点击关闭' : '已关闭，点击开启'));
      autoBtn.title = autoSkillOn ? '八神通自动施放已开启；点击关闭' : '八神通自动施放已关闭；点击开启';
    }
    for (var i = 0; i < infos.length; i++) {
      var info = infos[i];
      var ref = skillRefs[i];
      if (!ref) continue;
      var cls = '';
      var status = '';
      var barW = 0;
      var casts = info.casts || 0;
      if (!info.unlocked) {
        cls = 'is-locked';
        status = info.unlock_at + ' 转解锁';
      } else {
        unlocked++;
        totalCasts += casts;
        if (info.active && info.duration > 0) {
          cls = 'is-active';
          var left = Math.max(0, info.active_until - state.t);
          status = '生效 ' + fmtSec(left, 1) + 's';
          barW = clamp(left / info.duration * 100, 0, 100);
        } else if (info.remaining != null && info.remaining > 0.05 && info.cooldown > 0) {
          cls = 'is-cooling';
          status = '冷却 ' + fmtSec(info.remaining, 1) + 's';
          barW = clamp((1 - info.remaining / info.cooldown) * 100, 0, 100);
        } else {
          cls = 'is-ready';
          status = info.condition && info.condition !== 'always' ? '就绪 · 待触发' : '就绪';
          barW = info.cooldown > 0 ? 100 : 0;
        }
      }
      var root = ref.root;
      root.className = 'skill ' + cls;
      root.dataset.state = cls.replace('is-', '');
      root.dataset.tier = info.unlocked ? String(info.tier) : '0';
      root.dataset.casts = String(casts);
      setText(ref.status, status);
      ref.bar.style.width = barW.toFixed(1) + '%';
      setText(ref.casts, '×' + (casts < 10000 ? fmtInt(casts) : fmt(casts)));
      var aria = !info.unlocked
        ? info.name + '，未解锁，需完成 ' + info.unlock_at + ' 次转世。'
        : info.name + '，' + info.tier_name + '，' + status + '，冷却 ' + fmtSec(info.cooldown, 1) + ' 秒，累计施放 ' + fmtInt(casts) + ' 次。' +
          (info.upgrade_cost != null ? '下一阶需 ' + info.upgrade_cost + ' 道果。' : '已圆满。') + ' 点击查看说明（自动施放开关在「八神通」标题旁）。';
      root.setAttribute('aria-label', aria);
    }
    $('skillsMeta').textContent = '已解锁 ' + unlocked + '/' + E.SKILLS.length + ' · 累计施放 ' + fmtInt(totalCasts);
  }

  function renderActions() {
    var q = E.prestigeQuote(state);
    var canAuto = autoAllowed();
    var canPrestige = prestigeAllowed();
    var canFruit = fruitAllowed();
    if (state.settings) state.settings.auto_buy = canAuto ? !!state.settings.auto_buy : false;

    /* 转世：#1 位；100 层前禁用，显示距门限的最高层进度 */
    var pBtn = $('btnPrestige');
    setText($('prestigeSub'), canPrestige ? ('+' + fmt(q.fruit) + ' 道果') : (gatePrestigeZone() + '层解锁 · 最高 ' + fmtInt(state.max_zone) + '/' + gatePrestigeZone()));
    pBtn.disabled = !canPrestige;
    pBtn.setAttribute('aria-disabled', canPrestige ? 'false' : 'true');
    pBtn.classList.toggle('is-locked', !canPrestige);
    pBtn.title = canPrestige
      ? '转世：按最高 ' + fmtInt(state.max_zone) + ' 层结算，得 +' + fmt(q.fruit) + ' 道果；进入后仍需二次确认，道果不会自动花用。'
      : '转世尚未开放：最高层达到 ' + gatePrestigeZone() + ' 层后解锁（当前最高 ' + fmtInt(state.max_zone) + ' 层）。';
    pBtn.setAttribute('aria-label', canPrestige
      ? '转世，已解锁，按最高层可得 ' + fmt(q.fruit) + ' 道果。点击查看转世确认。'
      : '转世，未解锁，需最高层达到 ' + gatePrestigeZone() + ' 层。当前最高 ' + fmtInt(state.max_zone) + ' 层。');

    /* 道果阁：#2 位；首次转世前禁用 */
    var fBtn = $('btnFruit');
    setText($('fruitSub'), canFruit ? ('道果 ' + fmtInt(state.wallet)) : '首次转世后开启');
    fBtn.disabled = !canFruit;
    fBtn.setAttribute('aria-disabled', canFruit ? 'false' : 'true');
    fBtn.classList.toggle('is-locked', !canFruit);
    fBtn.title = canFruit
      ? '道果阁：用道果亲手选择先天道体、已解锁神通升阶或离线效率；当前余额 ' + fmtInt(state.wallet) + ' 果。'
      : '道果阁尚未开启：完成首次转世后开放（当前已历 ' + fmtInt(state.prestige_count) + ' 转）。';
    fBtn.setAttribute('aria-label', canFruit
      ? '道果阁，已开启，当前道果 ' + fmtInt(state.wallet) + '。点击进入手动分配。'
      : '道果阁，未开启，完成首次转世后开放。');

    /* 自动：#3 位；30 层后开放但初始关闭，必须手点开启 */
    var autoOn = canAuto && !!(state.settings && state.settings.auto_buy);
    setText($('autoTitle'), !canAuto ? '自动 · 未解锁' : (autoOn ? '自动 · 开' : '自动 · 关'));
    setText($('autoSub'), !canAuto ? ('第' + gateAutoZone() + '层开启') : (autoOn ? '按收益自动买' : '已关 · 手动买'));
    var autoBtn = $('btnAuto');
    autoBtn.disabled = !canAuto;
    autoBtn.setAttribute('aria-disabled', canAuto ? 'false' : 'true');
    autoBtn.classList.toggle('is-locked', !canAuto);
    autoBtn.classList.toggle('is-on', autoOn);
    autoBtn.setAttribute('aria-pressed', autoOn ? 'true' : 'false');
    autoBtn.title = !canAuto
      ? '自动购买尚未解锁：最高层达到 ' + gateAutoZone() + ' 层后开放（当前最高 ' + fmtInt(state.max_zone) + ' 层）。'
      : (autoOn ? '自动购买已开启：引擎按收益自动购买；点击关闭，改为手动购买。' : '自动购买已关闭：点击开启，由引擎按收益自动购买已解锁的技能。');
    autoBtn.setAttribute('aria-label', !canAuto
      ? '自动购买百技能链：未解锁。最高层达到 ' + gateAutoZone() + ' 层后可开启，当前最高 ' + fmtInt(state.max_zone) + ' 层。'
      : (autoOn
        ? '自动购买百技能链：已开启。引擎按收益在已解锁式中择一购买，或攒灵石把前沿式升到 10 级以整包解锁下一式。点击关闭，改为手动购买。'
        : '自动购买百技能链：已关闭。点击开启，由引擎按收益自动购买已解锁的技能，并攒灵石解锁前沿式。'));

    /* 心魔：#4 位；最高层达标只解锁挑战资格，玩家点「心魔」亲手选择是否开战 */
    var hi = E.getHeartInfo(state);
    var hb = $('btnHeart');
    var heartReady = hi.unlocked && !hi.done && !hi.active;
    var heartSubText, heartTitleText, heartAriaText;
    if (hi.active) {
      heartTitleText = '心魔 · 激战中';
      heartSubText = hi.next_name + ' · 剩 ' + fmtSec(hi.remaining, 1) + ' 秒';
      heartAriaText = '心魔试炼进行中，' + hi.next_name + '心魔，剩余 ' + fmtSec(hi.remaining, 1) + ' 秒。点击查看并选择继续或暂退。';
    } else if (hi.done) {
      heartTitleText = '心魔 · 已圆满';
      heartSubText = '九重已过 · 已至飞升';
      heartAriaText = '心魔试炼已全部通过，已至飞升。';
    } else if (heartReady) {
      heartTitleText = '心魔 · 可战';
      heartSubText = hi.next_name + ' · 点击挑战';
      heartAriaText = '心魔试炼已开启：可挑战' + hi.next_name + '心魔，击败后晋入' + realmLabel(hi.next_name) + '。由你选择是否开战。';
    } else {
      heartTitleText = '心魔 · 未启';
      heartSubText = hi.need_zone + '层开启 · 最高 ' + fmtInt(state.max_zone) + '/' + hi.need_zone;
      heartAriaText = '心魔试炼未开启：最高层达到 ' + hi.need_zone + ' 层后开放。当前最高 ' + fmtInt(state.max_zone) + ' 层。';
    }
    if (hb) {
      setText($('heartTitle'), heartTitleText);
      setText($('heartSub'), heartSubText);
      var heartClickable = hi.active || heartReady;
      hb.disabled = !heartClickable;
      hb.classList.toggle('is-locked', !heartClickable);
      hb.classList.toggle('is-on', !!hi.active);
      hb.setAttribute('aria-disabled', heartClickable ? 'false' : 'true');
      hb.setAttribute('aria-label', heartAriaText);
      hb.title = heartAriaText;
    }
    if (prev.heartReady === false && heartReady && !prev.heartActive && modalMode !== 'heart') {
      toast('最高层达 ' + hi.need_zone + ' 层：心魔试炼已开启，点底部「心魔」由你亲手挑战；击败后晋入' + realmLabel(hi.next_name) + '。', 'good');
    }
    prev.heartReady = heartReady;
    prev.heartActive = !!hi.active;

    // 跨过门限的那一刻给一声提示（只提示，绝不替玩家打开自动购买）
    if (prev.autoAllowed === false && canAuto) toast('最高层达 ' + gateAutoZone() + ' 层：自动购买已解锁。是否开启由你决定，点底部「自动」即可。', 'good');
    if (prev.prestigeAllowed === false && canPrestige) toast('最高层达 ' + gatePrestigeZone() + ' 层：转世已解锁，可点底部「转世」查看结算。', 'good');
    if (prev.fruitAllowed === false && canFruit) toast('首次转世完成：道果阁已开启，道果可在阁中由你亲手分配。', 'good');
    prev.autoAllowed = canAuto;
    prev.prestigeAllowed = canPrestige;
    prev.fruitAllowed = canFruit;
  }
  function renderSpeedControl() {
    if (!state) return;
    var allowed = maxSpeedAllowed();
    var selected = (meta.speed === 2 || meta.speed === 3) ? meta.speed : 1;
    if (selected > allowed) selected = allowed;
    meta.speed = selected;
    for (var m = 1; m <= 3; m++) {
      var b = $('speedBtn' + m);
      if (!b) continue;
      var ok = m <= allowed;
      var cur = m === selected;
      b.classList.toggle('is-active', cur);
      b.classList.toggle('is-locked', !ok);
      b.setAttribute('aria-pressed', cur ? 'true' : 'false');
      b.setAttribute('aria-disabled', ok ? 'false' : 'true');
      b.title = m === 1
        ? '战斗倍速 ×1（常开）'
        : (!ok ? '战斗倍速 ×' + m + '：最高层达到 ' + speedGate(m) + ' 层后解锁（当前最高 ' + fmtInt(state.max_zone) + ' 层）'
          : '战斗倍速 ×' + m + '：已解锁' + (cur ? '，当前选中' : ''));
      b.setAttribute('aria-label', m === 1 ? '1 倍速' : (ok ? m + ' 倍速，已解锁' + (cur ? '，当前选中' : '') : m + ' 倍速，未解锁，需最高层达到 ' + speedGate(m) + ' 层'));
    }
    if (prev.speed2Allowed === false && allowed >= 2) toast('最高层达 10 层：2 倍速已解锁，点右上角「2×」切换。', 'good');
    if (prev.speed3Allowed === false && allowed >= 3) toast('最高层达 50 层：3 倍速已解锁，点右上角「3×」切换。', 'good');
    prev.speed2Allowed = allowed >= 2;
    prev.speed3Allowed = allowed >= 3;
  }
  function setSpeed(mult) {
    if (!state) return;
    if (mult !== 1 && mult !== 2 && mult !== 3) return;
    if (!speedAllowed(mult)) {
      toast((mult === 2 ? '2 倍速' : '3 倍速') + '尚未解锁：最高层达到 ' + speedGate(mult) + ' 层后开启（当前最高 ' + fmtInt(state.max_zone) + ' 层）。', 'warn', true);
      return;
    }
    if (currentSpeed() === mult) return;
    meta.speed = mult;
    lastFrame = performance.now();
    renderSpeedControl();
    saveGame('speed');
    toast(mult === 1 ? '战斗倍速已设为 ×1。' : '战斗倍速已设为 ×' + mult + '：战斗、神通冷却与自动购买都按 ' + mult + ' 倍速推进。', 'good', true);
  }
  function toggleAutoSkill() {
    if (!state) return;
    var wasOn = !!(state.settings && state.settings.auto_skill === true);
    if (!state.settings) state.settings = {};
    state.settings.auto_skill = !wasOn;
    render();
    saveGame('auto-skill');
    toast(!wasOn ? '八神通自动施放已开启：已解锁的神通满足条件与冷却后会自动出手。' : '八神通自动施放已关闭：神通不再自动施放（已生效的增益持续到结束）。', !wasOn ? 'good' : '', true);
  }
  function renderSide() {
    var info = readRealm();
    var stats = E.computeStats(state);
    setText($('sideLife'), '第 ' + fmtInt(state.prestige_count) + ' 转');
    setText($('sideZone'), fmtInt(state.z));
    setText($('sideMax'), fmtInt(state.max_zone));
    setText($('sideRealm'), realmLabel(info.name));
    setText($('sideAscend'), info.ascended ? ('已飞升 · ' + fmtInt(info.goal) + ' 层') : (fmtInt(info.maxZone) + ' / ' + fmtInt(info.goal) + ' 层'));
    setText($('sidePower'), fmt(stats.power));
    setText($('sideTap'), fmtTap(E.tapDamage(state)));
    setText($('sideTime'), fmtClock(state.t));
    setText($('sideMult'), '×' + fmtMult(state.prestige_mult));
    setText($('sideWallet'), fmtInt(state.wallet));
    try {
      var ci = E.getChainInfo(state);
      setText($('sideLearned'), fmtInt(ci.learned_skills));
      setText($('sideCount'), String(ci.count));
    } catch (err) {}
  }

  /* ───────────────────────── 引擎事件 → 提示 / 特效（按 seq 消费，不重放） ───────────────────────── */
  var castTimer = 0;
  function afterStep() {
    if (!state) return;
    ensureMob();
    var events = [];
    try {
      events = E.recentEvents(state, { since: lastEventSeq, limit: 0 });
    } catch (err) {
      events = [];
    }
    var lastCast = null;
    for (var i = 0; i < events.length; i++) {
      var ev = events[i];
      if (ev.type === 'cast') {
        lastCast = ev;
      } else if (ev.type === 'heart_win') {
        toast('心魔伏诛 · 境界晋升为' + realmLabel(ev.name) + '！这是你亲手斩出来的境界；只作称号与通关证明，不提供属性倍率。', 'good', true);
        saveGame('heart-win');
      } else if (ev.type === 'heart_timeout') {
        toast('心魔试炼超时，未晋境。退回原战斗，不扣灵石、道果或层数；调强百技能链、开好神通后点「心魔」可再战。', 'warn', true);
        saveGame('heart-timeout');
      } else if (ev.type === 'boss_timeout') {
        toast('妖王限时耗尽！退回第 ' + fmtInt(state.z) + ' 层起点重打，同一只妖王不换。', 'warn');
      }
    }
    lastEventSeq = Math.max(lastEventSeq, state.event_seq || 0);
    if (lastCast) showCast(lastCast);
    return events;
  }

  /* ───────────────────────── 自动伤害：按真实扣血汇总，每 0.5 秒飘一次 ─────────────────────────
   * 引擎没有“普攻”事件，所以从 stepRun 前后的妖怪气血差 + kill 事件还原本轮挂机伤害。
   * 不增加引擎状态/事件，避免只为显示而改动被对拍锁死的战斗规则。 */
  function autoDamageFromStep(hpBefore, events, heartHpBefore) {
    if (!state || !events) return 0;
    // 心魔战：主战斗血量冻结，自动挂机伤害来自心魔自己的气血差。
    if (heartHpBefore !== undefined && heartHpBefore !== null) {
      for (var h = 0; h < events.length; h++) if (events[h].type === 'heart_timeout') return 0;
      if (state.heart && state.heart.active) {
        return Math.max(0, Number(heartHpBefore) - Math.max(0, Number(state.heart.hp) || 0));
      }
      return Math.max(0, Number(heartHpBefore) || 0); // 这一轮击败了心魔：显示到血尽为止的真实有效伤害
    }
    if (!(hpBefore > 0)) return 0;
    var kills = [];
    for (var i = 0; i < events.length; i++) {
      if (events[i].type === 'boss_timeout') return 0; // 超时重置满血会掩盖本帧真实扣血，宁可不飘
      if (events[i].type === 'kill') kills.push(events[i]);
    }
    if (!kills.length) {
      return Math.max(0, hpBefore - Math.max(0, Number(state.enemy_hp) || 0));
    }
    // 第一只怪的扣血就是入帧血量（它可能包含上一只剩余的溢出伤害）；
    // 同帧连续击杀时，从第二只起每只都是满血倒下；最后再计当前新怪已损失的血量。
    var dmg = hpBefore;
    for (var j = 1; j < kills.length; j++) {
      try { dmg += E.enemyMaxHp(state, kills[j].z, !!kills[j].boss); } catch (err) {}
    }
    try {
      var curMax = E.enemyMaxHp(state, state.z, state.enemy_is_boss);
      dmg += Math.max(0, curMax - Math.max(0, Number(state.enemy_hp) || 0));
    } catch (err) {}
    return dmg > 0 ? dmg : 0;
  }

  function spawnAutoDamage(amount) {
    var stage = $('clickStage');
    var layer = $('fxLayer');
    if (!stage || !layer) return;
    var rect = stage.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    var floater = document.createElement('span');
    floater.className = 'float-dmg float-dmg--auto';
    floater.textContent = '−' + fmt(amount);
    floater.style.left = (rect.width * (0.70 + Math.random() * 0.08)).toFixed(1) + 'px';
    floater.style.top = (rect.height * (0.36 + Math.random() * 0.14)).toFixed(1) + 'px';
    layer.appendChild(floater);
    setTimeout(function () { if (floater.parentNode) floater.parentNode.removeChild(floater); }, 950);
  }

  function accumulateAutoDamage(amount, now) {
    if (!state || !(amount > 0) || !isFinite(amount)) return;
    if (autoFx.owner !== state) {
      autoFx.owner = state;
      autoFx.pending = 0; autoFx.lastAt = 0; autoFx.total = 0; autoFx.shown = 0; autoFx.lastDamage = 0;
    }
    autoFx.pending += amount;
    autoFx.total += amount;
    autoFx.lastDamage = amount;
    // 新开局/重载/转世后的第一帧只开始计时，不飘“−0”。
    if (!autoFx.lastAt) { autoFx.lastAt = now; return; }
    if (now - autoFx.lastAt < AUTO_FX_INTERVAL_MS) return;
    if (autoFx.pending < 1) return;
    var shown = autoFx.pending;
    autoFx.pending = 0;
    autoFx.lastAt = now;
    autoFx.shown += shown;
    spawnAutoDamage(shown);
  }

  function castText(sk, ev) {
    var v = Number(ev.value) || 0;
    var kind = sk ? sk.kind : '';
    var dur = sk ? sk.duration : 0;
    switch (kind) {
      case 'atk_buff': return '攻击 ×' + fmtMult(v) + ' · ' + fmtSec(dur, 0) + ' 秒';
      case 'speed_buff': return '攻速 ×' + fmtMult(v) + ' · ' + fmtSec(dur, 0) + ' 秒';
      case 'nuke': return '剑落如星 · ' + fmtMult(v) + ' 倍每秒伤害';
      case 'vuln': return '令妖易伤 ×' + fmtMult(1 + v) + ' · ' + fmtSec(dur, 0) + ' 秒';
      case 'gold_burst': return '瞬得灵石 · 约 ' + fmtMult(v) + ' 只妖的基准掉落';
      case 'boss_time': return '妖王限时 +' + fmtSec(v, 1) + ' 秒';
      case 'gold_buff': return '灵石获取 ×' + fmtMult(v) + ' · ' + fmtSec(dur, 0) + ' 秒';
      case 'all_buff': return '攻击 · 攻速 ×' + fmtMult(v) + ' · ' + fmtSec(dur, 0) + ' 秒';
      default: return '';
    }
  }
  function showCast(ev) {
    var hit = skillById[ev.key];
    var sk = hit ? hit.info : (E.SKILLS[ev.skill] || null);
    var idx = hit ? hit.index : ev.skill;
    var flash = $('castFlash');
    flash.innerHTML = '<b>' + (sk ? sk.name : ev.name) + '</b><small>' + castText(sk, ev) + '</small>';
    flash.classList.add('is-on');
    clearTimeout(castTimer);
    castTimer = setTimeout(function () { flash.classList.remove('is-on'); }, 1400);
    if (skillRefs[idx]) pulseClass(skillRefs[idx].root, 'is-cast', 650);
    pulseClass($('enemyWrap'), 'is-hit', 220);
    pulseClass($('clickStage'), 'is-casting', 520);
  }

  /* ───────────────────────── Toast 队列（live region） ───────────────────────── */
  var toastQueue = [];
  var toastCurrent = null;
  var toastTimer = 0;
  function toast(text, tone, urgent) {
    var item = { text: text, tone: tone || '' };
    if (urgent) {
      toastQueue = [item];
      if (toastTimer) { clearTimeout(toastTimer); toastTimer = 0; }
      toastEl.classList.remove('is-show');
      toastCurrent = null;
      pumpToast();
      return;
    }
    toastQueue.push(item);
    if (toastQueue.length > 4) toastQueue.shift();
    if (!toastCurrent) pumpToast();
  }
  function pumpToast() {
    if (toastCurrent || !toastQueue.length) return;
    var item = toastQueue.shift();
    toastCurrent = item;
    toastEl.textContent = item.text;
    toastEl.dataset.tone = item.tone || '';
    toastEl.classList.remove('is-show');
    void toastEl.offsetWidth;
    toastEl.classList.add('is-show');
    var dur = Math.max(2400, Math.min(4400, 1400 + item.text.length * 48));
    toastTimer = setTimeout(function () {
      toastEl.classList.remove('is-show');
      toastTimer = setTimeout(function () {
        toastTimer = 0;
        toastCurrent = null;
        if (toastQueue.length) pumpToast();
      }, 240);
    }, dur);
  }

  /* ───────────────────────── 弹层系统 ───────────────────────── */
  function setModalHead(kicker, title, sub) {
    setText($('modalKicker'), kicker || '');
    setText($('modalTitle'), title || '');
    setText($('modalSub'), sub || '');
    $('modalSub').style.display = sub ? '' : 'none';
  }
  function openModal(mode, opts) {
    opts = opts || {};
    var wasOpen = !!modalMode;
    modalMode = mode;
    modal.dataset.mode = mode;
    if (!wasOpen) {
      var ae = document.activeElement;
      modalReturnFocus = (ae && ae !== document.body && !modal.contains(ae)) ? ae : null;
    }
    modal.hidden = false;
    document.body.classList.add('has-modal');
    renderModal(mode, opts);
    if (!opts.keepFocus) {
      var first = modal.querySelector('.sheet__actions .btn, .sheet__body .btn, .sheet__close');
      try { first && first.focus({ preventScroll: true }); } catch (e) { first && first.focus(); }
    }
  }
  function switchModal(mode, opts) {
    modalMode = mode;
    modal.dataset.mode = mode;
    renderModal(mode, opts || {});
  }
  function closeModal() {
    if (!modalMode) return;
    modal.hidden = true;
    modalMode = null;
    modal.dataset.mode = '';
    document.body.classList.remove('has-modal');
    var target = modalReturnFocus;
    modalReturnFocus = null;
    if (target && document.contains(target)) {
      try { target.focus({ preventScroll: true }); } catch (e) { target.focus(); }
    }
    lastFrame = performance.now();
    lastRender = 0;
    render();
  }
  function renderModal(mode, opts) {
    opts = opts || {};
    var c;
    if (mode === 'help') c = contentHelp();
    else if (mode === 'heart') c = contentHeart();
    else if (mode === 'chain') c = contentChain(opts);
    else if (mode === 'fruit') c = contentFruit(opts);
    else if (mode === 'prestige-confirm') c = contentPrestigeConfirm();
    else if (mode === 'prestige-result') c = contentPrestigeResult(prestigeResult);
    else if (mode === 'offline') c = contentOffline(lastOfflineReport);
    else if (mode === 'reset-confirm') c = contentResetConfirm();
    else c = contentHelp();
    setModalHead(c.kicker, c.title, c.sub);
    var oldScroll = modalBody.scrollTop;
    modalBody.innerHTML = c.body;
    modalActions.innerHTML = c.actions;
    modalBody.scrollTop = opts.keepScroll ? oldScroll : 0;
    if (opts.focusAfter) {
      var el = modal.querySelector(opts.focusAfter);
      if (el) { try { el.focus({ preventScroll: true }); } catch (e) { el.focus(); } }
    }
  }

  /* ───── 心魔副本：最高层只给挑战资格；玩家亲手开场、亲手退场；击败才晋境（不给灵石/道果） ───── */
  function contentHeart() {
    var hi = E.getHeartInfo(state);
    var timer = (state.settings && state.settings.boss_timer) || 30;
    var closeBtn = '<button class="btn btn--gold" id="modalPrimary" type="button" data-action="close">回去修行</button>';
    if (hi.done) {
      return {
        kicker: '心魔 · 九重尽破',
        title: '心魔已伏 · 本世圆满',
        sub: '九重心魔尽数伏诛，已至飞升。',
        body: '<div class="heart-hero heart-hero--done"><span class="heart-hero__seal" aria-hidden="true">破</span>' +
          '<small>练气 → 筑基 → 金丹 → 元婴 → 化神 → 炼虚 → 合体 → 大乘 → 渡劫 → 飞升</small>' +
          '<b>此世九重，皆是亲手斩过</b><p>境界只作称号与通关证明，不提供任何属性倍率。本世仍可继续推层或转世；转世后境界重新从练气期开始，心魔也要重新挑战。</p></div>' +
          '<p class="offline-foot">此页只是查看。心魔完成后不再需要也不可再战；去留由你决定。</p>',
        actions: closeBtn
      };
    }
    var nm = hi.next_name || '';
    var subName = realmLabel(nm);
    var zoneLine = hi.unlocked ? '已达门槛（最高 ' + fmtInt(state.max_zone) + ' / ' + fmtInt(hi.need_zone) + ' 层）' : '尚未达标（最高 ' + fmtInt(state.max_zone) + ' / ' + fmtInt(hi.need_zone) + ' 层）';
    var pct = hi.active && hi.max_hp > 0 ? clamp(hi.hp / hi.max_hp * 100, 0, 100) : 0;
    var hero = '<div class="heart-hero' + (hi.active ? ' is-active' : '') + '">' +
      '<span class="heart-hero__seal" aria-hidden="true">魇</span>' +
      '<small>心魔试炼 · 第 ' + hi.next_index + ' 重 · 晋入' + subName + '</small>' +
      '<b>' + (hi.active ? ('心魔 · ' + nm) : (hi.unlocked ? ('心魔已现 · 可战' + nm) : ('心魔未现 · 尚需登临 ' + fmtInt(hi.need_zone) + ' 层'))) + '</b>' +
      '<p>' + (hi.active
        ? '试炼进行中：主战斗与妖王计时已冻结，击败它便晋入' + subName + '；超时或暂退只回到原战斗，不扣层数、灵石或道果。'
        : (hi.unlocked
          ? '最高层已达门槛。是否挑战由你亲手选择：点下方开战后，心魔以暗红加冕妖王现世；心魔气血来自 ' + fmtInt(hi.need_zone) + ' 层妖王的血量。'
          : '通关最高层达标只解锁挑战资格，不会自动晋境。继续推层到 ' + fmtInt(hi.need_zone) + ' 层，再回来亲手挑战心魔。')) + '</p>' +
      '</div>';
    if (hi.active) {
      hero += '<div class="heart-meter"><div><small>心魔气血</small><b>' + fmt(hi.hp) + ' / ' + fmt(hi.max_hp) + '</b></div>' +
        '<div class="heart-bar" role="progressbar" aria-label="心魔气血" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + Math.round(pct) + '"><i style="width:' + pct.toFixed(1) + '%"></i></div>' +
        '<p>剩余 <b>' + fmtSec(hi.remaining, 1) + ' 秒</b> / 限时 ' + fmtSec(hi.limit, 1) + ' 秒' + (hi.time_bonus > 0 ? ' · 逆流加时 +' + fmtSec(hi.time_bonus, 1) + 's' : '') + '</p></div>';
    }
    hero += '<div class="result-grid">' +
      '<div><small>当前境界</small><b>' + realmLabel(hi.realm === 0 ? '练气' : (E.REALM_NAMES[hi.realm] || '')) + '</b><span>仍需你亲手斩过心魔</span></div>' +
      '<div><small>下一境界</small><b class="gold">' + subName + '</b><span>' + (hi.unlocked ? '挑战资格已解锁' : '还差 ' + fmtInt(hi.remaining_zones) + ' 层解锁') + '</span></div>' +
      '<div><small>心魔门槛</small><b>' + fmtInt(hi.need_zone) + ' 层</b><span>' + zoneLine + '</span></div>' +
      '<div><small>心魔气血 / 限时</small><b>' + fmt(hi.max_hp) + ' / ' + fmtSec(timer, 0) + ' 秒</b><span>与同层妖王同血同限时</span></div>' +
      '<div><small>本世试炼失败</small><b>' + fmtInt(hi.fails) + ' 次</b><span>超时不扣资源，可再战</span></div>' +
      '<div><small>通关奖励</small><b>境界晋升</b><span>不另给灵石或道果</span></div>' +
      '</div>';
    hero += '<div class="report-card" style="margin-bottom:8px"><h3>心魔试炼规则<small>由你亲手开战，绝不自动通过</small></h3><ul>' +
      '<li>心魔以你当前所在位置的暗红加冕妖王形态现世（立绘与名号随当前妖兽）。</li>' +
      '<li>开战后主战斗冻结；试炼限时与妖王同为 ' + fmtSec(timer, 0) + ' 秒，「光阴逆流」的加时也会加给心魔战。</li>' +
      '<li>击败即晋入' + subName + '，并继续原主战斗；不给灵石或道果，也不自动推进层数。</li>' +
      '<li>超时只记一次失败（不扣资源）并自动退出；也可主动「暂退试炼」，同样不扣层数。</li>' +
      '<li>离线或切到后台不会替你打心魔，也不会自动通关；回来后仍在原战斗。</li>' +
      '<li>转世后本世境界回到练气期，九重心魔须在新一世重新挑战；已获得的先天道体等不受影响。</li>' +
      '</ul></div>';
    var actions;
    if (hi.active) {
      actions = '<button class="btn btn--ghost" id="btnHeartRetreat" type="button" data-action="heart-retreat">暂退心魔</button>' +
        '<button class="btn btn--gold" id="modalPrimary" type="button" data-action="close">继续心魔战</button>';
    } else if (hi.unlocked) {
      actions = '<button class="btn btn--ghost" id="modalSecondary" type="button" data-action="close">再等等</button>' +
        '<button class="btn btn--gold" id="btnHeartStart" type="button" data-action="heart-start">挑战心魔 · ' + nm + '</button>';
    } else {
      actions = closeBtn;
    }
    return {
      kicker: hi.active ? '心魔 · 试炼中' : '心魔 · 试炼未启/可战',
      title: hi.active ? ('心魔试炼 · ' + subName) : (hi.unlocked ? ('斩心魔，登' + subName) : '心魔未现'),
      sub: hi.active ? '心魔气血归零便晋境。也可以暂退，主战斗会原样等你回来。'
        : (hi.unlocked ? '门槛已达，是否挑战由你亲手决定。' : '最高层到 ' + fmtInt(hi.need_zone) + ' 层解锁挑战资格；击败心魔才晋入' + subName + '。'),
      body: hero, actions: actions
    };
  }

  function contentHelp() {
    return {
      kicker: '手记 · 玩法与存档',
      title: '月下问剑 · 手记',
      sub: '挂机为骨，百技能链、试剑点伤、八神通、转世为用。慢慢看，不着急。',
      body:
        '<p class="help-lead">开局你只有手中的剑：点按试剑台（或聚焦后按回车）斩妖。先击败 3 只妖兽凑齐灵石，学会「引灵剑式」1 级后才会获得每秒伤害、自动攻击；在那之前战力为 0，只有你自己点出的每一剑 (1.00) 能伤敌。学会之后留在这一页，战斗会按当前倍速自动推进；离开再回来，由引擎结算离线收益。</p>' +
        '<ul class="help-list">' +
          '<li><b>百技能链 · 无限升级</b><span>共 100 式，每式等级无上限，越升越贵；前一式达到 10 级才解锁下一式。每一级只加攻击或攻速其中之一，用灵石购买。开局前 3 只妖兽各掉 5 灵石，共 15；「引灵剑式」第 1 级卖 13 灵石，点前沿技能牌买下它，才会开始自动攻击。主界面展示当前前沿式：点技能牌买 1 级，买不起会提示差额；「百式总览」里每个已解锁式都有自己的价签，可回头单独购买任意式。「自动」购买首世要到第 30 层才开放，完成首次转世后永久解锁；初始关闭，需你在底部亲手点开；开启后引擎按收益在已解锁式中择一购买，或攒灵石把前沿式升到 10 级以整包解锁下一式。转世后技能链清零，但「自动」是否开启会保留到下一世。</span></li>' +
          '<li><b>试剑台 · 点按真实伤敌</b><span>点按试剑台（或聚焦后按回车）会对当前妖兽造成真实剑伤：1 + 5% × 当前最终每秒伤害（含神通增益与易伤，不取整）。开局每秒伤害为 0，所以每剑正好 1.00；学会引灵剑式后随百技能链成长，侧栏「试剑点伤」与悬浮的伤害数字保留小数。伤害直接扣减妖血，击杀即得灵石并推进本层，界面会立刻换成新妖兽的名号、立绘与血量。点按无冷却、不耗灵石。</span></li>' +
          '<li><b>八神通 · 自动施放（默认关闭）</b><span>每完成一次转世解锁一尊：1 转剑开天门、2 转追星赶月……「八神通」标题旁的「自动施放」开关默认关闭，点一下开启。开启后满足条件与冷却就会自动出手，无需手动；关掉则不再自动施放（已生效的增益持续到结束）。四转「金刚裂甲」令妖易伤，五转「回灵诀」瞬得一笔灵石。点神通槽可看当前效果、冷却与累计施放。</span></li>' +
          '<li><b>战斗倍速 · 右上角</b><span>右上角可选 1× / 2× / 3×。1× 常开；首世最高层达到 10 层解锁 2×，达到 50 层解锁 3×；完成首次转世后 2× 与 3× 永久解锁，之后新一世开局就能用。倍速会同时加快战斗、神通冷却与自动购买的游戏进程；离线收益仍只按真实离开时间 × 离线效率结算，不乘倍速。转世后最高层清零，但首次转世后倍速不再重新上锁（境界只看最高层里程碑，倍速不会让境界提前晋升）。</span></li>' +
          '<li><b>每层十只 · 第十只妖王</b><span>普通与妖王从同一 15 只妖兽池按袋抽选，每层只抽一次；「袋」的进度随存档保存。妖王限时 30 秒（「光阴逆流」可加时）；超时记一次妖王超时，并从本层第 1 只重打，妖王不换。</span></li>' +
          '<li><b>境界 · 心魔试炼 · 5000 层飞升</b><span>最高层只解锁下一境的「心魔」挑战，不会自动晋境。九重心魔门槛：筑基（最高 30 层）→ 金丹（80）→ 元婴（150）→ 化神（250）→ 炼虚（400）→ 合体（600）→ 大乘（900）→ 渡劫（1300）→ 飞升（5000）。达标后点底部「心魔」亲手开战：心魔与你当前的暗红加冕妖王同血，同为 30 秒限时（「光阴逆流」可加时），击败即晋入下一境；超时记一次心魔失败并退回原战斗，不扣灵石、道果或层数；中途暂退不算失败。境界只作称号与通关证明，不提供属性倍率；真正让你变强的是百技能链、神通与道果阁。到达 5000 层后仍须亲手击败飞升心魔，才算本世圆满；不会自动转世。</span></li>' +
          '<li><b>转世 · 道果 · 道果阁</b><span>最高层达到 100 层后「转世」才开放（到达 5000 层飞升线也不会自动转世）；完成首次转世后「道果阁」才开放。转世按最高层结算先天道果并解锁下一尊神通；层数、灵石与百技能链归零，本世境界回到练气期，九重心魔须在新一世重新挑战（境界不带倍率）。道果不会自动花用，全部保留：进道果阁，由你亲手选择提升先天道体（全属性）、已解锁神通升阶或离线效率，每一项都要你自己决定。</span></li>' +
          '<li><b>离线与存档</b><span>进度每 6 秒及关键操作时写入本机浏览器。回到页面时调用引擎离线结算：真实离开时间 × 当前离线效率，12 小时封顶，并展示报告。离线期间不会替你打心魔，进行中的心魔试炼会先取消（不记失败），回到主战斗后再由你亲手重开。旧规则存档（v4 及更早、按挂机时长推演境界）不再兼容：原文会归档备份并自动重开新一世。心魔版更新前留下的同版旧档没有心魔战绩，本世境界回到练气期、其余层数与资源保留。本轮装备暂隐，不提供加成。</span></li>' +
        '</ul>' +
        '<div class="danger-zone"><div><b>重置存档（重新开始）</b><p>清空本机这份存档，回到第 1 层、0 转的新一世；不可撤销。</p></div>' +
        '<button class="btn btn--danger btn--sm" id="btnResetRequest" type="button" data-action="reset-request">重置存档</button></div>',
      actions: '<button class="btn btn--gold" id="modalPrimary" type="button" data-action="close">回去修行</button>'
    };
  }

  /* ───── 百技能链总览：100 式全部可查；每个已解锁式都有独立价签，可单独买 ───── */
  function contentChain(opts) {
    opts = opts || {};
    var ci;
    try { ci = E.getChainInfo(state); } catch (err) { return contentHelp(); }
    var cur = ci.current;
    var unlockLv = ci.unlock_level || 10;
    var body = '<div class="chain-sum">' +
      '<div><small>总级数</small><b>' + fmtInt(ci.total_levels) + '</b></div>' +
      '<div><small>已学</small><b>' + fmtInt(ci.learned_skills) + '<span> / ' + ci.count + ' 式</span></b></div>' +
      '<div><small>前沿式</small><b class="gold">' + (ci.frontier + 1) + '<span> / ' + ci.count + ' 式 · Lv.' + (cur ? cur.level : 0) + '</span></b></div>' +
      '<div><small>已解锁</small><b>' + fmtInt(ci.unlocked_count) + '<span> / ' + ci.count + ' 式</span></b></div>' +
      '</div>';
    body += '<p class="modal-lead">当前前沿：<b>第 ' + (cur ? (cur.index + 1) + ' 式 · ' + cur.name + '（Lv.' + cur.level + '，无上限）' : '—') +
      '</b>。每式等级无上限、越升越贵；每级只加攻击或攻速。前一式达到 ' + unlockLv + ' 级才解锁下一式，解锁后随时能回头买任意已解锁式；转世清零。</p>';
    body += '<div class="chain-legend" aria-hidden="true">' +
      '<span><i class="chain-legend__swatch chain-legend__swatch--current"></i>前沿式</span>' +
      '<span><i class="chain-legend__swatch chain-legend__swatch--unlocked"></i>已解锁 · 可买</span>' +
      '<span><i class="chain-legend__swatch chain-legend__swatch--locked"></i>未解锁</span>' +
      '</div>';
    body += '<ol class="chain-roster" aria-label="百技能链全部 ' + ci.count + ' 式">';
    ci.roster.forEach(function (r, i) {
      var cls = r.is_frontier ? 'is-frontier' : (r.unlocked ? 'is-unlocked' : 'is-locked');
      var tag = r.is_frontier ? '前沿' : (r.unlocked ? (r.level > 0 ? '已学' : '已解锁') : '未解锁');
      var html = '<li class="crow ' + cls + (i > 0 && i % 10 === 0 ? ' is-decade' : '') + '" data-chain-index="' + i + '" data-level="' + r.level + '" data-state="' + cls.slice(3) + '"' +
        (r.is_frontier ? ' aria-current="true"' : '') + '>' +
        '<span class="crow__no">' + ('00' + (i + 1)).slice(-3) + '</span>' +
        '<span class="crow__name">' + r.name + '</span>' +
        '<span class="crow__stat crow__stat--' + r.stat + '">' + r.stat_name + '</span>' +
        '<span class="crow__lv">Lv.<b>' + r.level + '</b></span>' +
        '<span class="crow__tag">' + tag + '</span>';
      if (r.unlocked) {
        var cost = Math.ceil(r.next_cost - 1e-9);
        var gap = Math.max(0, Math.ceil(r.next_cost - state.gold));
        var stepPct = r.current_mult > 0 ? Math.round((r.next_mult / r.current_mult - 1) * 1000) / 10 : 0;
        html += '<span class="crow__next">下阶倍率 <b>×' + fmtMult(r.next_mult / r.current_mult) + '</b><i>每级 +' + trimZero(String(stepPct)) + '% · 当前 ×' + fmtMult(r.current_mult) + ' → 下阶后 ×' + fmtMult(r.next_mult) + '</i></span>' +
          '<button class="crow__buy' + (r.affordable ? '' : ' is-short') + '" type="button" data-fa="chain" data-index="' + i + '" data-cost="' + cost + '" data-affordable="' + (r.affordable ? '1' : '0') + '" aria-label="' +
          '购买第 ' + (i + 1) + ' 式「' + r.name + '」下一级 Lv.' + r.next_level + '，需 ' + cost + ' 灵石' + (r.affordable ? '。' : '；当前灵石不足，还差 ' + gap + '。') + '">' +
          '<i class="coin coin--sm" aria-hidden="true"></i><b>' + fmt(cost) + '</b><span>' + (r.affordable ? '灵石' : '差 ' + fmt(gap)) + '</span></button>';
      } else {
        var prevSk = ci.roster[i - 1];
        html += '<span class="crow__next crow__next--locked">锁 · 需第 ' + i + ' 式「' + (prevSk ? prevSk.name : '') + '」达到 ' + unlockLv + ' 级（现 Lv.' + (prevSk ? prevSk.level : 0) + '）</span>';
      }
      html += '</li>';
      body += html;
    });
    body += '</ol>';
    var actions = '';
    if (cur) {
      var cost = Math.ceil(cur.next_cost - 1e-9);
      var gap = Math.max(0, Math.ceil(cur.next_cost - state.gold));
      actions += '<button class="btn btn--gold" id="chainBuyBtn" type="button" data-fa="chain">' +
        (cur.affordable ? '买前沿式 · ' + fmt(cost) + ' 灵石' : '灵石不足 · 还差 ' + fmt(gap)) + '</button>';
    }
    actions += '<button class="btn btn--ghost" id="modalSecondary" type="button" data-action="close">收起总览</button>';
    return {
      kicker: '百技能链 · 百式总览',
      title: '百式问剑 · 技能链',
      sub: '100 式线性修行：每式等级无上限，前一式达到 ' + unlockLv + ' 级才开下一式；解锁后可随时回头买任意式；每级只加攻击或攻速；转世清零。',
      body: body,
      actions: actions
    };
  }

  function contentResetConfirm() {
    var q = E.prestigeQuote(state);
    return {
      kicker: '危险操作 · 重置存档',
      title: '确认重置存档？',
      sub: '这会删除本机浏览器里的全部进度，并立即开始新一世。请再确认一次。',
      body:
        '<div class="prestige-quote"><small>将被清空</small><b class="gold">' + fmtInt(q.prestige_count_before) + ' 转</b><span>·</span><b>' + fmtInt(state.wallet) + ' 道果</b><span>·</span><b>' + fmtInt(q.max_zone) + ' 层</b></div>' +
        '<p class="modal-lead">清空后：转世次数、先天道体等级、全部神通与阶数、道果余额、离线效率档位，以及本世的百技能链、灵石、境界与随机妖兽袋，都会回到全新状态。此操作<strong>不可撤销</strong>。</p>' +
        '<p class="autospend-note">若只是想换一世重新修行，请关闭此窗口后使用<strong>「转世」</strong>——转世会保留道果、道体、神通与离线档位。</p>',
      actions:
        '<button class="btn btn--ghost" id="modalSecondary" type="button" data-action="help-back">取消</button>' +
        '<button class="btn btn--danger" id="btnResetConfirm" type="button" data-action="reset-confirm">确认清空并重新开始</button>'
    };
  }

  /* ───── 道果阁：真实 state 的三种手动出口（先天道体 / 已解锁神通升阶 / 离线效率） ───── */
  function describeValue(info, value) {
    var v = Number(value);
    if (!isFinite(v)) v = 0;
    switch (info.kind) {
      case 'atk_buff': return '攻击 ×' + fmtMult(v) + '（' + fmtSec(info.duration, 0) + ' 秒）';
      case 'speed_buff': return '攻速 ×' + fmtMult(v) + '（' + fmtSec(info.duration, 0) + ' 秒）';
      case 'nuke': return '造成 ' + fmtMult(v) + ' 倍每秒伤害';
      case 'vuln': return '令妖易伤 ×' + fmtMult(1 + v) + '（' + fmtSec(info.duration, 0) + ' 秒）';
      case 'gold_burst': return '立即获得约 ' + fmtMult(v) + ' 只妖的基准灵石（受聚宝诀加成）';
      case 'boss_time': return '妖王限时 +' + fmtSec(v, 1) + ' 秒';
      case 'gold_buff': return '灵石获取 ×' + fmtMult(v) + '（' + fmtSec(info.duration, 0) + ' 秒）';
      case 'all_buff': return '攻击·攻速 ×' + fmtMult(v) + '（' + fmtSec(info.duration, 0) + ' 秒）';
      default: return '';
    }
  }
  function conditionLabel(c) {
    if (c === 'boss') return '妖王战';
    return '常驻';
  }
  function contentFruit(opts) {
    var s = state;
    var wallet = s.wallet || 0;
    var sk = E.getSkills(s);
    var unlockedCount = sk.filter(function (x) { return x.unlocked; }).length;
    var nextDaoLevel = (s.dao_level || 0) + 1;
    var daoCost = E.daoCost(nextDaoLevel);
    var canDao = wallet >= daoCost;
    var nextMult = Math.pow(E.DAO_MULT, nextDaoLevel);
    var offLv = s.offline_level || 0;
    var offMax = E.OFFLINE_RATES.length - 1;
    var offRate = E.OFFLINE_RATES[offLv];
    var offNextCost = offLv < E.OFFLINE_COSTS.length ? E.OFFLINE_COSTS[offLv] : null;
    var offNextRate = offLv < offMax ? E.OFFLINE_RATES[offLv + 1] : null;
    var canOff = offNextCost !== null && wallet >= offNextCost;

    var html = '<div class="fruit">';
    html += '<div class="fruit__ledger">' +
      '<div><small>道果余额</small><b id="fruitWallet">' + fmtInt(wallet) + '</b><span>转世 / 最高层获得</span></div>' +
      '<div><small>先天道体</small><b>Lv.' + fmtInt(s.dao_level) + '</b><span>全属性 ×' + fmtMult(s.prestige_mult) + '</span></div>' +
      '<div><small>已解锁神通</small><b>' + unlockedCount + ' / ' + E.SKILLS.length + '</b><span>已历 ' + fmtInt(s.prestige_count) + ' 转</span></div>' +
      '</div>';

    if (lastFruitNotice) {
      html += '<p class="autospend-note" id="fruitNotice" role="status">' + lastFruitNotice + '</p>';
    }

    // ① 先天道体
    html += '<section class="fgroup" aria-label="先天道体">' +
      '<div class="fgroup__head"><h3>先天道体</h3><span>全属性 ×' + fmtMult(s.prestige_mult) + ' · 每级 ×' + fmtMult(E.DAO_MULT) + ' · 无上限</span></div>' +
      '<div class="frow"><div class="frow__main"><b>先天道体 · <em>Lv.' + fmtInt(s.dao_level) + '</em></b>' +
      '<p>' + (canDao
        ? '升至 Lv.' + nextDaoLevel + '：全属性 ×' + fmtMult(s.prestige_mult) + ' → <b>×' + fmtMult(nextMult) + '</b>，需 <b>' + fmtInt(daoCost) + ' 果</b>。'
        : '升至 Lv.' + nextDaoLevel + ' 需 <b>' + fmtInt(daoCost) + ' 果</b>，当前余额 ' + fmtInt(wallet) + '，还差 ' + fmtInt(daoCost - wallet) + ' 果。') + '</p></div>' +
      '<button class="btn btn--gold btn--sm" id="btnDaoBuy" type="button" data-fa="dao"' + (canDao ? '' : ' disabled') + '>' +
        '<span>升一级</span><small>' + fmtInt(daoCost) + ' 果 · Lv.' + nextDaoLevel + '</small></button></div></section>';

    // ② 已解锁神通升阶
    html += '<section class="fgroup" aria-label="神通升阶">' +
      '<div class="fgroup__head"><h3>神通升阶</h3><span>已解锁 ' + unlockedCount + '/8 · 升阶 2 / 3 / 5 果 · 每阶效果 ×1.25 · 圆满冷却 ×0.8</span></div>' +
      '<div class="fskills">';
    for (var i = 0; i < sk.length; i++) {
      var info = sk[i];
      if (!info.unlocked) {
        html += '<div class="fskill is-locked" data-skill-row="' + i + '">' +
          '<span class="fskill__rune" aria-hidden="true">' + SKILL_GLYPH[i] + '</span>' +
          '<div class="fskill__main"><b>' + info.name + '</b><p>完成 ' + info.unlock_at + ' 次转世后解锁 · 本槽未解锁</p></div>' +
          '<span class="fchip">锁定</span></div>';
        continue;
      }
      var canUp = info.upgrade_cost != null && wallet >= info.upgrade_cost;
      var upText;
      if (info.upgrade_cost == null) {
        upText = '已达圆满 · 当前 ' + describeValue(info, info.value) + ' · 冷却 ' + fmtSec(info.cooldown, 1) + ' 秒（圆满 ×0.8）· 已施放 ' + fmtInt(info.casts) + ' 次';
      } else {
        upText = '当前 ' + describeValue(info, info.value) + ' → ' + describeValue(info, info.upgrade_value) +
          ' · 冷却 ' + fmtSec(info.cooldown, 1) + 's → ' + fmtSec(info.upgrade_cooldown, 1) + 's · 施放 ' + fmtInt(info.casts) +
          (canUp ? '' : ' · 余额不足');
      }
      html += '<div class="fskill" data-skill-row="' + i + '">' +
        '<span class="fskill__rune" aria-hidden="true">' + SKILL_GLYPH[i] + '</span>' +
        '<div class="fskill__main"><b>' + info.name + '<em>' + info.tier_name + '</em></b><p>' + upText + '</p></div>' +
        (info.upgrade_cost == null
          ? '<span class="fchip fchip--done">圆满</span>'
          : '<button class="btn btn--gold btn--sm" id="btnSkillUpgrade-' + i + '" type="button" data-fa="skill" data-index="' + i + '"' + (canUp ? '' : ' disabled') + '>' +
              '<span>升阶</span><small>' + info.upgrade_cost + ' 果 → ' + info.upgrade_tier_name + '</small></button>') +
        '</div>';
    }
    html += '</div></section>';

    // ③ 离线效率 9 档
    html += '<section class="fgroup" aria-label="离线效率">' +
      '<div class="fgroup__head"><h3>离线效率</h3><span>当前 ' + offRate + '% · 9 档 · 离线按真实时间 12 小时封顶</span></div>' +
      '<div class="offline-ladder" aria-label="离线效率九档">';
    for (var l = 0; l < E.OFFLINE_RATES.length; l++) {
      var lc = l < offLv ? 'is-past' : (l === offLv ? 'is-current' : '');
      html += '<span class="' + lc + '" title="档位 ' + l + '：' + E.OFFLINE_RATES[l] + '%">' + E.OFFLINE_RATES[l] + '%</span>';
    }
    html += '</div>';
    var offRow;
    if (offNextCost === null) {
      offRow = '<div class="frow"><div class="frow__main"><b>离线效率 · <em>' + offRate + '%</em></b><p>已达最高档：离线有效时长按真实离开时间 100% 结算，封顶 ' + E.OFFLINE_CAP_HOURS + ' 小时。</p></div>' +
        '<span class="fchip fchip--done">已满档</span></div>';
    } else {
      offRow = '<div class="frow"><div class="frow__main"><b>离线效率 · <em>' + offRate + '%</em></b><p>' +
        (canOff
          ? '升至第 ' + (offLv + 1) + ' 档：离线效率 ' + offRate + '% → <b>' + offNextRate + '%</b>，需 <b>' + fmtInt(offNextCost) + ' 果</b>。'
          : '升至第 ' + (offLv + 1) + ' 档（' + offNextRate + '%）需 <b>' + fmtInt(offNextCost) + ' 果</b>，当前余额 ' + fmtInt(wallet) + '，还差 ' + fmtInt(offNextCost - wallet) + ' 果。') + '</p></div>' +
        '<button class="btn btn--gold btn--sm" id="btnOfflineBuy" type="button" data-fa="offline"' + (canOff ? '' : ' disabled') + '>' +
        '<span>提一档</span><small>' + fmtInt(offNextCost) + ' 果 → ' + offNextRate + '%</small></button></div>';
    }
    html += offRow + '</section>';

    html += '<p class="fruit__note">道果来自转世结算（按最高层），全部由你亲手分配：先天道体、已解锁神通升阶、离线效率三处出口，买哪一项、买几级都由你点选决定。每次购买都直接写入存档；关闭本阁后战斗继续。</p>';
    html += '</div>';

    return {
      kicker: '道果阁 · 道果的三个出口',
      title: '道果阁',
      sub: '先天道体（全属性成长）、已解锁神通升阶、离线效率。三处出口都由你亲手选择，不存在任何代花；每次购买都在真实存档里生效。',
      body: html,
      actions:
        '<button class="btn btn--ghost" type="button" data-action="close">回到战斗</button>'
    };
  }

  /* ───── 转世：确认 → 引擎 applyPrestige({autoSpend:false}) → 如实展示结算；道果全部保留，由玩家进道果阁自行分配 ───── */
  function contentPrestigeConfirm() {
    var q = E.prestigeQuote(state);
    var realmNow = readRealm();
    var nextSk = q.newly_unlocked_skill ? E.SKILLS.find(function (x) { return x.key === q.newly_unlocked_skill; }) : null;
    var body = '<div class="prestige-quote"><small>按最高 ' + fmtInt(q.max_zone) + ' 层结算</small>' +
      '<b class="gold">+' + fmtInt(q.fruit) + ' 道果</b>' +
      '<span>第 ' + fmtInt(q.prestige_count_before) + ' 转 → 第 ' + fmtInt(q.prestige_count_after) + ' 转</span></div>';
    body += '<p class="modal-lead">当前最高 <b>' + fmtInt(realmNow.maxZone) + '</b> 层，境界 <b>' + realmLabel(realmNow.name) + '</b>。' +
      (realmNow.ascended
        ? '本世已亲手击败飞升心魔，已至飞升；转世后新一世仍需从第 1 层重新攀登，并重新挑战九重心魔。'
        : (realmNow.maxZone >= realmNow.goal
          ? '本世最高层已达 <b>' + fmtInt(realmNow.goal) + ' 层飞升线</b>，但尚未击败飞升心魔；最高层只解锁挑战资格，可点底部「心魔」亲手完成试炼。'
          : '本世尚未到达 ' + fmtInt(realmNow.goal) + ' 层飞升线（距飞升线还差 ' + fmtInt(Math.max(0, realmNow.goal - realmNow.maxZone)) + ' 层）；转世后新一世从第 1 层重新攀登。')) +
      '境界只作称号与通关证明，不提供属性倍率；最高层达标只开启心魔挑战，击败后才晋境。到达 5000 层不会自动转世；转世仍 100 层开放，由你亲自确认。</p>';
    if (q.fruit === 0) {
      body += '<p class="modal-lead">当前最高仅第 <b>' + fmtInt(q.max_zone) + '</b> 层，本次转世不会获得道果；仍会完成转世计数' + (nextSk ? '并解锁「' + nextSk.name + '」' : '') + '。建议推得更高再转世。</p>';
    }
    body += '<div class="rule-cols">' +
      '<div class="rule-col rule-col--lost"><h3>本世重置</h3><ul>' +
        '<li>层数回到第 1 层，最高层清空</li><li>境界回到练气期，九重心魔须在新一世重新挑战（境界只是称号，不带任何倍率）</li><li>百技能链 100 式清零、灵石归零（转世重修，不可带入下世）</li><li>当前妖兽重抽，神通冷却/生效与累计施放清零</li>' +
      '</ul></div>' +
      '<div class="rule-col rule-col--keep"><h3>随你入下世</h3><ul>' +
        '<li>转世次数 +1，并解锁下一尊神通</li><li>已解锁神通与阶数全部保留</li><li>先天道体等级与全属性乘数</li><li>道果余额与离线档位（道果一枚不花，全部带入下世）</li>' +
      '</ul></div></div>';
    body += '<div class="unlock-note"><span>本次转世的神通</span>' +
      (nextSk
        ? '<b>' + nextSk.name + ' · ' + E.SKILL_TIER_NAMES[1] + '</b><small>' + nextSk.unlock + ' 转解锁｜' + conditionLabel(nextSk.condition) + '｜' + describeValue(nextSk, E.skillTierValue(nextSk.index, 1)) + '｜冷却 ' + fmtSec(E.skillCooldown(nextSk.index, 1), 1) + ' 秒</small>'
        : '<b>八尊神通已齐</b><small>本次不再新增槽位；可继续在道果阁把神通升至大成、圆满。</small>') +
      '</div>';
    body += '<p class="autospend-note">转世结算只会发放道果并重置本世进度，<strong>不会替你花用任何一枚道果</strong>。转世后若已解锁「道果阁」（首次转世后永久开启），请亲自到阁中在<em>先天道体 / 已解锁神通升阶 / 离线效率</em>之间选择要买哪一项。转世只在 100 层开放后由你亲自确认，任何情况下都不会自动转世；到达 5000 层只解锁飞升心魔挑战，仍须亲手击败才算本世圆满。</p>';
    return {
      kicker: '转世 · 轮回',
      title: '斩断此世，再问一剑',
      sub: '转世是稳定获得先天道果的途径。先看清什么留在此世、什么随你入下世。',
      body: body,
      actions:
        '<button class="btn btn--ghost" id="modalSecondary" type="button" data-action="close">再想想</button>' +
        '<button class="btn btn--gold" id="btnConfirmPrestige" type="button" data-action="prestige-confirm">确认转世 · +' + fmtInt(q.fruit) + ' 道果</button>'
    };
  }
  function contentPrestigeResult(r) {
    if (!r) return contentHelp();
    var newSk = r.newly_unlocked_skill ? E.SKILLS.find(function (x) { return x.key === r.newly_unlocked_skill; }) : null;
    var goal = ascensionZone();
    var body = '<div class="result-hero"><small>本世结算 · 第 ' + fmtInt(r.prestige_count) + ' 转</small><b>+' + fmtInt(r.fruit_gained) + ' 道果</b>' +
      '<span>最高 ' + fmtInt(r.max_zone) + ' 层' + (r.max_zone >= goal ? '（已达 5000 层飞升线）' : '（距飞升线还差 ' + fmtInt(Math.max(0, goal - r.max_zone)) + ' 层）') +
      ' · 本次获得 ' + fmtInt(r.fruit_gained) + ' 果 · 现有道果 ' + fmtInt(r.wallet) + ' 果（全部保留，未自动花用）</span></div>';
    body += '<div class="result-grid">' +
      '<div><small>先天道体</small><b>Lv.' + fmtInt(r.dao_level) + '</b><span>全属性 ×' + fmtMult(r.prestige_mult) + ' · 未自动提升，等你亲手加点</span></div>' +
      '<div><small>已解锁神通</small><b>' + r.unlocked_skills + ' / ' + E.SKILLS.length + '</b><span>' + (newSk ? '新解锁「' + newSk.name + '」' : '无新增 · 八神通已齐') + '</span></div>' +
      '<div><small>离线效率</small><b>' + r.offline_rate_pct + '%</b><span>第 ' + r.offline_level + ' 档 · 12 小时封顶</span></div>' +
      '<div><small>累计获得道果</small><b>' + fmtInt(r.total_fruit) + '</b><span>历次转世合计</span></div>' +
      '</div>';
    body += '<div class="report-card" style="margin-bottom:8px"><h3>本世余韵<small>新一世已开启</small></h3><p>' +
      '新一世从第 1 层起步，境界回到练气期，九重心魔须重新挑战（只作称号与通关证明、没有倍率），百技能链归零（100 式待重修）、灵石归零；先天道体、' + r.unlocked_skills + ' 个神通槽与离线档位已带入新一世。' +
      (r.max_zone >= goal ? '上一世最高层已达 ' + fmtInt(goal) + ' 层飞升线。' : '') +
      (newSk ? '「' + newSk.name + '」已解锁；自动施放开关在「八神通」标题旁（默认关闭），开启后才会自动出手。' : '可继续在道果阁提升神通阶位。') + '</p></div>';
    body += '<div class="report-card" style="margin-bottom:8px"><h3>道果已全部保留<small>现有 ' + fmtInt(r.wallet) + ' 果 · 本次自动花用 0 果</small></h3>' +
      '<p>道果 ' + fmtInt(r.wallet) + ' 已全部保留，可去道果阁自行选择。先天道体、已解锁神通升阶、离线效率三处出口都明码标价，买哪一项由你亲手点选。</p>' +
      '<p class="report-card__foot">本次转世只结算道果并重置本世进度，没有替你购买任何项目。</p></div>';
    body += '<p class="offline-foot">以上均为引擎 applyPrestige 的真实结算并已写入存档。点击下方「收下道果」回到主界面，再点底部「道果阁」自行分配。</p>';
    return {
      kicker: '转世 · 结算',
      title: '第 ' + fmtInt(r.prestige_count) + ' 转 · 新一世',
      sub: '本世已入轮回。下面是引擎真实结算；道果全部保留，由你进入道果阁亲自分配。',
      body: body,
      actions: '<button class="btn btn--gold" id="modalPrimary" type="button" data-action="close">收下道果，继续修行</button>'
    };
  }

  /* ───── 离线报告 ───── */
  function contentOffline(r) {
    if (!r) return contentHelp();
    var b = r.before, a = r.after, d = r.delta;
    var goal = ascensionZone();
    var autoSkillOn = !!(state.settings && state.settings.auto_skill === true);
    var capSec = E.OFFLINE_CAP_HOURS * 3600;
    var capped = r.real_seconds > (r.capped_seconds || r.real_seconds) + 0.5;
    var formula = capped
      ? '真实离开 ' + fmtDuration(r.real_seconds) + '，超过 ' + E.OFFLINE_CAP_HOURS + ' 小时封顶：按 ' + fmtDuration(r.capped_seconds) + ' × ' + r.offline_rate_pct + '% ≈ <b>' + fmtDuration(r.effective_seconds) + '</b> 结算。'
      : '真实离开 ' + fmtDuration(r.real_seconds) + ' × 当前离线效率 ' + r.offline_rate_pct + '% ≈ <b>' + fmtDuration(r.effective_seconds) + '</b> 结算。';
    var body = '<div class="offline-hero"><small>离线有效修行</small><b>' + fmtDuration(r.effective_seconds) + '</b>' +
      '<span>离开了 ' + fmtDuration(r.real_seconds) + ' · 效率 ' + r.offline_rate_pct + '%（第 ' + r.offline_level + ' 档）</span></div>';
    body += '<p class="offline-formula">有效时长 = min(离开时间, ' + E.OFFLINE_CAP_HOURS + ' 小时) × ' + r.offline_rate_pct + '%<br>' + formula + '</p>';
    var realmToLabel = realmLabel(d.realm_to_name);
    var realmStep = '离线不代打心魔 · 境界只作称号与通关证明';
    var goalAfter = Math.max(goal, a.max_zone);
    var offlineGoal = '<div><small>飞升线进度</small><b>' + fmtInt(a.max_zone) + ' / ' + fmtInt(goalAfter) + ' 层</b><span>' +
      (a.max_zone >= goal ? '已至飞升线 · 仍需亲手击败飞升心魔' : '距飞升线还差 ' + fmtInt(Math.max(0, goal - a.max_zone)) + ' 层（按本世最高层）') + '</span></div>';
    body += '<div class="result-grid">' +
      '<div><small>最深层数</small><b>' + fmtInt(b.max_zone) + ' → ' + fmtInt(a.max_zone) + ' 层</b><span>' + (d.max_zone > 0 ? '推进 ' + d.max_zone + ' 层' : '最高层未变') + '</span></div>' +
      '<div><small>境界（心魔授予）</small><b>' + realmToLabel + '</b><span>' + realmStep + '</span></div>' +
      offlineGoal +
      '<div><small>灵石</small><b class="gold">+' + fmt(Math.max(0, d.gold)) + '</b><span>' + fmt(b.gold) + ' → ' + fmt(a.gold) + '</span></div>' +
      '<div><small>神通施放</small><b>+' + fmtInt(d.skill_casts) + ' 次</b><span>' + (autoSkillOn ? '离线期间自动施放' : '离线时自动施放未开启') + '</span></div>' +
      '<div><small>妖王超时</small><b>' + fmtInt(d.boss_fails) + ' 次</b><span>' + (d.boss_fails > 0 ? '每次回本层第 1 只重打' : '未超时 · 妖王照常限时 30 秒') + '</span></div>' +
      '</div>';
    var newLevels = 0, learnedAfter = 0;
    if (Array.isArray(d.chain_levels)) d.chain_levels.forEach(function (n) { newLevels += Math.max(0, n || 0); });
    if (a && Array.isArray(a.chain_levels)) a.chain_levels.forEach(function (n) { if (n > 0) learnedAfter++; });
    var chainTotalAfter = (a && typeof a.chain_total === 'number') ? a.chain_total : 0;
    body += '<div class="report-card"><h3>' + (autoSkillOn ? '这一觉，技能链与神通没有停' : '这一觉，百技能链没有停') + '<small>引擎离线报告</small></h3><ul>' +
      '<li>百技能链：' + (newLevels > 0 ? '共 +' + fmtInt(newLevels) + ' 级' : '未涨级') + '（已学 ' + learnedAfter + ' / ' + E.CHAIN_COUNT + ' 式 · 现共 ' + fmtInt(chainTotalAfter) + ' 级）</li>' +
      (d.skill_casts > 0 ? '<li>八神通离线期间自动施放 ' + fmtInt(d.skill_casts) + ' 次</li>' : '') +
      (d.boss_fails > 0 ? '<li>妖王限时耗尽 ' + fmtInt(d.boss_fails) + ' 次，均回本层重打</li>' : '') +
      '</ul><p class="report-card__foot">' + (capped ? '本次离开超过 ' + E.OFFLINE_CAP_HOURS + ' 小时，超出部分不计入有效时长。' : '本次离开未触及 ' + E.OFFLINE_CAP_HOURS + ' 小时封顶。') + ' 想提高离线效率，可到道果阁花道果提升档位。</p></div>';
    body += '<p class="offline-foot">结算由引擎 advanceOffline 真实执行并已写入存档；妖兽袋沿用离线结束时所处层数的抽取结果。收下报告后，在线战斗继续。</p>';
    return {
      kicker: '归来 · 离线结算',
      title: r.effective_seconds > 0 ? '离线挂机报告' : '你回来了',
      sub: autoSkillOn ? '离开了，但技能链与神通没有停。以下由引擎按当前离线档位真实结算。' : '离开了，但百技能链没有停。以下由引擎按当前离线档位真实结算。',
      body: body,
      actions: '<button class="btn btn--gold" id="modalPrimary" type="button" data-action="close">收下收获，继续修行</button>'
    };
  }

  /* ───────────────────────── 操作：百技能链 / 自动 / 试剑 / 神通 ───────────────────────── */
  // 手动购买指定已解锁式的下一级；不传 index 时买前沿式。
  // 主界面技能牌（不传 index）、总览里每式独立价签（data-index）与总览底部快捷按钮共用这里。
  function manualBuy(index) {
    if (!state) return;
    var fromChain = modalMode === 'chain';
    if (modalMode && !fromChain) return;
    var info;
    try { info = E.getChainInfo(state); } catch (err) { return; }
    if (!info) return;
    var idx = (index === undefined || index === null || index === '') ? info.frontier : Number(index);
    var row = (isFinite(idx) && Math.floor(idx) === idx && idx >= 0 && idx < info.roster.length) ? info.roster[idx] : null;
    if (!row) return;
    if (!row.unlocked) {
      var prevSk = idx > 0 ? info.roster[idx - 1] : null;
      toast('「' + row.name + '」尚未解锁：需第 ' + idx + ' 式「' + (prevSk ? prevSk.name : '') + '」达到 ' + info.unlock_level + ' 级（现 Lv.' + (prevSk ? prevSk.level : 0) + '）。', 'warn', true);
      return;
    }
    var cost = Math.ceil(row.next_cost - 1e-9);
    var gap = Math.max(0, Math.ceil(row.next_cost - state.gold));
    if (!row.affordable) {
      toast('「' + row.name + '」下一级 Lv.' + row.next_level + ' 需 ' + fmt(cost) + ' 灵石，还差 ' + fmt(gap) + '。先斩几只妖兽攒够灵石。', 'warn', true);
      return;
    }
    var res;
    try { res = E.buyChain(state, idx); } catch (err) { return; }
    if (!res || !res.ok) {
      if (res && res.reason === 'locked') toast('「' + row.name + '」尚未解锁，暂不能购买。', 'warn', true);
      else toast('灵石不足，未能买下「' + row.name + '」下一级。', 'warn', true);
      return;
    }
    afterStep();
    render();
    try {
      if (modalMode === 'chain') {
        var keep = (index === undefined || index === null || index === '') ? '#chainBuyBtn' : '[data-fa="chain"][data-index="' + idx + '"]';
        renderModal('chain', { keepScroll: true, focusAfter: keep });
      } else renderModalIfFruit();
    } catch (e) {}
    saveGame('buy');
    lastRender = performance.now();
    toast('手动买入「' + res.name + '」→ Lv.' + res.level + ' · 消耗 ' + fmt(res.cost) + ' 灵石。', 'good', true);
  }
  function renderModalIfFruit() {
    if (modalMode === 'fruit') renderModal('fruit', { keepScroll: true });
  }

  function toggleAuto() {
    if (!state || modalMode) return;
    if (!autoAllowed()) {
      // 门槛守卫：即使有人绕过 disabled 直接触发，也绝不打开低于 30 层的自动购买。
      if (state.settings) state.settings.auto_buy = false;
      render();
      saveGame('auto-locked');
      toast('自动购买尚未解锁：最高层达到 ' + gateAutoZone() + ' 层后开放（当前最高 ' + fmtInt(state.max_zone) + ' 层）。', 'warn', true);
      return;
    }
    var on = !(state.settings && state.settings.auto_buy);
    state.settings.auto_buy = on;
    render();
    saveGame('auto-toggle');
    toast(on ? '自动购买已开启：引擎按收益在已解锁式中择一购买，或攒灵石把前沿式升到 10 级以整包解锁下一式。' : '自动购买已关闭：百技能链只在点技能牌或总览里手动购买。', on ? 'good' : '', true);
  }

  // 试剑台点按：调用引擎 tapEnemy 真正扣当前妖血、结算击杀与推进；本函数只负责表现与刷新。
  function tapStage(ev) {
    if (!state || modalMode) return;
    var stage = $('clickStage');
    var rect = stage.getBoundingClientRect();
    var layer = $('fxLayer');
    if (rect.width <= 0 || rect.height <= 0) return;
    var res;
    try { res = E.tapEnemy(state); } catch (err) { return; }
    if (!res || !res.ok) return;
    var clientX = null, clientY = null;
    if (ev && typeof ev.clientX === 'number' && typeof ev.clientY === 'number' && (ev.clientX || ev.clientY)) {
      if (ev.clientX >= rect.left && ev.clientX <= rect.right && ev.clientY >= rect.top && ev.clientY <= rect.bottom) {
        clientX = ev.clientX; clientY = ev.clientY;
      }
    }
    var x = clientX !== null ? clientX - rect.left : rect.width * (0.38 + Math.random() * 0.24);
    var y = clientY !== null ? clientY - rect.top : rect.height * (0.34 + Math.random() * 0.26);
    var slash = document.createElement('i');
    slash.className = 'slash';
    slash.style.left = x.toFixed(1) + 'px';
    slash.style.top = y.toFixed(1) + 'px';
    slash.style.setProperty('--rot', (-55 + Math.random() * 96).toFixed(0) + 'deg');
    layer.appendChild(slash);
    setTimeout(function () { if (slash.parentNode) slash.parentNode.removeChild(slash); }, 400);
    // 飘字 = 引擎真实伤害（E.tapEnemy 已扣 enemy_hp / 心魔血量）；心魔胜利有独立晋境文案。
    var heartWon = !!res.heart_won;
    var killed = !!res.killed && !heartWon;
    var floater = document.createElement('span');
    floater.className = 'float-dmg' + (heartWon ? ' float-dmg--heartwin' : (killed ? ' float-dmg--kill' : ''));
    floater.textContent = heartWon ? '心魔伏诛 · 晋境' : (killed ? '击杀 · 灵石 +' + fmt(Number(res.reward) || 0) : '−' + fmtTap(res.damage));
    if (heartWon) {
      floater.style.left = '50%';
      floater.style.top = '32%';
    } else {
      floater.style.left = clamp(x + (Math.random() * 22 - 11), 38, rect.width - 38).toFixed(1) + 'px';
      floater.style.top = clamp(y - 16, 14, rect.height - 24).toFixed(1) + 'px';
    }
    layer.appendChild(floater);
    setTimeout(function () { if (floater.parentNode) floater.parentNode.removeChild(floater); }, heartWon ? 1250 : (killed ? 1150 : 850));
    pulseClass($('enemyWrap'), (killed || heartWon) ? 'is-kill' : 'is-hit', (killed || heartWon) ? 320 : 160);
    afterStep();
    render();
    lastRender = performance.now();
    if (killed) {
      saveGame('tap-kill');
      toast('一剑斩妖！灵石 +' + fmt(Number(res.reward) || 0) + '，剑锋推进至第 ' + fmtInt(res.z) + ' 层 · 第 ' + (res.idx + 1) + ' 只。', 'good', true);
    }
  }

  function skillDetail(index) {
    if (!state) return;
    var info;
    try { info = E.getSkillInfo(state, index); } catch (err) { return; }
    if (!info) return;
    if (!info.unlocked) {
      toast(info.name + '：完成 ' + info.unlock_at + ' 次转世后解锁（当前已历 ' + fmtInt(state.prestige_count) + ' 转）。', '', true);
      return;
    }
    var value = info.value != null ? info.value : info.base;
    toast(info.name + ' · ' + info.tier_name + '：' + describeValue(info, value) + '；' + conditionLabel(info.condition) + '触发，冷却 ' + fmtSec(info.cooldown, 1) + 's，累计施放 ' + fmtInt(info.casts) + ' 次。' + ((state.settings && state.settings.auto_skill === true) ? '自动施放已开启。' : '自动施放当前为关闭（在「八神通」标题旁开启）。'), '', true);
  }

  /* ───────────────────────── 道果阁：三种出口的手动购买（全部由玩家点选） ───────────────────────── */
  function refreshFruitUI(focusSel, scrollPreserve) {
    if (modalMode === 'fruit') {
      renderModal('fruit', { keepScroll: scrollPreserve !== false, focusAfter: focusSel || null });
    }
    afterStep();
    render();
  }
  function afterFruitMutation(reason) {
    saveGame('fruit-' + reason);
    lastRender = performance.now();
  }

  function buyDaoOne() {
    if (!state) return;
    var s = state;
    var nextLevel = (s.dao_level || 0) + 1;
    var cost = E.daoCost(nextLevel);
    if (s.wallet < cost) return;
    // 用引擎的纯函数 buyDao 校验并计算一次购买；传入当前等级与刚好够一级的预算。
    var preview = E.buyDao(cost, s.dao_level || 0);
    if (!preview || preview.level !== nextLevel || preview.bought < 1) return;
    s.wallet -= preview.spent;
    s.dao_level = preview.level;
    s.prestige_mult = Math.pow(E.DAO_MULT, s.dao_level);
    lastFruitNotice = '已悟先天道体：花 ' + fmtInt(cost) + ' 果升至 <b>Lv.' + fmtInt(s.dao_level) + '</b>，全属性现为 <b>×' + fmtMult(s.prestige_mult) + '</b>；余额 ' + fmtInt(s.wallet) + ' 果。';
    afterFruitMutation('dao');
    renderModal('fruit', { keepScroll: true, focusAfter: s.wallet >= E.daoCost(s.dao_level + 1) ? '#btnDaoBuy' : '#modalClose' });
    render();
  }
  function buySkillTier(index) {
    if (!state) return;
    var info;
    try { info = E.getSkillInfo(state, index); } catch (err) { return; }
    if (!info || !info.unlocked || info.upgrade_cost == null) return;
    if (state.wallet < info.upgrade_cost) return;
    var cost = info.upgrade_cost;
    var beforeValue = info.value;
    state.wallet -= cost;
    state.skill_tiers[index] = info.upgrade_tier;
    // 同步该槽神通值展示；冷却由引擎下次施放时按新 tier 读取。不复制任何成长公式：
    // 若引擎提供 skillTierValue / skillCooldown，仅用于报告展示。
    lastFruitNotice = '已升阶「' + info.name + '」：花 ' + fmtInt(cost) + ' 果，' + info.tier_name + ' → <b>' + info.upgrade_tier_name + '</b>；余额 ' + fmtInt(state.wallet) + ' 果。';
    afterFruitMutation('skill');
    afterStep();
    var afterSkill = null;
    try { afterSkill = E.getSkillInfo(state, index); } catch (err2) {}
    var canUpAgain = !!(afterSkill && afterSkill.unlocked && afterSkill.upgrade_cost != null && state.wallet >= afterSkill.upgrade_cost);
    renderModal('fruit', { keepScroll: true, focusAfter: canUpAgain ? '#btnSkillUpgrade-' + index : '#modalClose' });
    render();
  }
  function buyOfflineNext() {
    if (!state) return;
    var s = state;
    var lv = s.offline_level || 0;
    if (lv >= E.OFFLINE_COSTS.length) return;
    var cost = E.OFFLINE_COSTS[lv];
    if (s.wallet < cost) return;
    s.wallet -= cost;
    s.offline_level = lv + 1;
    lastFruitNotice = '离线效率提升：花 ' + fmtInt(cost) + ' 果升至第 ' + s.offline_level + ' 档，现为 <b>' + E.OFFLINE_RATES[s.offline_level] + '%</b>；余额 ' + fmtInt(s.wallet) + ' 果。';
    afterFruitMutation('offline');
    renderModal('fruit', { keepScroll: true, focusAfter: s.offline_level < E.OFFLINE_COSTS.length && s.wallet >= E.OFFLINE_COSTS[s.offline_level] ? '#btnOfflineBuy' : '#modalClose' });
    render();
  }
  function openFruit() {
    if (!state || modalMode) return;
    if (!fruitAllowed()) {
      toast('道果阁尚未开启：完成首次转世后开放（当前已历 ' + fmtInt(state.prestige_count) + ' 转）。', 'warn', true);
      return;
    }
    lastFruitNotice = '';
    openModal('fruit');
  }

  /* ───────────────────────── 心魔副本：亲手开战 / 暂退 / 晋境 ───────────────────────── */
  function openHeart() {
    if (!state || modalMode) return;
    var hi = E.getHeartInfo(state);
    if (!hi.active && !hi.done && !hi.unlocked) {
      toast('心魔试炼尚未开启：本世最高层达到 ' + fmtInt(hi.need_zone) + ' 层后解锁挑战资格（当前最高 ' + fmtInt(state.max_zone) + ' 层）。', 'warn', true);
      return;
    }
    openModal('heart');
  }
  function beginHeart() {
    if (!state) return;
    var hi = E.getHeartInfo(state);
    if (hi.done) { renderModal('heart'); return; }
    if (hi.active) { closeModal(); return; }
    var res;
    try { res = E.startHeart(state); } catch (err) {
      console.error('startHeart failed', err);
      toast('心魔试炼开启失败，请刷新页面再试。', 'warn', true);
      return;
    }
    if (!res || !res.ok) {
      if (res && res.reason === 'locked') toast('心魔试炼尚未开启：本世最高层达到 ' + fmtInt(res.need_zone) + ' 层后解锁（当前最高 ' + fmtInt(res.max_zone || state.max_zone) + ' 层）。', 'warn', true);
      renderModal('heart');
      return;
    }
    // 开战是手动动作：吞下 heart_start 事件，不留作普通战斗提示；主战斗原样冻住等我们回来。
    lastEventSeq = Math.max(lastEventSeq, state.event_seq || 0);
    autoFx.pending = 0; autoFx.lastAt = 0;
    prev.heartReady = false; prev.heartActive = true;
    closeModal();
    saveGame('heart-start');
    toast('心魔试炼开始：' + fmtSec((state.settings && state.settings.boss_timer) || 30, 0) + ' 秒内击败「' + res.name + '」心魔，即晋入' + realmLabel(res.name) + '。点试剑台可出手，也可挂机自动打。', 'good', true);
  }
  function retreatHeart() {
    if (!state) return;
    var hi = E.getHeartInfo(state);
    if (!hi.active) { closeModal(); return; }
    var res;
    try { res = E.leaveHeart(state); } catch (err) {
      console.error('leaveHeart failed', err);
      toast('暂退心魔失败，请刷新页面再试。', 'warn', true);
      return;
    }
    if (!res || !res.ok) return;
    lastEventSeq = Math.max(lastEventSeq, state.event_seq || 0);
    autoFx.pending = 0; autoFx.lastAt = 0;
    prev.heartReady = false; prev.heartActive = false;
    closeModal();
    saveGame('heart-leave');
    toast('已暂退心魔试炼，主战斗原样继续。暂退不记失败、不扣层数与资源；准备好后再点「心魔」重开。', '', true);
  }

  /* ───────────────────────── 转世 / 重置 ───────────────────────── */
  function openPrestige() {
    if (!state || modalMode) return;
    if (!prestigeAllowed()) {
      toast('转世尚未开放：最高层达到 ' + gatePrestigeZone() + ' 层后解锁（当前最高 ' + fmtInt(state.max_zone) + ' 层）。', 'warn', true);
      return;
    }
    openModal('prestige-confirm');
  }
  function confirmPrestige() {
    if (!state) return;
    if (!prestigeAllowed()) {
      // 确认入口同样守门：即便弹层被调试接口打开，未达 100 层也不结算。
      toast('转世尚未开放：最高层达到 ' + gatePrestigeZone() + ' 层后解锁（当前最高 ' + fmtInt(state.max_zone) + ' 层）。', 'warn', true);
      return;
    }
    try {
      // 只发道果、绝不自动花用：道果全部保留，由玩家进入道果阁自行选择。
      prestigeResult = E.applyPrestige(state, { autoSpend: false });
    } catch (err) {
      console.error('applyPrestige failed', err);
      toast('转世结算失败，请刷新页面重试（进度已保存）。', 'warn', true);
      return;
    }
    // 新一世：清空当前妖兽抽取、事件消费游标与动画缓存；旧神通计时/冷却已由引擎重置。
    meta.bag.currentId = null;
    meta.bag.drawnZone = 0;
    meta.bag.history = [];
    ensureMob();
    lastEventSeq = state.event_seq || 0;
    lastFruitNotice = '';
    applyLockRules();
    prev.chainLevel = null;
    prev.chainIndex = null;
    prev.artKey = null;
    prev.z = null;
    prev.realm = null;
    prev.ascended = null;
    prev.heartReady = null;
    prev.heartActive = null;
    lastRender = performance.now();
    render();
    saveGame('prestige');
    modalMode = 'prestige-result';
    modal.dataset.mode = 'prestige-result';
    renderModal('prestige-result');
  }

  function resetGame() {
    try { localStorage.removeItem(LS_KEY); } catch (err) {}
    state = newStarterRun();
    meta = freshMeta();
    lastEventSeq = state.event_seq || 0;
    lastOfflineReport = null;
    lastFruitNotice = '';
    prestigeResult = null;
    prev.autoAllowed = null;
    prev.speed2Allowed = null;
    prev.speed3Allowed = null;
    prev.prestigeAllowed = null;
    prev.fruitAllowed = null;
    applyLockRules();
    prev.chainLevel = null;
    prev.chainIndex = null;
    prev.artKey = null;
    prev.z = null;
    prev.realm = null;
    prev.ascended = null;
    prev.heartReady = null;
    prev.heartActive = null;
    ensureMob();
    closeModal();
    lastFrame = performance.now();
    lastRender = performance.now();
    render();
    saveGame('reset');
    toast('存档已清空，新一世自第 1 层开始。', 'good', true);
  }

  /* ───────────────────────── 本地存档 / 离线结算 ───────────────────────── */
  function setSaveIndicator(ok) {
    var box = $('saveState');
    var txt = $('saveText');
    box.classList.toggle('is-error', !ok);
    if (!ok) {
      txt.textContent = '存档不可用';
      box.title = '浏览器不允许写入 localStorage。当前进度只在本页有效，刷新会丢失。';
      return;
    }
    var d = new Date();
    var hh = d.getHours();
    var mm = d.getMinutes();
    var ss = d.getSeconds();
    var pad = function (n) { return (n < 10 ? '0' : '') + n; };
    txt.textContent = '已存档 ' + pad(hh) + ':' + pad(mm) + ':' + pad(ss);
    box.title = '进度已写入本机浏览器 localStorage：' + hh + ':' + pad(mm) + ':' + pad(ss);
  }
  function saveGame(reason) {
    if (!state) return false;
    lastSave = performance.now();
    try {
      var payload = { v: SAVE_VERSION, savedAt: Date.now(), reason: reason || 'auto', state: state, meta: meta };
      localStorage.setItem(LS_KEY, JSON.stringify(payload));
      storageOk = true;
      setSaveIndicator(true);
      return true;
    } catch (err) {
      storageOk = false;
      setSaveIndicator(false);
      return false;
    }
  }

  // v5 存档结构校验：合法 → 载入并返回 {savedAt, version}；旧规则存档（v4 及更早：修为升级/旧成长口径）→ {legacy:true}；其余 → null。
  // 新规则标识：外层封包 v === SAVE_VERSION(5)，且引擎内 state.version === E.ENGINE_VERSION("0.9")；两者任一不符都按旧规则归档重开。
  function restore(raw) {
    var data;
    try { data = JSON.parse(raw); } catch (err) { return null; }
    if (!data || !data.state || typeof data.state !== 'object') return null;
    var s = data.state;
    var engineVer = (typeof E.ENGINE_VERSION === 'string' && E.ENGINE_VERSION) ? E.ENGINE_VERSION : '0.9';
    var legacy = data.v !== SAVE_VERSION || s.version !== engineVer ||
      ('hp' in s) || Array.isArray(s.levels) || ('gear_tier' in s) ||
      (s.deaths !== undefined) || (s.gates !== undefined) || (s.tracks !== undefined);
    if (legacy) return { legacy: true, savedAt: Number(data.savedAt) || 0, version: data.v };
    // v5 必填数值字段：缺一或非有限数都视为损坏，不拿默认值硬凑。
    var needNumeric = ['t', 'z', 'idx', 'gold', 'xp', 'realm', 'max_zone', 'enemy_hp', 'event_seq'];
    for (var i = 0; i < needNumeric.length; i++) {
      var k = needNumeric[i];
      if (typeof s[k] !== 'number' || !isFinite(s[k])) return null;
    }
    if (!Array.isArray(s.chain_levels) || s.chain_levels.length !== E.CHAIN_COUNT) return null;
    for (i = 0; i < s.chain_levels.length; i++) {
      var lv = s.chain_levels[i];
      // 每式等级无上限（不再有等级上限常量）；只挡明显损坏的负值/小数/超大数。
      if (typeof lv !== 'number' || !isFinite(lv) || lv < 0 || lv > 1e9 || Math.floor(lv) !== lv) return null;
    }
    if (!Array.isArray(s.skill_tiers) || s.skill_tiers.length !== E.SKILLS.length) return null;
    if (!Array.isArray(s.skill_ready) || s.skill_ready.length !== E.SKILLS.length) return null;
    if (!Array.isArray(s.skill_until) || s.skill_until.length !== E.SKILLS.length) return null;
    if (!Array.isArray(s.skill_casts) || s.skill_casts.length !== E.SKILLS.length) return null;
    if (s.z < 1 || s.idx < 0 || s.gold < 0 || s.xp < 0 || s.enemy_hp < 0 || s.t < 0 || s.max_zone < 1) return null;
    // 用新一世的完整形状兜底非关键字段；只认引擎现有键，旧 hp/levels 等绝不带入。
    var fresh = E.createRun({ autoBuy: false, autoSkill: false });
    var merged = {};
    Object.keys(fresh).forEach(function (k2) { merged[k2] = (s[k2] !== undefined) ? s[k2] : fresh[k2]; });
    var mergedSettings = {};
    Object.keys(fresh.settings).forEach(function (k3) {
      mergedSettings[k3] = (s.settings && typeof s.settings === 'object' && s.settings[k3] !== undefined) ? s.settings[k3] : fresh.settings[k3];
    });
    merged.settings = mergedSettings;
    merged.skill_ready = s.skill_ready.slice();
    merged.skill_until = s.skill_until.slice();
    merged.skill_casts = s.skill_casts.slice();
    merged.skill_tiers = s.skill_tiers.map(function (v) { v = Number(v); return (isFinite(v) && v >= 0) ? Math.min(4, Math.floor(v)) : 0; });
    merged.chain_levels = s.chain_levels.slice();
    merged.events = Array.isArray(s.events) ? s.events.slice() : [];
    merged.log = Array.isArray(s.log) ? s.log.slice() : [];
    // 心魔进度不是派生值：它是玩家亲手选择并击败心魔的真实记录，绝不按最高层回推。
    // 心魔版更新前的同版 v5 旧档没有 s.heart：保留层数/灵石/技能链等进度，但本世境界回到练气期，
    // 必须在新规则下亲手挑战九重心魔（不让旧规则自动晋出的境界直接跳过试炼）。
    if (s.heart !== undefined && (!s.heart || typeof s.heart !== 'object')) return null;
    var savedHeart = (s.heart && typeof s.heart === 'object') ? s.heart : null;
    merged.heart = Object.assign({}, fresh.heart, savedHeart || {});
    merged.heart.active = !!merged.heart.active;
    merged.heart.hp = Number.isFinite(Number(merged.heart.hp)) ? Math.max(0, Number(merged.heart.hp)) : 0;
    merged.heart.elapsed = Number.isFinite(Number(merged.heart.elapsed)) ? Math.max(0, Number(merged.heart.elapsed)) : 0;
    merged.heart.time_bonus = Number.isFinite(Number(merged.heart.time_bonus)) ? Math.max(0, Number(merged.heart.time_bonus)) : 0;
    merged.heart.fails = Number.isFinite(Number(merged.heart.fails)) ? Math.max(0, Math.floor(Number(merged.heart.fails))) : 0;
    if (!Number.isFinite(merged.realm) || merged.realm < 0 || merged.realm > (Array.isArray(E.REALM_NAMES) ? E.REALM_NAMES.length : 10) || Math.floor(merged.realm) !== merged.realm) return null;
    merged.wallet = Math.max(0, Number(merged.wallet) || 0);
    merged.dao_level = Math.max(0, Math.floor(Number(merged.dao_level) || 0));
    merged.offline_level = Math.max(0, Math.floor(Number(merged.offline_level) || 0));
    merged.prestige_count = Math.max(0, Math.floor(Number(merged.prestige_count) || 0));
    if (!savedHeart) merged.realm = 0; // 旧 v5 无 heart 字段：旧规则晋出的境界不计入心魔试炼
    state = merged;
    // 旧规则允许低层带自动购买：载入后一律按 30 层门限强制关掉。
    applyLockRules();
    var m = (data.meta && typeof data.meta === 'object') ? data.meta : {};
    meta = emptyMeta();
    meta.tipDismissed = !!m.tipDismissed;
    meta.speed = (m.speed === 2 || m.speed === 3) ? m.speed : 1;
    meta.bag = validBag(m.bag);
    var savedAt = Number(data.savedAt) || 0;
    return { savedAt: savedAt, version: data.v, heartMigrated: !savedHeart };
  }

  function applyOfflineAway(awaySec) {
    if (!(awaySec > 0.02) || !state) return null;
    var report;
    try {
      report = E.advanceOffline(state, awaySec);
    } catch (err) {
      console.error('advanceOffline failed', err);
      return null;
    }
    lastEventSeq = Math.max(lastEventSeq, state.event_seq || 0);
    lastOfflineReport = report || null;
    ensureMob();
    if (report && report.real_seconds >= OFFLINE_MODAL_MIN && report.effective_seconds > 0.05) {
      openModal('offline');
    } else if (report && report.effective_seconds > 0.05) {
      toast('离开的 ' + fmtDuration(report.real_seconds) + ' 已按离线效率 ' + report.offline_rate_pct + '% 结算。', 'good', true);
    }
    saveGame('offline');
    return report;
  }

  function loadOrStart() {
    var raw = null;
    try { raw = localStorage.getItem(LS_KEY); } catch (err) { storageOk = false; }
    var restored = raw ? restore(raw) : null;
    var legacyArchived = false;
    var heartMigrated = false;
    if (restored && restored.legacy) {
      // 规则改版：旧规则存档（v4 及更早：修为进度/旧成长口径，或含 hp/levels 等）原文归档到备份键，主键随后写入新一世。
      try {
        localStorage.setItem(ARCHIVE_KEY, raw);
        localStorage.removeItem(LS_KEY);
        legacyArchived = true;
      } catch (err) { storageOk = false; }
      restored = null;
      raw = null;
    }
    if (restored) {
      heartMigrated = !!restored.heartMigrated;
      var awaySec = Math.max(0, (Date.now() - restored.savedAt) / 1000);
      lastEventSeq = state.event_seq || 0;
      ensureMob();
      if (awaySec > 0.02) {
        // 不先让 rAF 抢跑：先由引擎离线结算，再开循环。
        try {
          var report = E.advanceOffline(state, awaySec);
          lastOfflineReport = report || null;
          lastEventSeq = Math.max(lastEventSeq, state.event_seq || 0);
          ensureMob();
          if (report && report.real_seconds >= OFFLINE_MODAL_MIN && report.effective_seconds > 0.05) {
            openModal('offline');
          }
        } catch (err) {
          console.error('advanceOffline on load failed', err);
        }
      }
      saveGame('load');
      if (!storageOk) toast('浏览器不允许本地存档：本次进度刷新后会丢失。', 'warn', true);
      if (heartMigrated) toast('心魔规则已生效：旧档没有心魔战绩，本世境界回到练气期；层数、灵石与技能链保留。点底部「心魔」亲手挑战下一境。', 'good', true);
      return;
    }
    if (raw) {
      // 标注 v3 但结构损坏：先备份原文，再开新一世并告知，不静默丢弃。
      try { localStorage.setItem(ARCHIVE_KEY, raw); } catch (err) {}
      state = newStarterRun();
      meta = freshMeta();
      lastEventSeq = state.event_seq || 0;
      applyLockRules();
      ensureMob();
      saveGame('recovered');
      toast('存档损坏，无法读取；原文已备份，已开启新一世。', 'warn', true);
    } else {
      state = newStarterRun();
      meta = freshMeta();
      lastEventSeq = state.event_seq || 0;
      applyLockRules();
      ensureMob();
      saveGame(legacyArchived ? 'legacy-archive' : 'new');
      if (legacyArchived) toast('规则改版（v0.9 境界里程碑）：旧规则存档不兼容，已归档备份并重开新一世；新局从新手引导开始。', 'warn', true);
      else if (!storageOk) toast('浏览器不允许本地存档：本次进度刷新后会丢失。', 'warn', true);
    }
  }

  function handleVisibility() {
    if (!state) return;
    if (document.hidden) {
      saveGame('hidden');
      return;
    }
    var now = performance.now();
    var awayMs = Date.now() - lastOnlineAt;
    lastOnlineAt = Date.now();
    lastFrame = now;
    lastRender = 0;
    if (awayMs >= 1000) {
      // 切回前景：把真正离开的那段真实时间交给引擎离线结算（不补 rAF 挂起的时间）。
      var hadModal = modalMode;
      if (hadModal === 'prestige-confirm' || hadModal === 'reset-confirm') closeModalForOffline();
      applyOfflineAway(awayMs / 1000);
      if (modalMode === 'fruit') renderModal('fruit', { keepScroll: true });
    }
    render();
  }
  function closeModalForOffline() {
    modal.hidden = true; modalMode = null; modal.dataset.mode = '';
    document.body.classList.remove('has-modal');
  }

  /* ───────────────────────── 事件绑定 ───────────────────────── */
  var bound = false;
  function bindEvents() {
    if (bound) return;
    bound = true;

    $('tracks').addEventListener('click', function (ev) {
      if (!state) return;
      if (ev.target.closest && ev.target.closest('[data-chain-open]')) {
        if (modalMode) return;
        openModal('chain');
        return;
      }
      if (ev.target.closest && ev.target.closest('[data-chain-buy]')) manualBuy();
    });
    $('skillsGrid').addEventListener('click', function (ev) {
      var btn = ev.target.closest ? ev.target.closest('button[data-skill]') : null;
      if (btn) skillDetail(Number(btn.dataset.skill));
    });
    $('autoSkillBtn').addEventListener('click', toggleAutoSkill);
    for (var si = 1; si <= 3; si++) {
      $('speedBtn' + si).addEventListener('click', (function (mult) { return function () { setSpeed(mult); }; })(si));
    }
    $('clickStage').addEventListener('click', tapStage);
    $('clickStage').addEventListener('keydown', function (ev) {
      if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); tapStage(null); }
    });
    $('btnHeart').addEventListener('click', function () {
      if (!state || modalMode) return;
      openHeart();
    });
    $('btnAuto').addEventListener('click', toggleAuto);
    // 三个底部按钮都先过门禁（disabled 只是第一道；处理函数内再守卫一次，防调试/合成事件绕过）。
    $('btnFruit').addEventListener('click', function () {
      if (!state || modalMode) return;
      if (!fruitAllowed()) {
        toast('道果阁尚未开启：完成首次转世后开放（当前已历 ' + fmtInt(state.prestige_count) + ' 转）。', 'warn', true);
        return;
      }
      openFruit();
    });
    $('btnPrestige').addEventListener('click', function () {
      if (!state || modalMode) return;
      if (!prestigeAllowed()) {
        toast('转世尚未开放：最高层达到 ' + gatePrestigeZone() + ' 层后解锁（当前最高 ' + fmtInt(state.max_zone) + ' 层）。', 'warn', true);
        return;
      }
      openPrestige();
    });
    $('helpBtn').addEventListener('click', function () { openModal('help'); });
    $('tipDismiss').addEventListener('click', function () {
      meta.tipDismissed = true;
      $('tipBar').hidden = true;
      saveGame('tip');
      lastFrame = performance.now();
    });

    $('modalClose').addEventListener('click', closeModal);
    modal.querySelector('.modal__backdrop').addEventListener('click', closeModal);

    modalActions.addEventListener('click', function (ev) {
      var btn = ev.target.closest ? ev.target.closest('[data-fa]') : null;
      if (btn) { handleFruitAction(btn); return; }
      var act = ev.target.closest ? ev.target.closest('[data-action]') : null;
      if (!act) return;
      handleModalAction(act.dataset.action, act);
    });
    modalBody.addEventListener('click', function (ev) {
      var fab = ev.target.closest ? ev.target.closest('[data-fa]') : null;
      if (fab) { handleFruitAction(fab); return; }
      var act = ev.target.closest ? ev.target.closest('[data-action]') : null;
      if (!act) return;
      handleModalAction(act.dataset.action, act);
    });

    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && modalMode) {
        ev.preventDefault();
        closeModal();
        return;
      }
      if (ev.key === 'Tab' && modalMode) {
        var nodes = sheet.querySelectorAll('button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
        var list = Array.prototype.filter.call(nodes, function (n) { return n.offsetParent !== null; });
        if (!list.length) return;
        var first = list[0], last = list[list.length - 1];
        if (ev.shiftKey && (document.activeElement === first || document.activeElement === sheet)) { ev.preventDefault(); last.focus(); }
        else if (!ev.shiftKey && document.activeElement === last) { ev.preventDefault(); first.focus(); }
      }
    });

    document.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('pagehide', function () { saveGame('pagehide'); });
    window.addEventListener('beforeunload', function () { saveGame('beforeunload'); });
    document.addEventListener('freeze', function () { saveGame('freeze'); });
  }

  function handleFruitAction(btn) {
    if (!state) return;
    var fa = btn.dataset.fa;
    if (fa === 'dao') { buyDaoOne(); return; }
    if (fa === 'offline') { buyOfflineNext(); return; }
    if (fa === 'skill') { buySkillTier(Number(btn.dataset.index)); return; }
    if (fa === 'chain') {
      // 总览里每个已解锁式的独立价签（data-index）；没有 data-index 的按钮（底部快捷键）买前沿式。
      if (modalMode === 'chain') {
        var raw = btn.dataset.index;
        manualBuy(raw === undefined || raw === '' ? undefined : Number(raw));
      }
      return;
    }
  }
  function handleModalAction(action, btn) {
    if (action === 'close') { closeModal(); return; }
    if (action === 'heart-start') { beginHeart(); return; }
    if (action === 'heart-retreat') { retreatHeart(); return; }
    if (action === 'prestige-confirm') { confirmPrestige(); return; }
    if (action === 'reset-request') { switchModal('reset-confirm'); return; }
    if (action === 'reset-confirm') { resetGame(); return; }
    if (action === 'help-back') { switchModal('help'); return; }
  }

  /* ───────────────────────── rAF 主循环：真实 dt 驱动引擎 ───────────────────────── */
  function frame(now) {
    if (!state) return;
    if (document.hidden || modalMode || testPaused) {
      lastFrame = now;
      return;
    }
    var dt = (now - lastFrame) / 1000;
    lastFrame = now;
    if (!(dt > 0)) dt = 0;
    if (dt > MAX_DT) dt = MAX_DT; // 切后台/卡顿恢复/掉帧：单帧最多推进 0.3 秒，绝不一次睡掉很久
    if (dt > 0) {
      var speed = currentSpeed();
      if (speed > 1) dt *= speed;
      var autoHpBefore = Number(state.enemy_hp) || 0;
      var heartHpBefore = (state.heart && state.heart.active) ? Number(state.heart.hp) : null;
      try {
        E.stepRun(state, dt);
      } catch (err) {
        console.error('stepRun failed', err);
        // 避免每帧重复抛错：回退到最近可继续的状态并提示。
        try { state = newStarterRun(); meta = freshMeta(); applyLockRules(); ensureMob(); lastEventSeq = state.event_seq || 0; saveGame('recover-step'); } catch (e2) {}
        toast('引擎推进出现异常，已重新开始一世并保存。', 'warn', true);
        return;
      }
      var stepEvents = afterStep();
      accumulateAutoDamage(autoDamageFromStep(autoHpBefore, stepEvents, heartHpBefore), now);
    }
    if (!lastRender || now - lastRender >= RENDER_MS) {
      render();
      lastRender = now;
    }
    if (now - lastSave >= SAVE_EVERY_MS) saveGame('auto');
  }
  function loop(now) {
    requestAnimationFrame(loop);
    try { frame(now); } catch (err) {
      if (!window.__playLastError) { window.__playLastError = String(err && err.stack || err); console.error(err); }
    }
  }

  /* ───────────────────────── 测试挂钩（只读 + 少量模拟时间的推进） ───────────────────────── */
  function buildDebug() {
    return {
      engine: E,
      getState: function () { return state; },
      getMeta: function () { return meta; },
      getBeasts: function () { return BEASTS.slice(); },
      getModalMode: function () { return modalMode; },
      getLastOfflineReport: function () { return lastOfflineReport; },
      getPrestigeResult: function () { return prestigeResult; },
      getPrev: function () { return prev; },
      save: function () { return saveGame('debug'); },
      // 仅测试：暂停/恢复真实 rAF 推进（不影响界面点击与特效），用来验证点击不会偷改数值。
      setPaused: function (paused) {
        testPaused = Boolean(paused);
        lastFrame = performance.now();
        return testPaused;
      },
      // 用引擎 stepRun 逐 tick 推进指定秒数（仅测试/调试用来快进到妖王或转世门槛）。
      advance: function (seconds) {
        if (!state) return null;
        var left = Math.max(0, Number(seconds) || 0);
        while (left > 1e-9) {
          var dt = Math.min(E.TICK, left);
          E.stepRun(state, dt);
          left -= dt;
        }
        afterStep();
        render();
        lastRender = performance.now();
        return {
          z: state.z, max_zone: state.max_zone, t: state.t, gold: state.gold,
          chain_levels: state.chain_levels.slice(), chain_total: E.getChainInfo(state).total_levels,
          boss: state.enemy_is_boss
        };
      },
      // 仅测试：等价于真实点一下试剑台（走 E.tapEnemy），返回引擎结果；不伪造伤害。
      tap: function () {
        if (!state) return null;
        var res = E.tapEnemy(state);
        afterStep();
        render();
        lastRender = performance.now();
        return res;
      },
      // 仅测试：直接打开白名单内的既有弹层（help / chain / fruit / prestige-confirm），返回当前 mode。
      openModal: function (mode) {
        if (!state) return null;
        if (['help', 'chain', 'fruit', 'prestige-confirm', 'heart'].indexOf(mode) < 0) return modalMode;
        openModal(mode);
        return modalMode;
      },
      keys: { save: LS_KEY, archive: ARCHIVE_KEY },
      // 仅供测试直接补足道果余额，验证道果阁三条购买路径；不是游戏内可获得性的替代。
      topUpWallet: function (amount) {
        if (!state) return 0;
        state.wallet = Math.max(0, Math.round((state.wallet || 0) + (Number(amount) || 0)));
        if (modalMode === 'fruit') renderModal('fruit', { keepScroll: true });
        render();
        saveGame('debug-wallet');
        return state.wallet;
      },
      closeModal: closeModal,
      render: render,
      getSpeed: function () { return currentSpeed(); },
      setSpeed: setSpeed,
      toggleAutoSkill: toggleAutoSkill,
      getAutoFx: function () {
        return { total: autoFx.total, shown: autoFx.shown, pending: autoFx.pending, lastDamage: autoFx.lastDamage, owner: autoFx.owner === state };
      }
    };
  }

  /* ───────────────────────── 启动 ───────────────────────── */
  function init() {
    buildChain();
    buildSkills();
    bindEvents();
    loadOrStart();
    // 预载 30 张妖兽形态图，避免首次遇敌/BOSS 变身前空图闪烁。
    BEASTS.forEach(function (b) {
      var n = new Image(); n.src = 'assets/bestiary/' + b.id + '.svg';
      var boss = new Image(); boss.src = 'assets/bosses/' + b.id + '.svg';
    });
    render();
    lastFrame = performance.now();
    lastOnlineAt = Date.now();
    lastSave = performance.now();
    lastRender = performance.now();
    window.__playDebug = buildDebug();
    if (!rafStarted) { rafStarted = true; requestAnimationFrame(loop); }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
