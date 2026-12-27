/**
 * 月下问剑 · 十五妖兽录 · v1.1 · 双形态
 * 15 种妖兽 × 2 形态：小兵形态（本色）与妖王形态（暗红加冕）
 * 纯原生 JS，无依赖。数据与呈现均在本文件。
 */
(() => {
  "use strict";

  const ZODIAC = [
    {
      id: "rat", mark: "子", zodiac: "子鼠", name: "紫金鼠王", sub: "紫金冠下列千军",
      tone: "#cdb0ff", art: "assets/bestiary/rat.svg",
      alt: "子鼠 · 紫金鼠王正面像",
      lore: "子夜时分，紫金冠冕从残破供桌下窸窣探出。它一声轻吱，万鼠听令，一夜便能搬空半座灵田；偏又会在洞口留一枚灵石，像是它下的战书。",
      facts: [["生肖", "子鼠 · 十二之首"], ["看家本事", "聚宝成甲、千鼠听令"]]
    },
    {
      id: "ox", mark: "丑", zodiac: "丑牛", name: "裂地青牛", sub: "一蹄踏开千丈壑",
      tone: "#7edac5", art: "assets/bestiary/ox.svg",
      alt: "丑牛 · 裂地青牛正面像",
      lore: "玄铁犁开月色，青角挑起山风。它一步落下，石阶便裂出深深的沟壑；四蹄所至，云海也得往两旁让路。",
      facts: [["生肖", "丑牛 · 十二之二"], ["看家本事", "踏岳式、裂地冲"]]
    },
    {
      id: "tiger", mark: "寅", zodiac: "寅虎", name: "啸月白虎", sub: "一声长啸万山醒",
      tone: "#e3d8af", art: "assets/bestiary/tiger.svg",
      alt: "寅虎 · 啸月白虎正面像",
      lore: "满月之夜，崖顶会传来一声长啸，云层被震成碎雪。白虎额间的王字金纹如焰，尾梢一扫，整片林海都低了头。",
      facts: [["生肖", "寅虎 · 十二之三"], ["看家本事", "啸月吟、裂风爪"]]
    },
    {
      id: "rabbit", mark: "卯", zodiac: "卯兔", name: "霜月玉兔", sub: "清光一杵落广寒",
      tone: "#c3e8ff", art: "assets/bestiary/rabbit.svg",
      alt: "卯兔 · 霜月玉兔正面像",
      lore: "月宫捣药的影子落在人间，化作通体霜白的玉兔。它看着温顺，后腿却藏着千钧之力，一蹬之下，连月光都要被剪成两段。",
      facts: [["生肖", "卯兔 · 十二之四"], ["看家本事", "月影三叠、玉杵落霜"]]
    },
    {
      id: "dragon", mark: "辰", zodiac: "辰龙", name: "噬月玄蛟", sub: "吞尽月轮不肯休",
      tone: "#ff9177", art: "assets/bestiary/dragon.svg",
      alt: "辰龙 · 噬月玄蛟正面像（复用主界面首领小兵原形）",
      lore: "每逢月圆，它便盘上山巅，张口欲吞那轮明月。角如赤焰，鳞似玄铁，一呼一吸间，云海为之翻涌。",
      facts: [["生肖", "辰龙 · 十二之五"], ["栖地", "月蚀山巅"], ["看家本事", "吞月吐雾、玄鳞护体"]]
    },
    {
      id: "snake", mark: "巳", zodiac: "巳蛇", name: "碧磷玄蛇", sub: "磷火沿鳞照夜行",
      tone: "#9bea87", art: "assets/bestiary/snake.svg",
      alt: "巳蛇 · 碧磷玄蛇正面像",
      lore: "幽谷深处，磷火沿着鳞甲缓缓游走，映出冷碧的光。它吞吐蛇信，像在低语古老的咒文；雾起时，可千万别回头。",
      facts: [["生肖", "巳蛇 · 十二之六"], ["看家本事", "碧磷幽火、缠云绞"]]
    },
    {
      id: "horse", mark: "午", zodiac: "午马", name: "踏焰赤骥", sub: "赤鬃追风踏焰来",
      tone: "#ff9d70", art: "assets/bestiary/horse.svg",
      alt: "午马 · 踏焰赤骥正面像",
      lore: "赤鬃翻卷如焰，四蹄踏过之处，焦土也能绽出金莲。它生性骄傲，不屑为人拉车，只肯为追得上风的人跑上一程。",
      facts: [["生肖", "午马 · 十二之七"], ["看家本事", "逐风千里、踏焰行"]]
    },
    {
      id: "goat", mark: "未", zodiac: "未羊", name: "云角灵羊", sub: "卷角生云步月阶",
      tone: "#cfdcff", art: "assets/bestiary/goat.svg",
      alt: "未羊 · 云角灵羊正面像",
      lore: "它生着一对卷云似的青角，行走间云雾自蹄下铺开。脾气比身上的毛还软，可一旦护起群来，连山石也要退避三分。",
      facts: [["生肖", "未羊 · 十二之八"], ["看家本事", "踏雾成阶、云角守"]]
    },
    {
      id: "monkey", mark: "申", zodiac: "申猴", name: "裂空金猴", sub: "金睛一棒裂青冥",
      tone: "#ffd06f", art: "assets/bestiary/monkey.svg",
      alt: "申猴 · 裂空金猴正面像",
      lore: "顽石里蹦出的金毛灵猴，一棒扫过虚空，便夺下一截天光。它最爱偷吃供果，还总把烂摊子留给山神收拾。",
      facts: [["生肖", "申猴 · 十二之九"], ["看家本事", "裂空一棒、筋斗翻云"]]
    },
    {
      id: "rooster", mark: "酉", zodiac: "酉鸡", name: "司晨金鸡", sub: "一声金啼破晓天",
      tone: "#ffd774", art: "assets/bestiary/rooster.svg",
      alt: "酉鸡 · 司晨金鸡正面像",
      lore: "天还未破晓，金羽先亮了。它昂首一啼，群山便褪去夜色，万籁俱醒——就连最贪睡的大妖，也只好起身当值。",
      facts: [["生肖", "酉鸡 · 十二之十"], ["看家本事", "破晓金啼、翎羽飞刃"]]
    },
    {
      id: "dog", mark: "戌", zodiac: "戌狗", name: "天罡灵獒", sub: "玄甲镇关寸步不让",
      tone: "#a9d8eb", art: "assets/bestiary/dog.svg",
      alt: "戌狗 · 天罡灵獒正面像",
      lore: "玄甲披身，双目如炬，镇在云海最后一道石阶之前。它认准的，便寸步不让；它守护的，便万邪不侵。",
      facts: [["生肖", "戌狗 · 十二之十一"], ["看家本事", "天罡守关、镇岳吼"]]
    },
    {
      id: "pig", mark: "亥", zodiac: "亥猪", name: "撼岳山猪", sub: "饱睡一拱撼山河",
      tone: "#f3a7ac", art: "assets/bestiary/pig.svg",
      alt: "亥猪 · 撼岳山猪正面像",
      lore: "别瞧它吃饱就睡，那山岳般的身躯里，藏着撼天动地的劲道。若被吵醒，赤鬃倒竖，獠牙一拱，连山门也要抖上三抖。",
      facts: [["生肖", "亥猪 · 十二之十二"], ["看家本事", "撼岳一拱、滚山撞"]]
    }
  ];

  const MOBS = [
    {
      id: "slime", mark: "壹", name: "碧露史莱姆", sub: "青苔覆身，软糯弹糯",
      tone: "#68e0b5", art: "assets/bestiary/slime.svg",
      alt: "巡山小兵 · 碧露史莱姆正面像",
      lore: "山涧苔露凝成的小家伙，通体青碧，鼓鼓囊囊。被踩上一脚也不生气，只是慢悠悠弹两下，再吐你一脸凉丝丝的水珠。",
      facts: [["脾性", "贪吃、好睡、好脾气"], ["出没", "山涧苔露之间"]]
    },
    {
      id: "wolf", mark: "贰", name: "青鬃妖狼", sub: "月下一声低嗥，林间便起回风",
      tone: "#6bd4d4", art: "assets/bestiary/wolf.svg",
      alt: "巡山小兵 · 青鬃妖狼正面像（复用旧稿）",
      lore: "青鬃如松针覆雪，一声低嗥，林间便起回风。它总在月下独自巡山，金瞳里满是警惕，也藏着一点按捺不住的好奇。",
      facts: [["脾性", "独行、警觉、不服输"], ["出没", "月下林间"]]
    },
    {
      id: "goblin", mark: "叁", name: "哥布林", sub: "破篓一背，顺走半山亮晶晶",
      tone: "#d8bd79", art: "assets/bestiary/goblin.svg",
      alt: "巡山小兵 · 哥布林正面像",
      lore: "尖耳、长鼻、破皮帽，背着一只鼓囊囊的破篓。它其实不怎么凶，只是手痒——路过时总爱顺走你的灵石，再顺便丢来一团泥巴。",
      facts: [["爱好", "搜集一切亮晶晶的东西"], ["出没", "山道石阶"]]
    }
  ];

  // 十五种妖兽的本色原形全部是小兵；另有一张统一暗红加冕的妖王形态。
  const SPECIES = [...MOBS, ...ZODIAC];
  const FORMS = {
    mob: { label: "小兵形态", tone: null },
    boss: { label: "妖王形态", tone: "#ff7a61" }
  };
  // 浏览顺序：先十五小兵（三巡山 + 十二生肖），再十五妖王；详情里的上一位/下一位沿这一顺序循环。
  const BEASTS = [];
  ["mob", "boss"].forEach((form) => {
    SPECIES.forEach((base, i) => {
      const isBoss = form === "boss";
      BEASTS.push(Object.assign({}, base, {
        id: `${base.id}-${form}`,
        speciesId: base.id,
        form,
        index: BEASTS.length,
        number: i + 1,
        total: SPECIES.length,
        kicker: `${base.zodiac || "巡山"} · ${FORMS[form].label}`,
        tone: isBoss ? FORMS.boss.tone : base.tone,
        art: isBoss ? `assets/bosses/${base.id}.svg` : base.art,
        alt: `${base.name} · ${isBoss ? "暗红加冕妖王形态" : "本色小兵形态"}正面像`,
        facts: [["形态", isBoss ? "妖王 · 暗红加冕" : "小兵 · 本色原形"], ...base.facts]
      }));
    });
  });

  const $ = (selector, root = document) => root.querySelector(selector);
  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };

  /* ---------------- 立绘卡片 ---------------- */
  function makeCard(beast, order) {
    const button = el("button", `beast-card beast-card--${beast.form === "boss" ? "bossform" : "normal"}`);
    button.type = "button";
    button.dataset.id = beast.id;
    button.dataset.species = beast.speciesId;
    button.dataset.form = beast.form;
    button.style.setProperty("--tone", beast.tone);
    button.setAttribute("aria-label", `查看 ${beast.name} · ${FORMS[beast.form].label}的图鉴`);
    button.setAttribute("aria-haspopup", "dialog");

    const top = el("span", "beast-card__top");
    top.append(el("span", "beast-card__mark", beast.mark), el("span", "beast-card__num", `${String(beast.number).padStart(2, "0")} / ${String(beast.total).padStart(2, "0")}`));

    const artWrap = el("span", "beast-card__art");
    const img = document.createElement("img");
    img.src = beast.art;
    img.alt = "";
    img.loading = "lazy";
    img.draggable = false;
    img.decoding = "async";
    artWrap.append(img);

    const foot = el("span", "beast-card__foot");
    foot.append(el("span", "beast-card__kicker", beast.kicker));
    const nameRow = el("span", "beast-card__name-row");
    nameRow.append(el("span", "beast-card__name", beast.name), el("span", "beast-card__arrow", "↗"));
    foot.append(nameRow);

    button.append(top, artWrap, foot);
    button.addEventListener("click", () => openDetail(order, button));
    return button;
  }

  function renderGrids() {
    const mobGrid = $("#mobGrid");
    const bossGrid = $("#bossGrid");
    const mobCards = [];
    const bossCards = [];
    BEASTS.forEach((beast, order) => {
      (beast.form === "mob" ? mobCards : bossCards).push(makeCard(beast, order));
    });
    mobGrid.replaceChildren(...mobCards);
    bossGrid.replaceChildren(...bossCards);
  }

  /* ---------------- 十二支轮盘 ---------------- */
  function renderWheel() {
    const SVG_NS = "http://www.w3.org/2000/svg";
    const cx = 190;
    const cy = 190;
    const spokes = $("#wheelSpokes");
    const chars = $("#wheelChars");
    const plain = (char) => char; // 十二支单字按生肖顺序排在轮上，子起于正上，顺时针一周。
    if (!spokes || !chars) return;
    spokes.replaceChildren();
    chars.replaceChildren();
    const marks = ZODIAC.map((b) => b.mark);
    marks.forEach((mark, i) => {
      const angle = (-90 + i * 30) * Math.PI / 180;
      const line = document.createElementNS(SVG_NS, "line");
      line.setAttribute("x1", (cx + 69 * Math.cos(angle)).toFixed(1));
      line.setAttribute("y1", (cy + 69 * Math.sin(angle)).toFixed(1));
      line.setAttribute("x2", (cx + 176 * Math.cos(angle)).toFixed(1));
      line.setAttribute("y2", (cy + 176 * Math.sin(angle)).toFixed(1));
      spokes.append(line);

      const text = document.createElementNS(SVG_NS, "text");
      text.setAttribute("x", (cx + 141 * Math.cos(angle)).toFixed(1));
      text.setAttribute("y", (cy + 141 * Math.sin(angle)).toFixed(1));
      text.textContent = plain(mark);
      chars.append(text);
    });
  }

  /* ---------------- 详情 ---------------- */
  const dialog = $("#detailDialog");
  const detailArt = $("#detailArt");
  const detailWatermark = $("#detailWatermark");
  const detailKicker = $("#detailKicker");
  const detailName = $("#detailName");
  const detailSub = $("#detailSub");
  const detailLore = $("#detailLore");
  const detailFacts = $("#detailFacts");
  const detailIndex = $("#detailIndex");
  const detailPrev = $("#detailPrev");
  const detailNext = $("#detailNext");
  const detailClose = $("#detailClose");
  let activeIndex = -1;
  let lastTrigger = null;

  function renderDetail() {
    const beast = BEASTS[activeIndex];
    if (!beast) return;
    dialog.style.setProperty("--tone", beast.tone);
    detailArt.src = beast.art;
    detailArt.alt = beast.alt;
    detailWatermark.textContent = beast.mark;
    detailKicker.textContent = beast.kicker;
    detailName.textContent = beast.name;
    detailSub.textContent = beast.sub;
    detailLore.textContent = beast.lore;
    detailFacts.replaceChildren(...beast.facts.map(([term, value]) => {
      const row = document.createElement("div");
      row.append(el("dt", "", term), el("dd", "", value));
      return row;
    }));
    detailIndex.textContent = `${String(activeIndex + 1).padStart(2, "0")} / ${String(BEASTS.length).padStart(2, "0")}`;
  }

  function openDetail(index, trigger = null) {
    const wasOpen = dialog.open;
    activeIndex = (index + BEASTS.length) % BEASTS.length;
    if (!wasOpen) {
      lastTrigger = trigger || (document.activeElement instanceof HTMLElement ? document.activeElement : null);
      renderDetail();
      if (typeof dialog.showModal === "function") dialog.showModal();
      else dialog.setAttribute("open", "");
      document.body.style.overflow = "hidden";
      // 打开后把焦点送进弹层；关闭按钮是第一个自然焦点落点。
      requestAnimationFrame(() => detailClose.focus({ preventScroll: true }));
    } else {
      renderDetail();
    }
  }

  function closeDetail() {
    if (dialog.open) {
      if (typeof dialog.close === "function") dialog.close();
      else dialog.removeAttribute("open");
    }
  }

  detailClose.addEventListener("click", closeDetail);
  detailPrev.addEventListener("click", () => openDetail(activeIndex - 1));
  detailNext.addEventListener("click", () => openDetail(activeIndex + 1));
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) closeDetail();
  });
  dialog.addEventListener("close", () => {
    document.body.style.overflow = "";
    if (lastTrigger && document.contains(lastTrigger)) lastTrigger.focus({ preventScroll: true });
  });
  dialog.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") { event.preventDefault(); openDetail(activeIndex - 1); return; }
    if (event.key === "ArrowRight") { event.preventDefault(); openDetail(activeIndex + 1); return; }
    if (event.key !== "Tab") return;
    // 原生 <dialog> 在不同 Chrome 版本里会把 Tab 交回浏览器 chrome；这里补上显式回环，保证焦点不逃出弹层。
    const focusables = Array.from(dialog.querySelectorAll("button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])"))
      .filter((node) => !node.disabled && node.getClientRects().length > 0);
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    const current = document.activeElement;
    if (event.shiftKey && (current === first || !dialog.contains(current))) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && (current === last || !dialog.contains(current))) {
      event.preventDefault();
      first.focus();
    }
  });

  renderGrids();
  renderWheel();

  // 供验收脚本读取与驱动的只读 + 打开接口（不参与正常使用路径）。
  window.__bestiaryDebug = {
    data: BEASTS,
    species: SPECIES,
    forms: FORMS,
    get activeIndex() { return activeIndex; },
    get isOpen() { return dialog.open; },
    open: (i) => openDetail(i),
    close: closeDetail
  };
  document.documentElement.dataset.bestiaryReady = "true";
})();
