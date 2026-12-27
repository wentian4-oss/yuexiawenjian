/* AUTO-GENERATED from game-engine.mjs by tools/build-engine-global.mjs — 不要手改。 */
(function (global) {
"use strict";
// AUTO-GENERATED from ui/chain-v2.json by tools/build-chain-data.mjs — 不要手改。
const CHAIN_DATA = {"version":"0.9","description":"修仙挂机小游戏 v0.9 百技能链（唯一数据源，方案A基线）。100式线性链：式 i 自身等级 n 无限；该式达到10级解锁下一式（10级不是上限）。每式有独立底价与前10级/10级后两档倍率，价格按本式等级独立指数上涨；前50式价格成长1.36，后50式1.42。","unlock_level":10,"unlock_rule":"技能 i+1 在技能 i 达到 unlock_level 时自动解锁；达到10级只是解锁下一式的条件，本式仍可继续购买。","cost_formula":"price(i,n) = round(base_i * cost_growth_i ** n)，i=0..99，n=该式当前等级（0起）。base_i = 13 * 2.10 ** i；i<50 的 cost_growth_i = 1.36，i>=50 的 cost_growth_i = 1.42。","base_first":13,"base_growth":2.1,"cost_growth":1.36,"effect_formula":"某式等级 n：前 min(n, early_levels) 级每级乘 early_mult；超过 early_levels 后每级乘 late_mult（无上限）。attack skills 作用于 atk，speed skills 作用于 aps；DPS=atk*aps。","early_levels":10,"atk_early_mult":1.0757304,"aps_early_mult":1.040211,"atk_late_mult":1.002,"aps_late_mult":1.002,"prestige_resets_chain":true,"skills":[{"index":0,"name":"引灵剑式","stat":"atk","base":13,"cost_growth":1.36,"early_mult":1.0757304,"early_levels":10,"late_mult":1.002},{"index":1,"name":"追风步","stat":"aps","base":27.3,"cost_growth":1.36,"early_mult":1.040211,"early_levels":10,"late_mult":1.002},{"index":2,"name":"青锋斩","stat":"atk","base":57.33,"cost_growth":1.36,"early_mult":1.0757304,"early_levels":10,"late_mult":1.002},{"index":3,"name":"流云身法","stat":"aps","base":120.39300000000001,"cost_growth":1.36,"early_mult":1.040211,"early_levels":10,"late_mult":1.002},{"index":4,"name":"赤焰掌","stat":"atk","base":252.82530000000006,"cost_growth":1.36,"early_mult":1.0757304,"early_levels":10,"late_mult":1.002},{"index":5,"name":"惊鸿掠影","stat":"aps","base":530.9331300000001,"cost_growth":1.36,"early_mult":1.040211,"early_levels":10,"late_mult":1.002},{"index":6,"name":"玄冰指","stat":"atk","base":1114.9595730000003,"cost_growth":1.36,"early_mult":1.0757304,"early_levels":10,"late_mult":1.002},{"index":7,"name":"逐电步","stat":"aps","base":2341.4151033000007,"cost_growth":1.36,"early_mult":1.040211,"early_levels":10,"late_mult":1.002},{"index":8,"name":"崩山拳","stat":"atk","base":4916.971716930002,"cost_growth":1.36,"early_mult":1.0757304,"early_levels":10,"late_mult":1.002},{"index":9,"name":"回风拂柳","stat":"aps","base":10325.640605553004,"cost_growth":1.36,"early_mult":1.040211,"early_levels":10,"late_mult":1.002},{"index":10,"name":"紫霄雷法","stat":"atk","base":21683.845271661306,"cost_growth":1.36,"early_mult":1.0757304,"early_levels":10,"late_mult":1.002},{"index":11,"name":"踏云步","stat":"aps","base":45536.07507048875,"cost_growth":1.36,"early_mult":1.040211,"early_levels":10,"late_mult":1.002},{"index":12,"name":"裂空剑诀","stat":"atk","base":95625.75764802638,"cost_growth":1.36,"early_mult":1.0757304,"early_levels":10,"late_mult":1.002},{"index":13,"name":"扶摇身法","stat":"aps","base":200814.09106085543,"cost_growth":1.36,"early_mult":1.040211,"early_levels":10,"late_mult":1.002},{"index":14,"name":"焚天刀意","stat":"atk","base":421709.5912277964,"cost_growth":1.36,"early_mult":1.0757304,"early_levels":10,"late_mult":1.002},{"index":15,"name":"飞燕回翔","stat":"aps","base":885590.1415783726,"cost_growth":1.36,"early_mult":1.040211,"early_levels":10,"late_mult":1.002},{"index":16,"name":"破军枪诀","stat":"atk","base":1859739.297314582,"cost_growth":1.36,"early_mult":1.0757304,"early_levels":10,"late_mult":1.002},{"index":17,"name":"清风踏月","stat":"aps","base":3905452.5243606227,"cost_growth":1.36,"early_mult":1.040211,"early_levels":10,"late_mult":1.002},{"index":18,"name":"五岳拳","stat":"atk","base":8201450.301157308,"cost_growth":1.36,"early_mult":1.0757304,"early_levels":10,"late_mult":1.002},{"index":19,"name":"游龙九转","stat":"aps","base":17223045.63243035,"cost_growth":1.36,"early_mult":1.040211,"early_levels":10,"late_mult":1.002},{"index":20,"name":"金乌真火","stat":"atk","base":36168395.82810373,"cost_growth":1.36,"early_mult":1.0757304,"early_levels":10,"late_mult":1.002},{"index":21,"name":"流光御剑","stat":"aps","base":75953631.23901784,"cost_growth":1.36,"early_mult":1.040211,"early_levels":10,"late_mult":1.002},{"index":22,"name":"星河剑雨","stat":"atk","base":159502625.60193747,"cost_growth":1.36,"early_mult":1.0757304,"early_levels":10,"late_mult":1.002},{"index":23,"name":"风驰电掣","stat":"aps","base":334955513.7640687,"cost_growth":1.36,"early_mult":1.040211,"early_levels":10,"late_mult":1.002},{"index":24,"name":"万剑归宗","stat":"atk","base":703406578.9045442,"cost_growth":1.36,"early_mult":1.0757304,"early_levels":10,"late_mult":1.002},{"index":25,"name":"缥缈仙踪","stat":"aps","base":1477153815.6995432,"cost_growth":1.36,"early_mult":1.040211,"early_levels":10,"late_mult":1.002},{"index":26,"name":"大日金轮","stat":"atk","base":3102023012.9690404,"cost_growth":1.36,"early_mult":1.0757304,"early_levels":10,"late_mult":1.002},{"index":27,"name":"凌波微步","stat":"aps","base":6514248327.234985,"cost_growth":1.36,"early_mult":1.040211,"early_levels":10,"late_mult":1.002},{"index":28,"name":"苍穹印","stat":"atk","base":13679921487.19347,"cost_growth":1.36,"early_mult":1.0757304,"early_levels":10,"late_mult":1.002},{"index":29,"name":"逐月步","stat":"aps","base":28727835123.106293,"cost_growth":1.36,"early_mult":1.040211,"early_levels":10,"late_mult":1.002},{"index":30,"name":"九幽魔焰","stat":"atk","base":60328453758.52322,"cost_growth":1.36,"early_mult":1.0757304,"early_levels":10,"late_mult":1.002},{"index":31,"name":"烟霞步","stat":"aps","base":126689752892.89874,"cost_growth":1.36,"early_mult":1.040211,"early_levels":10,"late_mult":1.002},{"index":32,"name":"龙吟剑","stat":"atk","base":266048481075.08737,"cost_growth":1.36,"early_mult":1.0757304,"early_levels":10,"late_mult":1.002},{"index":33,"name":"凤舞九天","stat":"aps","base":558701810257.6835,"cost_growth":1.36,"early_mult":1.040211,"early_levels":10,"late_mult":1.002},{"index":34,"name":"天罡拳","stat":"atk","base":1173273801541.1355,"cost_growth":1.36,"early_mult":1.0757304,"early_levels":10,"late_mult":1.002},{"index":35,"name":"踏雪无痕","stat":"aps","base":2463874983236.385,"cost_growth":1.36,"early_mult":1.040211,"early_levels":10,"late_mult":1.002},{"index":36,"name":"太乙神雷","stat":"atk","base":5174137464796.407,"cost_growth":1.36,"early_mult":1.0757304,"early_levels":10,"late_mult":1.002},{"index":37,"name":"浮光掠影","stat":"aps","base":10865688676072.457,"cost_growth":1.36,"early_mult":1.040211,"early_levels":10,"late_mult":1.002},{"index":38,"name":"轩辕剑气","stat":"atk","base":22817946219752.16,"cost_growth":1.36,"early_mult":1.0757304,"early_levels":10,"late_mult":1.002},{"index":39,"name":"云踪仙步","stat":"aps","base":47917687061479.54,"cost_growth":1.36,"early_mult":1.040211,"early_levels":10,"late_mult":1.002},{"index":40,"name":"碎星指","stat":"atk","base":100627142829107.03,"cost_growth":1.36,"early_mult":1.0757304,"early_levels":10,"late_mult":1.002},{"index":41,"name":"电光步","stat":"aps","base":211316999941124.78,"cost_growth":1.36,"early_mult":1.040211,"early_levels":10,"late_mult":1.002},{"index":42,"name":"诛仙剑意","stat":"atk","base":443765699876362.06,"cost_growth":1.36,"early_mult":1.0757304,"early_levels":10,"late_mult":1.002},{"index":43,"name":"雾隐步","stat":"aps","base":931907969740360.5,"cost_growth":1.36,"early_mult":1.040211,"early_levels":10,"late_mult":1.002},{"index":44,"name":"焚世莲火","stat":"atk","base":1957006736454757,"cost_growth":1.36,"early_mult":1.0757304,"early_levels":10,"late_mult":1.002},{"index":45,"name":"飞花逐影","stat":"aps","base":4109714146554989.5,"cost_growth":1.36,"early_mult":1.040211,"early_levels":10,"late_mult":1.002},{"index":46,"name":"崩天掌","stat":"atk","base":8630399707765478,"cost_growth":1.36,"early_mult":1.0757304,"early_levels":10,"late_mult":1.002},{"index":47,"name":"清风无影","stat":"aps","base":18123839386307504,"cost_growth":1.36,"early_mult":1.040211,"early_levels":10,"late_mult":1.002},{"index":48,"name":"混沌拳","stat":"atk","base":38060062711245760,"cost_growth":1.36,"early_mult":1.0757304,"early_levels":10,"late_mult":1.002},{"index":49,"name":"幻影千重","stat":"aps","base":79926131693616100,"cost_growth":1.36,"early_mult":1.040211,"early_levels":10,"late_mult":1.002},{"index":50,"name":"昊天剑罡","stat":"atk","base":167844876556593820,"cost_growth":1.42,"early_mult":1.0757304,"early_levels":10,"late_mult":1.002},{"index":51,"name":"咫尺天涯","stat":"aps","base":352474240768847100,"cost_growth":1.42,"early_mult":1.040211,"early_levels":10,"late_mult":1.002},{"index":52,"name":"摘星手","stat":"atk","base":740195905614578800,"cost_growth":1.42,"early_mult":1.0757304,"early_levels":10,"late_mult":1.002},{"index":53,"name":"御风千里","stat":"aps","base":1554411401790615600,"cost_growth":1.42,"early_mult":1.040211,"early_levels":10,"late_mult":1.002},{"index":54,"name":"南明离火","stat":"atk","base":3264263943760293000,"cost_growth":1.42,"early_mult":1.0757304,"early_levels":10,"late_mult":1.002},{"index":55,"name":"轻烟踏水","stat":"aps","base":6854954281896615000,"cost_growth":1.42,"early_mult":1.040211,"early_levels":10,"late_mult":1.002},{"index":56,"name":"修罗刀","stat":"atk","base":14395403991982893000,"cost_growth":1.42,"early_mult":1.0757304,"early_levels":10,"late_mult":1.002},{"index":57,"name":"疾风骤雨","stat":"aps","base":30230348383164076000,"cost_growth":1.42,"early_mult":1.040211,"early_levels":10,"late_mult":1.002},{"index":58,"name":"北冥玄冰","stat":"atk","base":63483731604644570000,"cost_growth":1.42,"early_mult":1.0757304,"early_levels":10,"late_mult":1.002},{"index":59,"name":"镜花水月","stat":"aps","base":133315836369753590000,"cost_growth":1.42,"early_mult":1.040211,"early_levels":10,"late_mult":1.002},{"index":60,"name":"破虚剑","stat":"atk","base":279963256376482600000,"cost_growth":1.42,"early_mult":1.0757304,"early_levels":10,"late_mult":1.002},{"index":61,"name":"电掣风驰","stat":"aps","base":587922838390613400000,"cost_growth":1.42,"early_mult":1.040211,"early_levels":10,"late_mult":1.002},{"index":62,"name":"混元一气","stat":"atk","base":1.2346379606202882e+21,"cost_growth":1.42,"early_mult":1.0757304,"early_levels":10,"late_mult":1.002},{"index":63,"name":"踏碎虚空","stat":"aps","base":2.5927397173026053e+21,"cost_growth":1.42,"early_mult":1.040211,"early_levels":10,"late_mult":1.002},{"index":64,"name":"太古雷音","stat":"atk","base":5.444753406335471e+21,"cost_growth":1.42,"early_mult":1.0757304,"early_levels":10,"late_mult":1.002},{"index":65,"name":"飘渺云踪","stat":"aps","base":1.143398215330449e+22,"cost_growth":1.42,"early_mult":1.040211,"early_levels":10,"late_mult":1.002},{"index":66,"name":"灭尘剑","stat":"atk","base":2.4011362521939433e+22,"cost_growth":1.42,"early_mult":1.0757304,"early_levels":10,"late_mult":1.002},{"index":67,"name":"须臾千里","stat":"aps","base":5.0423861296072806e+22,"cost_growth":1.42,"early_mult":1.040211,"early_levels":10,"late_mult":1.002},{"index":68,"name":"镇岳印","stat":"atk","base":1.058901087217529e+23,"cost_growth":1.42,"early_mult":1.0757304,"early_levels":10,"late_mult":1.002},{"index":69,"name":"风卷残云","stat":"aps","base":2.223692283156811e+23,"cost_growth":1.42,"early_mult":1.040211,"early_levels":10,"late_mult":1.002},{"index":70,"name":"焚星剑","stat":"atk","base":4.669753794629303e+23,"cost_growth":1.42,"early_mult":1.0757304,"early_levels":10,"late_mult":1.002},{"index":71,"name":"幻灭步","stat":"aps","base":9.806482968721538e+23,"cost_growth":1.42,"early_mult":1.040211,"early_levels":10,"late_mult":1.002},{"index":72,"name":"斩天刀","stat":"atk","base":2.0593614234315226e+24,"cost_growth":1.42,"early_mult":1.0757304,"early_levels":10,"late_mult":1.002},{"index":73,"name":"惊雷遁","stat":"aps","base":4.324658989206199e+24,"cost_growth":1.42,"early_mult":1.040211,"early_levels":10,"late_mult":1.002},{"index":74,"name":"六道轮回","stat":"atk","base":9.081783877333016e+24,"cost_growth":1.42,"early_mult":1.0757304,"early_levels":10,"late_mult":1.002},{"index":75,"name":"天罡步","stat":"aps","base":1.9071746142399338e+25,"cost_growth":1.42,"early_mult":1.040211,"early_levels":10,"late_mult":1.002},{"index":76,"name":"万法归元","stat":"atk","base":4.005066689903861e+25,"cost_growth":1.42,"early_mult":1.0757304,"early_levels":10,"late_mult":1.002},{"index":77,"name":"虚灵步","stat":"aps","base":8.410640048798109e+25,"cost_growth":1.42,"early_mult":1.040211,"early_levels":10,"late_mult":1.002},{"index":78,"name":"神魔斩","stat":"atk","base":1.7662344102476027e+26,"cost_growth":1.42,"early_mult":1.0757304,"early_levels":10,"late_mult":1.002},{"index":79,"name":"无影神行","stat":"aps","base":3.7090922615199654e+26,"cost_growth":1.42,"early_mult":1.040211,"early_levels":10,"late_mult":1.002},{"index":80,"name":"混元剑阵","stat":"atk","base":7.789093749191928e+26,"cost_growth":1.42,"early_mult":1.0757304,"early_levels":10,"late_mult":1.002},{"index":81,"name":"刹那流光","stat":"aps","base":1.635709687330305e+27,"cost_growth":1.42,"early_mult":1.040211,"early_levels":10,"late_mult":1.002},{"index":82,"name":"诸天星陨","stat":"atk","base":3.4349903433936406e+27,"cost_growth":1.42,"early_mult":1.0757304,"early_levels":10,"late_mult":1.002},{"index":83,"name":"逍遥游","stat":"aps","base":7.213479721126647e+27,"cost_growth":1.42,"early_mult":1.040211,"early_levels":10,"late_mult":1.002},{"index":84,"name":"太初神光","stat":"atk","base":1.5148307414365957e+28,"cost_growth":1.42,"early_mult":1.0757304,"early_levels":10,"late_mult":1.002},{"index":85,"name":"流风回雪","stat":"aps","base":3.181144557016851e+28,"cost_growth":1.42,"early_mult":1.040211,"early_levels":10,"late_mult":1.002},{"index":86,"name":"永恒圣剑","stat":"atk","base":6.680403569735388e+28,"cost_growth":1.42,"early_mult":1.0757304,"early_levels":10,"late_mult":1.002},{"index":87,"name":"追光逐电","stat":"aps","base":1.4028847496444315e+29,"cost_growth":1.42,"early_mult":1.040211,"early_levels":10,"late_mult":1.002},{"index":88,"name":"一念生灭","stat":"atk","base":2.9460579742533062e+29,"cost_growth":1.42,"early_mult":1.0757304,"early_levels":10,"late_mult":1.002},{"index":89,"name":"天外飞仙","stat":"aps","base":6.186721745931943e+29,"cost_growth":1.42,"early_mult":1.040211,"early_levels":10,"late_mult":1.002},{"index":90,"name":"灭世剑","stat":"atk","base":1.2992115666457082e+30,"cost_growth":1.42,"early_mult":1.0757304,"early_levels":10,"late_mult":1.002},{"index":91,"name":"风雷翼","stat":"aps","base":2.728344289955987e+30,"cost_growth":1.42,"early_mult":1.040211,"early_levels":10,"late_mult":1.002},{"index":92,"name":"天罚雷狱","stat":"atk","base":5.729523008907573e+30,"cost_growth":1.42,"early_mult":1.0757304,"early_levels":10,"late_mult":1.002},{"index":93,"name":"遁空步","stat":"aps","base":1.2031998318705904e+31,"cost_growth":1.42,"early_mult":1.040211,"early_levels":10,"late_mult":1.002},{"index":94,"name":"万劫剑","stat":"atk","base":2.52671964692824e+31,"cost_growth":1.42,"early_mult":1.0757304,"early_levels":10,"late_mult":1.002},{"index":95,"name":"雷光化虹","stat":"aps","base":5.306111258549305e+31,"cost_growth":1.42,"early_mult":1.040211,"early_levels":10,"late_mult":1.002},{"index":96,"name":"鸿蒙紫气","stat":"atk","base":1.114283364295354e+32,"cost_growth":1.42,"early_mult":1.0757304,"early_levels":10,"late_mult":1.002},{"index":97,"name":"太虚一步","stat":"aps","base":2.3399950650202433e+32,"cost_growth":1.42,"early_mult":1.040211,"early_levels":10,"late_mult":1.002},{"index":98,"name":"开天辟地","stat":"atk","base":4.9139896365425115e+32,"cost_growth":1.42,"early_mult":1.0757304,"early_levels":10,"late_mult":1.002},{"index":99,"name":"万界逍遥","stat":"aps","base":1.0319378236739274e+33,"cost_growth":1.42,"early_mult":1.040211,"early_levels":10,"late_mult":1.002}],"notes":["v0.9（2026-12-27）按方案A测算基线：前50式价格成长1.36，后50式1.42；底价13×2.10^i与前10级/10级后倍率不变。","v0.8（2026-12-24）无限等级/独立指数价：取消每式10级上限与全链共享总价。","自动购买规则见引擎：按已解锁式的下一级/解锁整包 的每灵石对数DPS增幅取值。","2026-12-27 口径校正：批准基线 236.1h 的审阅金标准把速度系后期 late_mult 统一取1.002；正式链同步为 atk/aps late_mult 1.002（原1.0008/1.002混用会使飞升时长失控）。"],"cost_growth_early":1.36,"cost_growth_late":1.42,"cost_growth_switch":50};

/**
 * 《月下问剑》纯逻辑战斗 / 成长引擎  (ui/game-engine.mjs)
 * ---------------------------------------------------------------------------
 * 无 DOM、无第三方依赖、无 Date.now()/Math.random() 的 ES module：
 * 浏览器 `<script type="module">` 直接 import，Node 也能 import。
 * 数值与 `数值模拟/simulate.py`（v0.9 方案A · 百技能链 + 5000层尾段）逐项对齐；所有可调参数都在 state.settings。
 *
 * ── v0.9 方案A（ENGINE_VERSION = "0.9"）────────────────────────────────────────
 *   默认 Cfg：mob_hp0 = 10，mob_growth = 1.04（前 3100 层线性指数），BOSS 血倍率
 *   z < 3100 → 4、z >= 3100 → 2（z = 3100 的 BOSS 即用 2），BOSS 限时恒 30s；
 *   gold_ratio = 0.25，BOSS 金倍 ×10，chain 1..50 式 cost_growth 1.36、51..100 式 1.42。
 *   尾段（z > 3100，TAIL_START = 3100）：
 *     普通怪 HP(z) = 10 × 1.04^3099 × (1.04^0.08)^(z − 3100)（与 HP(3100) 连续）；
 *     BOSS HP = 普通 HP × 2；
 *     击杀金币（普通与 BOSS）该次灵石在原有全部倍率之后再 × 1.002^(z − 3100)；
 *     回灵诀（gold_burst）按 mobMaxHp × gold_ratio × gold_mult × value 结算，不乘尾段金币。
 *   境界不再提供任何时间/修为战斗倍率（对齐 Python realms=()）：REALMS 的 gain 恒为 1.0，
 *   computeStats 的 atk/aps/dps 不含境界乘数。境界改为「本世最高层 max_zone」里程碑：
 *     筑基 20 / 金丹 50 / 元婴 100 / 化神 200 / 炼虚 350 / 合体 500 / 大乘 700 / 渡劫 900 / 飞升 5000。
 *   xp 仍随在线时间累加并保留在存档里，但不参与战斗，也不决定境界；name 仍是 state.realm。
 *   层数上限：MAX_ZONE = ASCENSION_ZONE = 5000。max_zone 可达 5000（进入 5000 层即飞升 realm=9）；
 *   清完 5000 层第 10 只后不再进入 5001，而是留在 5000 层从第 1 只循环（无新 zone 事件）。
 *   转世门槛不变（PRESTIGE_UNLOCK_ZONE = 100）。
 *
 * ── v4 新手门槛（引擎只提供规则与查询；按钮/自动升级 UI 门槛由 UI 用下方判断函数）──────
 *   每一世开局（含转世后）chain_levels 全 0：computeStats 的 atk/aps/dps/power 均为 0，
 *   人物不自动攻击；tapDamage 只剩 TAP_BASE = 1.0（试剑点击）。学会引灵剑式（第 1 式）
 *   任意 1 级后恢复正常公式与自动攻击。
 *   第 1 层前 STARTER_KILLS=3 只怪（击杀前 idx 0..2）且技能链全 0 时，每只基础奖励保底
 *   STARTER_KILL_GOLD=5.0 灵石（在原基础 reward 上取 max，再乘 gold_mult）：三只共得 15，
 *   引灵剑式首级 13，买完余 2。第 4 只起恢复原经济公式，技能链/离线/后续公式不变。
 *   解锁门槛：autoUnlocked / prestigeUnlocked / fruitUnlocked 是 UI 的单一来源；引擎的
 *   autoBuy / 战斗 tick 不硬挡 auto_buy（DEFAULT_SETTINGS.auto_buy 与 createRun 默认仍为
 *   true，纯模拟/旧对拍口径）。UI 新局传 settings.auto_buy:false 并在未解锁时禁用按钮。
 *   auto_skill 同理：DEFAULT_SETTINGS 默认 true 供纯模拟/旧对拍；游戏 UI 新局/旧档恢复
 *   显式传 autoSkill:false，由玩家在手记栏的「自动施放」开关里自行打开（skills-head）。
 *
 * ── 时间模型 ────────────────────────────────────────────────────────────────
 * 逻辑 tick 默认 0.2s（state.settings.tick），与 Python Cfg.dt 相同。
 *   stepRun(state, dt = 0.1)   真实时间推进：把 dt 累加到 state.acc，凑满一个 tick
 *                              就执行一个完整逻辑 tick（战斗/神通/BOSS/购买/快照）。
 *                              帧率无关：累计喂入 0.2/0.4/... 秒与 stepRun(0.2) 等价。
 *   runFor(state, seconds)     精确复刻 Python `simulate(cfg, t_max)` 的绝对值循环：
 *                              while (t < target) { d = min(tick, target - t); tick(d); }
 *                              含最后一次「补齐到 target」的残余小步（Python 在长时间
 *                              累加后 t 会差 ~1e-12，所以会多跑一步满检的小 tick）。
 *                              对拍基准 / 离线用它，结果与 Python 浮点逐位一致。
 *   advanceOffline(state, s)   离线：有效时长 = min(s, 12h) × 离线效率；用 runFor 跑完。
 * 注意：stepRun 只跑完整 tick，不产生 Python 末尾那个 ~1e-12s 的残余 tick；在 1h/2h
 * 等基准点上离散结果（层数、击杀、购买、施法次数、BOSS 超时）与 Python 相同，
 * 连续量只差残余 tick 的 ~1e-9 相对量级。需要严格逐位对拍时请用 runFor。
 *
 * ── State 形状（纯 JSON 可序列化，全部 snake_case，同 Python State 字段名）────────
 *   t number                 已模拟的逻辑时间（秒，同 Python st.t 的累加漂移）
 *   z, idx                  当前层（从 1 起）与层内第 idx 只怪（0..9；idx=9 且 z%10==0 是 BOSS）
 *   gold, xp                灵石（购买技能链）与修为（=在线秒数；v0.9 起仅展示/兼容，不推动境界）
 *   realm                   0 练气 / 1 筑基 … 9 飞升（REALM_NAMES[realm]）；始终 = realmFromZone(max_zone)
 *   chain_levels [100]      百技能链等级（每项 0 起无上限）：偶数 index 加攻击、奇数 index 加速度；
 *                           第 i 式需第 i-1 式达到 10 级才解锁，可回头升级任意已解锁式；转世清零
 *   enemy_hp                当前敌人剩余生命（我方没有生命，不会受伤/战败/闭关）
 *   enemy_is_boss           当前敌人是否 BOSS
 *   boss_elapsed            本只 BOSS 已耗时（秒）
 *   boss_time_bonus         光阴逆流给本只 BOSS 的加时（秒）
 *   max_zone                本轮（本世）到达过的最高层（1..5000），用于境界里程碑与道果
 *   boss_fails, boss_fail_zones  BOSS 超时次数 / {层:次数}（超时只回本层起点重来，不扣资源）
 *   buys                    技能链总购买次数
 *   taps, tap_damage_total  玩家点击次数 / 点击累计伤害（真实扣血，不触发 BOSS 计时）
 *   skill_tiers [8]         神通阶数 0 未解锁 / 1 初悟 / 2 小成 / 3 大成 / 4 圆满
 *   skill_ready [8]         下次可施放时刻（绝对 t；阵亡/换层不重置）
 *   skill_until [8]         增益结束时刻（绝对 t）
 *   skill_casts [8]         各神通累计施放次数（整世累计，不随换层清零）
 *   prestige_mult           先天道体全属性乘数（=1.1^dao_level）
 *   prestige_count          已完成的转世次数（=自动解锁神通个数上限）
 *   dao_level               先天道体等级
 *   wallet                  当前可用道果
 *   total_fruit             累计获得道果
 *   offline_level           已购买的离线上课档数（0..8 → OFFLINE_RATES）
 *   settings {...}          全部可调参数（见 DEFAULT_SETTINGS；snake_case 同 Python Cfg）
 *   acc                      stepRun 尚未凑满一个 tick 的真实秒数余量
 *   next_buy, next_snapshot 自动购买 / 快照的下一个节拍（绝对 t）
 *   last_progress_t         最近一次刷新最高层的时刻
 *   last_buy               最近一次购买记录 {t,key,name,level,cost,auto} 或 null
 *   log []                  快照记录（默认每 300s 一条；同 Python log 字段）
 *   events []               最近事件环形缓冲（最多 settings.max_events 条，默认 100）
 *   event_seq               事件自增序号（events[].seq 与之对应，可用于增量轮询）
 *
 * ── 导出 API ────────────────────────────────────────────────────────────────
 *   常量  ENGINE_VERSION("0.9"), TICK, BUY_EVERY, DEFAULT_SETTINGS,
 *         REALM_ZONE_THRESHOLDS([20,50,100,200,350,500,700,900,5000]), ASCENSION_ZONE(5000),
 *         MAX_ZONE(5000), REALMS, REALM_NAMES,
 *         TAIL_START(3100), TAIL_HP_GROWTH(1.04^0.08), TAIL_GOLD_GROWTH(1.002), TAIL_BOSS_HP_MULT(2.0),
 *         SKILL_CHAIN, CHAIN_COUNT, CHAIN_UNLOCK_LEVEL, TAP_RATIO, TAP_BASE,
 *         SKILLS, SKILL_COUNT, SKILL_TIER_NAMES, SKILL_UPGRADE_COSTS,
 *         OFFLINE_COSTS, OFFLINE_RATES, OFFLINE_CAP_SECONDS, OFFLINE_CAP_HOURS, DAO_MULT,
 *         STARTER_KILLS, STARTER_KILL_GOLD, AUTO_UNLOCK_ZONE, PRESTIGE_UNLOCK_ZONE,
 *         FRUIT_UNLOCK_PRESTIGES
 *   autoUnlocked(state) / prestigeUnlocked(state) / fruitUnlocked(state)  解锁门槛（见上）→ boolean
 *   createRun(opts?)            新建一世。opts 见下方 createRun 注释。→ state
 *   stepRun(state, dt=0.1)      真实时间推进（累加器）。→ state
 *   runFor(state, seconds, opts?) 绝对值目标循环（Python simulate 对拍口径）。→ state
 *   advanceOffline(state, seconds, opts?)  离线推进，原地修改 state。→ 报告对象
 *   getChainInfo(state)         百技能链的当前可买技能 / 100 项 roster / 总进度 → {...}
 *   buyChain(state)             手动买链首技能下一级。→ {ok, index, name, stat, level, cost, ...}
 *   computeStats(state)         常态面板属性（不含神通增益）。→ {atk, aps, dps, power, realm...}
 *   computeCombatStats(state)   当前生效中的神通增益后的战斗属性。→ {atk, aps, dps, gold_mult, damage_mult}
 *   tapDamage(state) / tapEnemy(state)  点击伤害公式 / 真实扣当前妖血并结算击杀。→ 数值 / {damage,killed,...}
 *   getSkillInfo(state, index) / getSkills(state) 神通阶数/效果/冷却/剩余时间/升阶价 → info / [info]
 *   getRealmInfo(state)         境界里程碑进度 → {realm,name,max_zone,xp,realm_mult,gain,
 *                               ascended,ascension_zone,next:{index,name,need_zone,remaining_zones,gain}|null}
 *   realmFromZone(maxZone)      层数 → 境界索引 0..9（纯函数）
 *   recentEvents(state, opts?)  最近事件（since seq / limit / types 过滤）→ []
 *   applyPrestige(state, opts?) 转世：结算道果、自动解锁、重置本世；默认不花道果
 *                              （opts.autoSpend === true 才按 spendWisdom 旧语义消费）。→ 报告
 *   prestigeQuote(state)        转世预览（可得道果等）→ {...}
 *   spendWisdom(state)          可选的一键悟道工具（不会被默认 applyPrestige 调用）：
 *                              道体 → 最便宜的神通升阶 → 买得起的离线档。→ 报告
 *   fruitFor(z) / daoCost(level) / buyDao(wallet, level)   道果公式（纯函数）
 *   unlockedSkillTiers(prestigeCount) / skillTierValue(i,tier) / skillCooldown(i,tier)
 *   mobMaxHp(z,settings?) / bossHpMultAt(z,settings?) / enemyMaxHp(state,z?,boss?)
 *   realmMult(maxZone,settings?)  仅兼容保留：恒 {mult:1.0, realm:realmFromZone(maxZone)}（v0.9 无境界倍率）
 *   chainTotalLevels / chainCostAt / chainNextCost
 *   cloneState(state)           JSON 深拷贝（用于分叉存档）
 *
 * ── 事件（state.events / recentEvents）──────────────────────────────────────
 *   {seq, t, type, ...}  type ∈
 *     'realm' {realm,name,gain,max_zone}  境界里程碑突破（max_zone 首次跨过阈值；gain 恒 1.0）
 *     'cast'  {skill,key,name,tier,value} 自动施放神通
 *     'kill'  {z,slot,boss,reward} 击杀（slot 1..10 为层内第几只）
 *     'zone'  {z}                         清层并刷新最高层
 *     'boss_timeout' {z,elapsed,limit}    BOSS 30s(+加时) 超时，回本层起点
 *     'buy'   {index,key,name,level,cost,auto}  购买技能链（auto=false 为手动 buyChain）
 *     'offline' {real_seconds,effective_seconds,efficiency,max_zone,chain_total}
 *     'prestige' {fruit,prestige_count,dao_level,prestige_mult}
 *   最近一次购买另见 state.last_buy（自动购买结果）；累计计数见 state.buys。
 *
 * ── 自检 ────────────────────────────────────────────────────────────────────
 *   node ui/checks/verify-engine.mjs     （与 Python simulate.py 的实时对拍见脚本）
 */


const ENGINE_VERSION = "0.9";

/** 新手门槛（v4）：第 1 层前 STARTER_KILLS 只怪、技能链全 0 时，每只基础奖励保底 STARTER_KILL_GOLD 灵石。 */
const STARTER_KILLS = 3;
const STARTER_KILL_GOLD = 5.0;
/** 自动升级（auto_buy）开放门槛：state.max_zone >= AUTO_UNLOCK_ZONE。仅 UI 判断，引擎不硬挡 auto_buy。 */
const AUTO_UNLOCK_ZONE = 30;
/** 转世开放门槛：state.max_zone >= PRESTIGE_UNLOCK_ZONE。 */
const PRESTIGE_UNLOCK_ZONE = 100;
/** 道果阁开放门槛：state.prestige_count >= FRUIT_UNLOCK_PRESTIGES（第一次转世之后）。 */
const FRUIT_UNLOCK_PRESTIGES = 1;
/** 战斗倍速：1× 常开；2× 最高层达 10 层解锁；3× 最高层达 50 层解锁。与 auto 门槛一样逐世重置。 */
const SPEED_VALUES = Object.freeze([1, 2, 3]);
const SPEED_UNLOCK_ZONES = Object.freeze({ 1: 0, 2: 10, 3: 50 });

/** 默认逻辑 tick（秒），同 Python Cfg.dt。 */
const TICK = 0.2;
/** 默认自动购买节拍（秒），同 Python Cfg.buy_every。 */
const BUY_EVERY = 0.2;
/** 先天道体每级全属性乘数。 */
const DAO_MULT = 1.1;
/** 每级道体价格底数 / 涨幅（daoCost 用）。 */
const DAO_COST_BASE = 2.0;
const DAO_COST_GROWTH = 1.22;
/** 离线上课：有效时长封顶 12h。 */
const OFFLINE_CAP_HOURS = 12;
const OFFLINE_CAP_SECONDS = OFFLINE_CAP_HOURS * 3600;
/** 已购买离线档数 → 有效时长百分比（索引=offline_level，0..8）。 */
const OFFLINE_COSTS = Object.freeze([8, 12, 24, 40, 60, 85, 120, 160]);
const OFFLINE_RATES = Object.freeze([30, 35, 40, 50, 60, 70, 80, 90, 100]);
/** 神通升阶价格：初悟→小成 / 小成→大成 / 大成→圆满（索引=tier-1）。 */
const SKILL_UPGRADE_COSTS = Object.freeze([2, 3, 5]);
const SKILL_TIER_NAMES = Object.freeze(["未解锁", "初悟", "小成", "大成", "圆满"]);

/**
 * v0.9 方案A 尾段参数（HP 增长与金币增长在 z > TAIL_START 时生效；Boss 倍率从 z >= TAIL_START 切换）。
 * 旧版（<= 3100 层）保持线性指数：mobMaxHp = mob_hp0 × mob_growth^(z-1)，Boss × boss_hp_mult。
 */
const TAIL_START = 3100;
/** 尾段 HP 有效增长率 α：普通 HP(z) = 10 × 1.04^3099 × (1.04^α)^(z-3100)，α = 0.08。 */
const TAIL_HP_ALPHA = 0.08;
/** 尾段 HP 逐层增长倍率 = 1.04^0.08（同 Python Cfg.tail_hp_growth 默认值 1.003142584650508）。 */
const TAIL_HP_GROWTH = Math.pow(1.04, TAIL_HP_ALPHA);
/** 尾段金币每层增长倍率：z > TAIL_START 的击杀灵石额外 × TAIL_GOLD_GROWTH^(z - TAIL_START)。 */
const TAIL_GOLD_GROWTH = 1.002;
/** z >= TAIL_START 的 BOSS 血倍率（z < TAIL_START 用 settings.boss_hp_mult，默认 4）。 */
const TAIL_BOSS_HP_MULT = 2.0;
/** 飞升线 / 层数上限：max_zone 可达 5000，进入 5000 层即飞升（境界索引 9）。 */
const ASCENSION_ZONE = 5000;
/** 本世层数上限（= ASCENSION_ZONE；正常玩法 z / max_zone 不会超过它）。 */
const MAX_ZONE = ASCENSION_ZONE;
/**
 * 心魔境界对应层数（本世最高层 max_zone 达标后，才可主动挑战对应心魔）：
 * 筑基 30 / 金丹 80 / 元婴 150 / 化神 250 / 炼虚 400 / 合体 600 / 大乘 900 / 渡劫 1300 / 飞升 5000。
 * 注意：达到层数只解锁挑战资格；境界只在玩家主动击败对应心魔后晋升（不再按 max_zone 自动升境）。
 */
const REALM_ZONE_THRESHOLDS = Object.freeze([30, 80, 150, 250, 400, 600, 900, 1300, 5000]);
/**
 * 境界表（心魔版）：每项 {name, zone, need_zone, gain}：zone/need_zone 为挑战该境界心魔所需的本世最高层
 * max_zone；gain 恒 1.0（境界仍不提供任何战斗/时间倍率）。
 */
const REALMS = Object.freeze(
  ["筑基", "金丹", "元婴", "化神", "炼虚", "合体", "大乘", "渡劫", "飞升"].map((name, i) =>
    Object.freeze({ name, zone: REALM_ZONE_THRESHOLDS[i], need_zone: REALM_ZONE_THRESHOLDS[i], gain: 1.0 })
  )
);
/** 境界显示名，索引 = state.realm（0 练气 + REALMS）。 */
const REALM_NAMES = Object.freeze(["练气", ...REALMS.map((r) => r.name)]);

/**
 * 百技能链（v0.8）：100 式，每一式可无限升级；第 i 式需第 i-1 式达到 10 级才解锁。
 * 每式有独立底价与指数价：cost(i, lv→lv+1) = round(base_i × cost_growth_i ^ lv)。
 * 前 early_levels 级每级乘 early_mult，之后每级乘 late_mult（攻击/速度分开）。
 * 数据唯一来源是 ui/chain-v2.json（由 tools/build-chain-data.mjs 生成 chain-data.mjs）。
 */
const CHAIN_UNLOCK_LEVEL = CHAIN_DATA.unlock_level;
const SKILL_CHAIN = Object.freeze(CHAIN_DATA.skills.map((s, i) => Object.freeze({
  index: i, name: s.name, stat: s.stat, stat_name: s.stat === "atk" ? "攻击" : "速度",
  base: s.base, cost_growth: s.cost_growth, early_mult: s.early_mult,
  early_levels: s.early_levels, late_mult: s.late_mult,
})));
const CHAIN_COUNT = SKILL_CHAIN.length;
/** 点击伤害 = TAP_BASE + TAP_RATIO × 当前最终 DPS × 易伤倍率（不取整，显示时再格式化）。 */
const TAP_RATIO = 0.05;
const TAP_BASE = 1.0;

/**
 * 八神通（顺序即 state.skill_tiers 索引与自动施放检查顺序）。
 *   unlock: 第几转自动解锁（1..8）；base: 初悟阶主效果；每升一阶 ×1.25；圆满(tier4) 冷却 ×0.8。
 *   kind: atk_buff | speed_buff | nuke | vuln | gold_burst | boss_time | gold_buff | all_buff
 *   condition: always | boss
 */
const SKILLS = Object.freeze([
  Object.freeze({ index: 0, key: "swordgate", name: "剑开天门", unlock: 1, kind: "atk_buff", base: 2.0, duration: 8.0, cooldown: 45.0, condition: "always" }),
  Object.freeze({ index: 1, key: "starchase", name: "追星赶月", unlock: 2, kind: "speed_buff", base: 2.0, duration: 8.0, cooldown: 45.0, condition: "always" }),
  Object.freeze({ index: 2, key: "one_thought", name: "一念问天", unlock: 3, kind: "nuke", base: 6.0, duration: 0.0, cooldown: 60.0, condition: "always" }),
  Object.freeze({ index: 3, key: "vajra", name: "金刚裂甲", unlock: 4, kind: "vuln", base: 0.40, duration: 10.0, cooldown: 60.0, condition: "always" }),
  Object.freeze({ index: 4, key: "spring", name: "回灵诀", unlock: 5, kind: "gold_burst", base: 6.0, duration: 0.0, cooldown: 60.0, condition: "always" }),
  Object.freeze({ index: 5, key: "timeflow", name: "光阴逆流", unlock: 6, kind: "boss_time", base: 4.0, duration: 0.0, cooldown: 60.0, condition: "boss" }),
  Object.freeze({ index: 6, key: "treasure", name: "聚宝诀", unlock: 7, kind: "gold_buff", base: 2.5, duration: 12.0, cooldown: 60.0, condition: "always" }),
  Object.freeze({ index: 7, key: "cosmic", name: "法天象地", unlock: 8, kind: "all_buff", base: 1.5, duration: 10.0, cooldown: 90.0, condition: "always" }),
]);
const SKILL_COUNT = SKILLS.length;

/**
 * 全部可调参数（同 Python Cfg 的 snake_case 字段，另加 JS 侧运行参数）。
 * createRun(opts) 可用 opts.settings 局部覆盖，或用 camelCase 常用别名：
 *   tick, buyEvery, snapshotEvery, maxBuysPerTick, autoBuy, autoSkill, maxEvents
 * v0.9 尾段字段（同 Python Cfg）：tail_start=3100, tail_hp_growth=1.04^0.08=1.003142584650508,
 *   tail_reward_growth=1.002, tail_boss_mult=2.0。
 */
const DEFAULT_SETTINGS = Object.freeze({
  // 逻辑节拍
  tick: TICK, buy_every: BUY_EVERY, max_buys_per_tick: 500, snapshot_every: 300,
  auto_buy: true, auto_skill: true, max_events: 100,
  // 基础面板（我方只有攻击、速度；没有生命）
  base_atk: 10.0, base_aps: 1.0,
  // 怪物（每 10 层第 10 只为 BOSS；BOSS 30 秒限时；v0.9：mob_growth 1.04、前段 BOSS ×4）
  mob_hp0: 10.0, mob_growth: 1.04, mobs_per_zone: 10, boss_every: 10,
  boss_hp_mult: 4.0, boss_timer: 30.0, boss_gold_mult: 10.0, gold_ratio: 0.25,
  // v0.9 尾段（z > tail_start 的 HP/金币增长；z >= tail_start 的 BOSS 血倍率）
  tail_start: 3100, tail_hp_growth: Math.pow(1.04, 0.08), tail_reward_growth: 1.002, tail_boss_mult: 2.0,
  // 点击伤害系数（保底 1；与攻击×速度正相关）
  tap_ratio: TAP_RATIO,
});

// ───────────────────────── 小工具 ─────────────────────────

function zeros8() {
  return [0, 0, 0, 0, 0, 0, 0, 0];
}

/** JSON 深拷贝：用于分叉存档 / 测试。 */
function cloneState(state) {
  return JSON.parse(JSON.stringify(state));
}

function snapshotEnabled(snapEvery) {
  return typeof snapEvery === "number" && snapEvery > 0 && Number.isFinite(snapEvery) ? snapEvery : Infinity;
}

/** 技能链已买总级数（无上限）。 */
function chainTotalLevels(S) {
  let n = 0;
  for (let i = 0; i < CHAIN_COUNT; i++) n += S.chain_levels[i] || 0;
  return n;
}

/** 某式已到 lv 级时，由该式带来的累计倍率（前 early_levels 级 early_mult，之后 late_mult）。 */
function chainSkillMult(sk, lv) {
  if (!(lv > 0)) return 1.0;
  const early = Math.min(lv, sk.early_levels);
  const late = Math.max(0, lv - sk.early_levels);
  return Math.pow(sk.early_mult, early) * Math.pow(sk.late_mult, late);
}

/** 买第 i 式下一级（lv→lv+1）的价格；各式的价签互相独立。 */
function chainCostAt(i, lv) {
  const sk = SKILL_CHAIN[i];
  if (!sk) return NaN;
  return Math.round(sk.base * Math.pow(sk.cost_growth, lv));
}

/** 当前已解锁的最大编号（前沿）：0 号始终解锁；i 号需 i-1 号达到 10 级。 */
function chainFrontier(S) {
  let k = 0;
  while (k + 1 < CHAIN_COUNT && (S.chain_levels[k] || 0) >= CHAIN_UNLOCK_LEVEL) k += 1;
  return k;
}

/** 兼容旧名：返回已解锁的最大编号（不再是“第一个未满 10 级的”）。 */
function chainUnlockedIndex(S) {
  return chainFrontier(S);
}

/** 第 i 式下一级的价格；不给 i 时取当前前沿式的下一级。 */
function chainNextCost(S, i = chainFrontier(S)) {
  return chainCostAt(i, S.chain_levels[i] || 0);
}

/** 把前沿式从当前等级升到解锁下一式（10 级）的整包总价。 */
function chainBundleCost(S, i = chainFrontier(S)) {
  const lv = S.chain_levels[i] || 0;
  if (lv >= CHAIN_UNLOCK_LEVEL) return 0;
  let sum = 0;
  for (let k = lv; k < CHAIN_UNLOCK_LEVEL; k++) sum += chainCostAt(i, k);
  return sum;
}

// ───────────────────────── 纯公式 ─────────────────────────

/**
 * 层 z（1 起）普通怪最大生命（v0.9 方案A）。
 *   z <= TAIL_START：mob_hp0 × mob_growth^(z-1)
 *   z >  TAIL_START：mob_hp0 × mob_growth^(TAIL_START-1) × (mob_growth^TAIL_HP_ALPHA)^(z-TAIL_START)
 * 默认即 HP(z) = 10 × 1.04^3099 × (1.04^0.08)^(z-3100)，在 z=3100/3101 与 HP(3100)=10×1.04^3099 连续。
 */
function tailStartOf(G) {
  return Number.isFinite(G.tail_start) ? G.tail_start : TAIL_START;
}
function tailHpGrowthOf(G) {
  if (Number.isFinite(G.tail_hp_growth) && G.tail_hp_growth > 0) return G.tail_hp_growth;
  const growth = Number.isFinite(G.mob_growth) ? G.mob_growth : 1.04;
  return Math.pow(growth, TAIL_HP_ALPHA);
}
function tailRewardGrowthOf(G) {
  return Number.isFinite(G.tail_reward_growth) ? G.tail_reward_growth : TAIL_GOLD_GROWTH;
}
function mobMaxHp(z, G = DEFAULT_SETTINGS) {
  const tailStart = tailStartOf(G);
  if (z <= tailStart) return G.mob_hp0 * Math.pow(G.mob_growth, z - 1);
  return G.mob_hp0 * Math.pow(G.mob_growth, tailStart - 1) * Math.pow(tailHpGrowthOf(G), z - tailStart);
}

/** 层 z 的 BOSS 血倍率：z < tail_start 用 settings.boss_hp_mult（默认 4）；z >= tail_start 用 ×tail_boss_mult（默认 2）。 */
function bossHpMultAt(z, G = DEFAULT_SETTINGS) {
  if (z < tailStartOf(G)) return G.boss_hp_mult;
  return Number.isFinite(G.tail_boss_mult) ? G.tail_boss_mult : TAIL_BOSS_HP_MULT;
}

/** 怪物最大生命（含 BOSS 倍率：z<3100 ×boss_hp_mult，z>=3100 ×2）。 */
function enemyMaxHp(state, z = state.z, boss = state.enemy_is_boss) {
  const G = state.settings;
  return mobMaxHp(z, G) * (boss ? bossHpMultAt(z, G) : 1.0);
}

/** 层数 → 境界里程碑索引 0..9（纯函数；0 练气，1 筑基 … 9 飞升）。 */
function realmFromZone(maxZone) {
  let realm = 0;
  for (let i = 0; i < REALM_ZONE_THRESHOLDS.length; i++) {
    if (maxZone >= REALM_ZONE_THRESHOLDS[i]) realm = i + 1;
    else break;
  }
  return realm;
}

/** 心魔副本的本世临时状态（放在 state.heart；转世/新局重置）。 */
function newHeart() {
  return { active: false, hp: 0.0, elapsed: 0.0, time_bonus: 0.0, fails: 0 };
}

function heartOf(S) {
  if (!S.heart || typeof S.heart !== "object") S.heart = newHeart();
  return S.heart;
}

/** 第 realmIndex 个心魔（1 筑基 … 9 飞升）的最大生命 = 对应层的 BOSS 血量（同血同 30 秒限时）。 */
function heartEnemyMaxHp(state, realmIndex) {
  const idx = realmIndex === undefined ? Math.max(0, Math.floor(state.realm || 0)) + 1 : realmIndex;
  if (!Number.isInteger(idx) || idx < 1 || idx > REALM_ZONE_THRESHOLDS.length) return 0;
  return enemyMaxHp(state, REALM_ZONE_THRESHOLDS[idx - 1], true);
}

/** 当前境界的下一个心魔是否已由本世最高层解锁挑战资格（未到层数不可越阶）。 */
function heartUnlocked(state) {
  const realm = Math.max(0, Math.min(REALM_ZONE_THRESHOLDS.length, Math.floor(state.realm || 0)));
  if (realm >= REALM_ZONE_THRESHOLDS.length) return false;
  return (state.max_zone || 1) >= REALM_ZONE_THRESHOLDS[realm];
}

/**
 * 心魔副本 UI 视图（只读）：
 *   next_index/next_name = 下一个可挑战的境界（已飞升则 null）；
 *   need_zone = 对应关卡门槛；unlocked = max_zone 是否达到；can_start = 现在可开始挑战；
 *   active 时 hp/max_hp/elapsed/limit/remaining 是心魔自己的数据；main 敌人保持不变。
 */
function getHeartInfo(state) {
  const h = state.heart || newHeart();
  const realm = Math.max(0, Math.min(REALMS.length, Math.floor(state.realm || 0)));
  const done = realm >= REALMS.length;
  const nextRow = done ? null : REALMS[realm];
  const idx = done ? null : realm + 1;
  const zone = nextRow ? nextRow.need_zone : null;
  const unlocked = !!nextRow && (state.max_zone || 1) >= zone;
  const active = !!h.active && !done;
  const maxHp = done ? 0 : heartEnemyMaxHp(state, idx);
  const baseTimer = (state.settings && state.settings.boss_timer) || 30;
  const limit = baseTimer + (h.time_bonus || 0);
  return {
    realm, active, done, unlocked,
    next_index: idx,
    next_name: nextRow ? nextRow.name : null,
    need_zone: zone,
    remaining_zones: nextRow ? Math.max(0, zone - (state.max_zone || 1)) : 0,
    can_start: !done && unlocked && !active,
    hp: active ? Math.max(0, h.hp || 0) : 0,
    max_hp: maxHp,
    elapsed: active ? (h.elapsed || 0) : 0,
    limit,
    remaining: active ? Math.max(0, limit - (h.elapsed || 0)) : baseTimer,
    time_bonus: h.time_bonus || 0,
    fails: h.fails || 0,
    ascension_zone: ASCENSION_ZONE,
  };
}

/**
 * 主动开启下一层心魔挑战。只改 state，不自动把普通战斗的层数/敌人重置。
 * 到层数门槛才解锁；已飞升/已激活则不可再开；本次血量重置为满，bonus 归零。
 */
function startHeart(state) {
  const h = heartOf(state);
  const info = getHeartInfo(state);
  if (info.done) return { ok: false, reason: "ascended" };
  if (h.active) return { ok: false, reason: "already_active" };
  if (!info.unlocked) return { ok: false, reason: "locked", need_zone: info.need_zone, max_zone: state.max_zone };
  h.active = true;
  h.hp = heartEnemyMaxHp(state, info.next_index);
  h.elapsed = 0.0;
  h.time_bonus = 0.0;
  pushEvent(state, "heart_start", {
    realm: info.next_index, name: info.next_name, zone: info.need_zone,
    hp: h.hp, limit: (state.settings && state.settings.boss_timer) || 30,
  });
  return { ok: true, realm: info.next_index, name: info.next_name, zone: info.need_zone, hp: h.hp };
}

/** 中途退出心魔副本（不扣层数/不算失败）。主战斗的敌人仍在原位，回来继续。 */
function leaveHeart(state) {
  const h = heartOf(state);
  if (!h.active) return { ok: false, reason: "not_active" };
  const info = getHeartInfo(state);
  h.active = false;
  h.hp = 0.0;
  h.elapsed = 0.0;
  h.time_bonus = 0.0;
  pushEvent(state, "heart_leave", { realm: info.next_index, name: info.next_name });
  return { ok: true };
}

/** 心魔战胜利（内部）：主动通关才把 state.realm 推到下一境；不改层数，不给道果或灵石。 */
function winHeart(S) {
  const h = heartOf(S);
  const info = getHeartInfo(S);
  if (!h.active || info.done) return false;
  h.active = false;
  h.hp = 0.0;
  h.elapsed = 0.0;
  h.time_bonus = 0.0;
  S.realm = info.next_index;
  pushEvent(S, "heart_win", {
    realm: S.realm, name: REALM_NAMES[S.realm], zone: info.need_zone,
    max_zone: S.max_zone, ascended: S.realm >= REALMS.length,
  });
  return true;
}

/**
 * @deprecated v0.9：境界不再提供时间/修为战斗倍率（对齐 realms=()），mult 恒为 1.0。
 * 兼容保留：第一个参数按「本世最高层 max_zone」解释，返回 {mult: 1.0, realm: realmFromZone(maxZone)}。
 */
function realmMult(maxZone, settings = DEFAULT_SETTINGS) {
  void settings;
  return { mult: 1.0, realm: realmFromZone(maxZone) };
}

/** 某神通在指定阶的主要数值：初悟 base，每升一阶 ×1.25；未解锁为 0。 */
function skillTierValue(index, tier) {
  if (!(tier > 0)) return 0.0;
  return SKILLS[index].base * Math.pow(1.25, tier - 1);
}

/** 某神通在指定阶的冷却：圆满（tier>=4）×0.8。 */
function skillCooldown(index, tier) {
  return SKILLS[index].cooldown * (tier >= 4 ? 0.8 : 1.0);
}

/** 转世次数自动解锁的神通初始阶（前 min(count,8) 个为 1 初悟，其余 0）。 */
function unlockedSkillTiers(prestigeCount) {
  const out = zeros8();
  const n = Math.min(Math.max(0, Math.floor(prestigeCount || 0)), SKILL_COUNT);
  for (let i = 0; i < n; i++) out[i] = 1;
  return out;
}

/** 本轮最高层 → 先天道果：floor((z/5)^1.25 + 1e-12)。 */
function fruitFor(zMax) {
  return Math.floor(Math.pow(zMax / 5.0, 1.25) + 1e-12);
}

/**
 * 解锁门槛判断（纯函数，UI 的单一来源；引擎不据此硬挡 autoBuy/战斗）。
 *   自动升级按钮：本轮最高层 >= AUTO_UNLOCK_ZONE(30) 才开放；完成首次转世后永久开放。
 *   转世按钮：    本轮最高层 >= PRESTIGE_UNLOCK_ZONE(100) 才开放。
 *   道果阁：      完成至少 FRUIT_UNLOCK_PRESTIGES(1) 次转世后才开放。
 */
function autoUnlocked(S) {
  return (S.prestige_count || 0) >= 1 || S.max_zone >= AUTO_UNLOCK_ZONE;
}
function prestigeUnlocked(S) {
  return S.max_zone >= PRESTIGE_UNLOCK_ZONE;
}
function fruitUnlocked(S) {
  return (S.prestige_count || 0) >= FRUIT_UNLOCK_PRESTIGES;
}
/** 战斗倍速是否已解锁（UI 的单一来源；实际倍速由 UI 把 stepRun 的 dt 乘上该倍率）。 */
function speedUnlocked(S, mult) {
  const m = Number(mult);
  return SPEED_VALUES.indexOf(m) >= 0
    && ((S.prestige_count || 0) >= 1 || S.max_zone >= SPEED_UNLOCK_ZONES[m]);
}
/** 本轮此刻允许选的最大倍速（1 / 2 / 3）。 */
function maxSpeedUnlocked(S) {
  if ((S.prestige_count || 0) >= 1) return 3;
  return S.max_zone >= SPEED_UNLOCK_ZONES[3] ? 3 : S.max_zone >= SPEED_UNLOCK_ZONES[2] ? 2 : 1;
}

/** 先天道体第 level 级（从 1 起）的价格：int(2.0 * 1.22^(level-1) + 0.5)。 */
function daoCost(level) {
  return Math.trunc(DAO_COST_BASE * Math.pow(DAO_COST_GROWTH, level - 1) + 0.5);
}

/** 用道果把先天道体升到买不起为止（纯函数）。→ {wallet, level, spent, bought} */
function buyDao(wallet, level) {
  let w = wallet;
  let lv = level;
  const start = lv;
  while (daoCost(lv + 1) <= w) {
    w -= daoCost(lv + 1);
    lv += 1;
  }
  return { wallet: w, level: lv, spent: wallet - w, bought: lv - start };
}

// ───────────────────────── 事件 ─────────────────────────

function pushEvent(S, type, data) {
  const G = S.settings;
  const ev = Object.assign({ seq: ++S.event_seq, t: S.t, type }, data);
  S.events.push(ev);
  const max = G.max_events | 0;
  if (max <= 0) {
    S.events.length = 0;
  } else if (S.events.length > max) {
    S.events.splice(0, S.events.length - max);
  }
  return ev;
}

/**
 * 取最近事件（只读引用，勿修改返回对象）。
 * opts: { since?: number（只返回 seq > since）, limit?: number（默认 50，<=0 表示全部）, types?: string|string[] }
 */
function recentEvents(state, opts = {}) {
  const since = opts.since === undefined ? -Infinity : opts.since;
  const types = opts.types === undefined ? null : Array.isArray(opts.types) ? opts.types : [opts.types];
  const limit = opts.limit === undefined ? 50 : opts.limit;
  let out = [];
  for (const ev of state.events) {
    if (ev.seq <= since) continue;
    if (types && !types.includes(ev.type)) continue;
    out.push(ev);
  }
  if (limit > 0 && out.length > limit) out = out.slice(out.length - limit);
  return out;
}

// ───────────────────────── 面板属性 ─────────────────────────

/**
 * 常态面板属性（不含神通短时增益；同 Python stats()）。
 * → {atk, aps, dps, power, realm, realm_mult, realm_name}
 *   没有生命；dps = atk*aps；战力 power 直接取 dps（唯一输出维度）。
 *   v4 新手门槛：技能链总级为 0（开局 / 每次转世后）时 atk/aps/dps/power 全为 0，人物不自动攻击；
 *   学会任意 1 级技能链后恢复正常公式。
 *   心魔版：境界不再提供战斗倍率（realm_mult 恒 1.0）；realm / realm_name 取 state.realm
 *   （由玩家主动击败心魔后晋升，不由 max_zone 自动改变）。atk/aps/dps 只含技能链 × 转世倍率。
 */
function computeStats(S) {
  const G = S.settings;
  let atkM = 1.0;
  let apsM = 1.0;
  for (let i = 0; i < CHAIN_COUNT; i++) {
    const lv = S.chain_levels[i] || 0;
    if (lv <= 0) continue;
    const f = chainSkillMult(SKILL_CHAIN[i], lv);
    if (SKILL_CHAIN[i].stat === "atk") atkM *= f;
    else apsM *= f;
  }
  const realm = Math.max(0, Math.min(REALM_NAMES.length - 1, Math.floor(S.realm || 0)));
  const learned = chainTotalLevels(S) > 0;
  const atk = learned ? G.base_atk * atkM * S.prestige_mult : 0;
  const aps = learned ? G.base_aps * apsM * S.prestige_mult : 0;
  const dps = atk * aps;
  return {
    atk, aps, dps, power: dps,
    realm, realm_mult: 1.0, realm_name: REALM_NAMES[realm],
  };
}

/**
 * 当前生效中的神通增益后的战斗属性。
 * → {atk, aps, dps, gold_mult, damage_mult}
 *   damage_mult 是施加到敌人身上的易伤倍率（金刚裂甲 1+value）。
 */
function computeCombatStats(S) {
  const b = computeStats(S);
  let atkM = 1.0;
  let apsM = 1.0;
  let omni = 1.0;
  let goldM = 1.0;
  let vulnMult = 1.0;
  for (let i = 0; i < SKILL_COUNT; i++) {
    const tier = S.skill_tiers[i] || 0;
    if (tier <= 0 || S.t >= S.skill_until[i]) continue;
    const value = skillTierValue(i, tier);
    const kind = SKILLS[i].kind;
    if (kind === "atk_buff") atkM *= value;
    else if (kind === "speed_buff") apsM *= value;
    else if (kind === "all_buff") omni *= value;
    else if (kind === "gold_buff") goldM *= value;
    else if (kind === "vuln") vulnMult *= 1.0 + value;
  }
  const atk2 = b.atk * atkM * omni;
  const aps2 = b.aps * apsM * omni;
  const dps2 = atk2 * aps2;
  return { atk: atk2, aps: aps2, dps: dps2, gold_mult: goldM, damage_mult: vulnMult };
}

// ───────────────────────── 战斗内部：新怪 / 新层 / 神通 ─────────────────────────

function isBossSlot(S) {
  const G = S.settings;
  return S.z % G.boss_every === 0 && S.idx === G.mobs_per_zone - 1;
}

function newEnemy(S) {
  S.enemy_is_boss = isBossSlot(S);
  S.enemy_hp = enemyMaxHp(S, S.z, S.enemy_is_boss);
  S.boss_elapsed = 0.0;
  S.boss_time_bonus = 0.0;
}

/** 从本层第 1 只怪重新开始（同 Python _start_zone；没有生命要回）。 */
function startZone(S) {
  S.idx = 0;
  newEnemy(S);
}

/** 按神通顺序检查自动条件：冷却就绪（t+1e-9>=ready）且满足条件就立即施放。 */
function tryCastSkills(S) {
  const G = S.settings;
  if (G.auto_skill === false) return;
  const heartOn = !!(S.heart && S.heart.active);
  let any = false;
  for (let i = 0; i < SKILL_COUNT; i++) {
    if ((S.skill_tiers[i] || 0) > 0) {
      any = true;
      break;
    }
  }
  if (!any) return;
  for (let i = 0; i < SKILL_COUNT; i++) {
    const sk = SKILLS[i];
    const tier = S.skill_tiers[i] || 0;
    if (tier <= 0 || S.t + 1e-9 < S.skill_ready[i]) continue;
    const cond = sk.condition;
    if (cond === "boss") {
      if (!(S.enemy_is_boss || heartOn)) continue;
      if (heartOn ? S.heart.time_bonus > 0 : S.boss_time_bonus > 0) continue;
    }
    const value = skillTierValue(i, tier);
    const kind = sk.kind;
    if (kind === "atk_buff" || kind === "speed_buff" || kind === "vuln" || kind === "gold_buff") {
      S.skill_until[i] = S.t + sk.duration;
    } else if (kind === "all_buff") {
      S.skill_until[i] = S.t + sk.duration;
    } else if (kind === "nuke") {
      const now = computeCombatStats(S);
      if (heartOn) S.heart.hp -= now.dps * value * now.damage_mult;
      else S.enemy_hp -= now.dps * value * now.damage_mult;
    } else if (kind === "gold_burst") {
      // 回灵诀：按当前层 mobMaxHp × gold_ratio × gold_mult × value；v0.9 明确不乘尾段金币倍率。
      const now = computeCombatStats(S);
      // 心魔战里主战斗的 z 冻结，用「对应心魔的门槛层」作金币基值，避免拿 z=5000 刷回灵诀。
      const targetZone = heartOn ? REALM_ZONE_THRESHOLDS[Math.max(0, Math.min(REALMS.length - 1, Math.floor(S.realm || 0)))] : S.z;
      S.gold += mobMaxHp(targetZone, G) * G.gold_ratio * now.gold_mult * value;
    } else if (kind === "boss_time") {
      if (heartOn) S.heart.time_bonus += value;
      else S.boss_time_bonus += value;
    }
    S.skill_ready[i] = S.t + skillCooldown(i, tier);
    S.skill_casts[i] += 1;
    pushEvent(S, "cast", { skill: i, key: sk.key, name: sk.name, tier, value });
  }
}

// ───────────────────────── 购买技能链 ─────────────────────────

function recordChainBuy(S, i, cost, auto) {
  const sk = SKILL_CHAIN[i];
  const rec = { t: S.t, index: i, key: "chain_" + i, name: sk.name, level: S.chain_levels[i], cost, auto };
  S.last_buy = rec;
  pushEvent(S, "buy", { index: i, key: rec.key, name: sk.name, level: S.chain_levels[i], cost, auto });
}

function buyChainInternal(S, i, auto) {
  if (!Number.isInteger(i) || i < 0 || i >= CHAIN_COUNT) return { ok: false, reason: "bad_index" };
  const frontier = chainFrontier(S);
  const sk = SKILL_CHAIN[i];
  if (i > frontier) return { ok: false, reason: "locked", index: i, name: sk.name, frontier };
  const lv = S.chain_levels[i] || 0;
  const cost = chainCostAt(i, lv);
  if (cost > S.gold + 1e-9) {
    return { ok: false, reason: "insufficient_gold", index: i, name: sk.name, level: lv, cost, gold: S.gold };
  }
  S.gold -= cost;
  S.chain_levels[i] = lv + 1;
  S.buys += 1;
  recordChainBuy(S, i, cost, auto);
  const nowFrontier = chainFrontier(S);
  if (nowFrontier > frontier && i === frontier && nowFrontier < CHAIN_COUNT) {
    pushEvent(S, "unlock", { index: nowFrontier, key: "chain_" + nowFrontier, name: SKILL_CHAIN[nowFrontier].name });
  }
  return {
    ok: true, index: i, key: "chain_" + i, name: sk.name, stat: sk.stat, level: S.chain_levels[i],
    cost, gold: S.gold, total_levels: chainTotalLevels(S), frontier: nowFrontier,
  };
}

/**
 * 手动买指定已解锁技能的一级（不传 index 时买当前前沿式，方便旧调用方）。
 * → 成功 {ok:true,index,key,name,stat,level,cost,gold,total_levels,frontier}；失败 {ok:false,reason,...}
 */
function buyChain(S, index) {
  return buyChainInternal(S, index === undefined ? chainFrontier(S) : index, false);
}

/**
 * 自动购买（v0.8，与 Python chain-sim-core.buy_tick(strategy="roi_bundle") 逐拍一致）：
 *   ROI = ln(买后该侧倍率 / 买前) / 价格；在全部已解锁式里选最高者；
 *   若“把前沿式买满 10 级以解锁下一式”的整包 ROI 更高，就攒钱买整包；否则买当前 ROI 最高的一级（钱不够就停，不降级买别的）。
 * 每个购买节拍最多 settings.max_buys_per_tick 次。返回买了几级。
 */
function autoBuy(S) {
  const G = S.settings;
  const cap = G.max_buys_per_tick;
  let bought = 0;
  while (bought < cap) {
    const f = chainFrontier(S);
    let bestI = -1;
    let bestRoi = -Infinity;
    let bestCost = 0;
    for (let i = 0; i <= f; i++) {
      const lv = S.chain_levels[i] || 0;
      const sk = SKILL_CHAIN[i];
      const c = chainCostAt(i, lv);
      const m = lv < sk.early_levels ? sk.early_mult : sk.late_mult;
      const r = Math.log(m) / c;
      if (r > bestRoi) { bestRoi = r; bestI = i; bestCost = c; }
    }
    let useBundle = false;
    let bundleCost = 0;
    if (f + 1 < CHAIN_COUNT && (S.chain_levels[f] || 0) < CHAIN_UNLOCK_LEVEL) {
      const lv = S.chain_levels[f] || 0;
      const sk = SKILL_CHAIN[f];
      bundleCost = 0;
      for (let k = lv; k < CHAIN_UNLOCK_LEVEL; k++) bundleCost += chainCostAt(f, k);
      const factor = chainSkillMult(sk, CHAIN_UNLOCK_LEVEL) / chainSkillMult(sk, lv);
      const bundleRoi = Math.log(factor) / bundleCost;
      if (bundleRoi > bestRoi * (1 + 1e-12)) useBundle = true;
    }
    if (useBundle) {
      if (S.gold + 1e-9 >= bundleCost) {
        while ((S.chain_levels[f] || 0) < CHAIN_UNLOCK_LEVEL) {
          const r = buyChainInternal(S, f, true);
          if (!r.ok) break;
          bought += 1;
        }
        continue;
      }
      break; // 攒钱买解锁整包
    }
    if (bestI < 0) break;
    if (S.gold + 1e-9 >= bestCost) {
      const r = buyChainInternal(S, bestI, true);
      if (!r.ok) break;
      bought += 1;
      continue;
    }
    break;
  }
  return bought;
}

/** 结算一次击杀：给灵石、发事件、推进到下一只/下一层。返回本次得到的灵石。 */
function killEnemy(S) {
  const G = S.settings;
  const boss = S.enemy_is_boss;
  // 必须先记下击杀前的层内序号：新手保底按「击杀前 idx 0,1,2」判断，之后 S.idx 才自增。
  const killedZone = S.z;
  const killedIdx = S.idx;
  let reward = mobMaxHp(S.z, G) * G.gold_ratio;
  // v4 新手保底：第 1 层前三只、且此刻技能链仍全 0（尚未学会引灵剑式）时，基础奖励至少 5.0。
  // 放在 boss/gold_mult 之前：只抬基础值，不改变任何倍率公式；第 4 只起恢复原经济。
  if (killedZone === 1 && killedIdx >= 0 && killedIdx < STARTER_KILLS && chainTotalLevels(S) === 0) {
    reward = Math.max(reward, STARTER_KILL_GOLD);
  }
  reward *= boss ? G.boss_gold_mult : 1.0;
  reward *= computeCombatStats(S).gold_mult;
  // v0.9 尾段金币：z > tail_start 时该次击杀灵石（普通怪与 BOSS 同乘）另 × tail_reward_growth^(z-tail_start)。
  // 回灵诀走 tryCastSkills 的 gold_burst 分支，按 mobMaxHp 结算，不经过这里、不乘尾段金币。
  const tailStart = tailStartOf(G);
  if (killedZone > tailStart) reward *= Math.pow(tailRewardGrowthOf(G), killedZone - tailStart);
  S.gold += reward;
  const killedSlot = killedIdx + 1;
  S.idx += 1;
  pushEvent(S, "kill", { z: killedZone, slot: killedSlot, boss, reward });
  if (S.idx >= G.mobs_per_zone) {
    if (S.z >= ASCENSION_ZONE) {
      // v0.9 飞升线封顶：5000 层清完后不再进入 5001，留在 5000 层从第 1 只循环刷取（max_zone 保持 5000）。
      startZone(S);
    } else {
      S.z += 1;
      if (S.z > S.max_zone) {
        S.max_zone = S.z;
        S.last_progress_t = S.t;
        pushEvent(S, "zone", { z: S.z });
      }
      startZone(S);
    }
  } else {
    newEnemy(S);
  }
  return reward;
}

// ───────────────────────── 单个逻辑 tick（同 Python simulate 循环体）─────────────────────────

function combatTick(S, dt, snapEnabled) {
  const G = S.settings;

  // 修为随在线时间累积（v0.9 起仅展示/兼容，不再推动境界、也不提供倍率）。
  S.xp += dt;
  S.t += dt;

  // 神通：冷却好且满足自动条件就放（全部自动，无蓝条 / 公共冷却）。
  tryCastSkills(S);
  const cs = computeCombatStats(S);
  const dps = cs.dps;
  const damageMult = cs.damage_mult;

  if (S.heart && S.heart.active) {
    // 心魔副本进行中：只打心魔，主战斗的敌人血量/限时原样冻结。
    const h = S.heart;
    if (h.hp > 0) {
      h.hp -= dps * dt * damageMult;
      if (h.hp > 0) {
        h.elapsed += dt;
        if (h.elapsed > G.boss_timer + (h.time_bonus || 0)) {
          const limit = G.boss_timer + (h.time_bonus || 0);
          h.fails = (h.fails || 0) + 1;
          pushEvent(S, "heart_timeout", {
            realm: Math.min(REALMS.length, Math.floor(S.realm || 0) + 1),
            name: REALMS[Math.min(REALMS.length - 1, Math.floor(S.realm || 0))].name,
            elapsed: h.elapsed, limit,
          });
          h.active = false;
          h.hp = 0.0;
          h.elapsed = 0.0;
          h.time_bonus = 0.0;
          return;
        }
      } else {
        winHeart(S);
      }
    } else {
      winHeart(S);
    }
  } else {
    // 我方只输出，不会受伤；金刚裂甲的易伤倍率直接乘到伤害里。
    S.enemy_hp -= dps * dt * damageMult;

    // BOSS 限时：超时回本层起点，不扣任何资源。
    if (S.enemy_is_boss && S.enemy_hp > 0) {
      S.boss_elapsed += dt;
      if (S.boss_elapsed > G.boss_timer + S.boss_time_bonus) {
        S.boss_fails += 1;
        S.boss_fail_zones[S.z] = (S.boss_fail_zones[S.z] || 0) + 1;
        pushEvent(S, "boss_timeout", { z: S.z, elapsed: S.boss_elapsed, limit: G.boss_timer + S.boss_time_bonus });
        startZone(S);
        return;
      }
    }

    // 击杀 / 推进。
    if (S.enemy_hp <= 0) killEnemy(S);
  }

  // 自动购买技能链：每个节拍买到买不起或次数用完。
  if (G.auto_buy && S.t >= S.next_buy - 1e-12) {
    S.next_buy += G.buy_every;
    autoBuy(S);
  }

  // 快照。
  // snapshotEvery=0 时 next_snapshot 是 Infinity，经 JSON 存档往返会变成 null；
  // 只在快照间隔为有限正数时才比较，避免读档后的第一个 tick 误记快照。
  if (Number.isFinite(snapEnabled) && S.t >= S.next_snapshot - 1e-9) {
    const b = computeStats(S);
    S.log.push({
      t: S.t, z: S.max_zone, cur_z: S.z, realm: S.realm,
      chain_levels: S.chain_levels.slice(), chain_total: chainTotalLevels(S),
      atk: b.atk, aps: b.aps, dps: b.dps, gold: S.gold, boss_fails: S.boss_fails,
    });
    S.next_snapshot += snapEnabled;
  }
}

// ───────────────────────── 创建 / 推进 ─────────────────────────

/**
 * 新建一世（新 State）。
 * opts（全部可选）:
 *   prestigeCount   已转世次数（默认 0；不给 skillTiers 时据此自动解锁前 N 个神通为初悟）
 *   daoLevel        先天道体等级（默认 0）；prestigeMult 未给时 = 1.1 ** daoLevel
 *   prestigeMult    直接指定全属性先天乘数（合成对照用；默认 Math.pow(1.1, daoLevel)）
 *   skillTiers [8]  神通阶数 0..4（默认 unlockedSkillTiers(prestigeCount)）
 *   wallet, totalFruit, offlineLevel   道果余额 / 累计道果 / 已购离线档数（默认 0）
 *   settings {}     覆盖 DEFAULT_SETTINGS 的 snake_case 字段
 *   常用 camelCase 别名: tick, buyEvery, snapshotEvery, maxBuysPerTick, autoBuy, maxEvents
 * 例：createRun() → 第一世 0 转无神通；
 *     createRun({daoLevel: 9, prestigeCount: 1, skillTiers: [2,0,0,0,0,0,0,0]}) → 第二轮基准。
 */
function createRun(opts = {}) {
  const settings = Object.assign({}, DEFAULT_SETTINGS, opts.settings || {});
  const alias = {
    tick: "tick", buyEvery: "buy_every", snapshotEvery: "snapshot_every", maxBuysPerTick: "max_buys_per_tick",
    autoBuy: "auto_buy", autoSkill: "auto_skill", maxEvents: "max_events",
  };
  for (const k of Object.keys(alias)) if (opts[k] !== undefined) settings[alias[k]] = opts[k];
  if (!(settings.tick > 0) || !Number.isFinite(settings.tick)) throw new RangeError("settings.tick must be a finite number > 0");
  if (!(settings.buy_every > 0) || !Number.isFinite(settings.buy_every)) throw new RangeError("settings.buy_every must be a finite number > 0");
  settings.max_buys_per_tick = Math.max(0, Math.floor(settings.max_buys_per_tick));
  settings.max_events = Math.max(0, Math.floor(settings.max_events));

  const prestigeCount = opts.prestigeCount === undefined ? 0 : Math.floor(opts.prestigeCount);
  const daoLevel = opts.daoLevel === undefined ? 0 : Math.floor(opts.daoLevel);
  const chainLevels = new Array(CHAIN_COUNT).fill(0);
  if (Array.isArray(opts.chainLevels)) {
    for (let i = 0; i < CHAIN_COUNT; i++) chainLevels[i] = Math.max(0, Math.floor(opts.chainLevels[i] || 0));
  }
  let tiers;
  if (opts.skillTiers !== undefined) {
    tiers = zeros8();
    for (let i = 0; i < SKILL_COUNT; i++) tiers[i] = Math.floor(opts.skillTiers[i] || 0);
  } else {
    tiers = unlockedSkillTiers(prestigeCount);
  }
  const snap = snapshotEnabled(settings.snapshot_every);

  const S = {
    version: ENGINE_VERSION,
    t: 0.0, z: 1, idx: 0, gold: 0.0, xp: 0.0, realm: 0, chain_levels: chainLevels,
    enemy_hp: 0.0, enemy_is_boss: false, boss_elapsed: 0.0,
    max_zone: 1, boss_fails: 0, boss_fail_zones: {}, buys: 0, taps: 0, tap_damage_total: 0.0,
    skill_tiers: tiers, skill_ready: zeros8(), skill_until: zeros8(), skill_casts: zeros8(),
    boss_time_bonus: 0.0, heart: newHeart(),
    prestige_mult: opts.prestigeMult !== undefined ? opts.prestigeMult : Math.pow(DAO_MULT, daoLevel),
    prestige_count: prestigeCount, dao_level: daoLevel,
    wallet: opts.wallet === undefined ? 0 : opts.wallet,
    total_fruit: opts.totalFruit === undefined ? 0 : opts.totalFruit,
    offline_level: opts.offlineLevel === undefined ? 0 : Math.floor(opts.offlineLevel),
    settings,
    acc: 0.0, next_buy: settings.buy_every, next_snapshot: snap,
    last_progress_t: 0.0, last_buy: null,
    log: [], events: [], event_seq: 0,
  };
  startZone(S);
  return S;
}

/**
 * 真实时间推进：把 dt（默认 0.1s）累加到 state.acc；每凑满一个 settings.tick（默认 0.2s）
 * 就执行一个完整逻辑 tick。帧率无关；原地修改 state，返回 state。
 * 若想严格复现 Python 在绝对时刻 T 的 simulate 结果请用 runFor(state, T - state.t)。
 */
function stepRun(state, dt = 0.1) {
  if (typeof dt !== "number" || !Number.isFinite(dt) || dt < 0) throw new RangeError("stepRun(state, dt): dt must be a finite number >= 0");
  const G = state.settings;
  const tick = G.tick;
  state.acc += dt;
  const snap = snapshotEnabled(G.snapshot_every);
  while (state.acc >= tick - 1e-12) {
    state.acc -= tick;
    if (state.acc < 0) state.acc = 0;
    combatTick(state, tick, snap);
  }
  return state;
}

/**
 * 从当前 state.t 推进 seconds 秒：严格复刻 Python simulate(cfg, t_max = state.t + seconds, state=state)
 * 的目标时刻循环（每步 d = min(tick, target - t)，含最后补齐的残余小步；开始时按当前 t
 * 重新对齐 next_buy / next_snapshot，同 Python 续跑分支）。原地修改 state，返回 state。
 * opts.snapshotEvery: 本次调用的快照间隔覆盖（0 / Infinity = 不记快照，同 Python 离线传 1e18）；
 *                     省略则用 settings.snapshot_every。调用结束后两个节拍都按绝对时间重新对齐，
 *                     方便随后用 stepRun 继续。
 * 若 state.acc>0（之前 stepRun 留下的不足一 tick 的零头），会先并入本次目标（不丢时间）。
 */
function runFor(state, seconds = 0, opts = {}) {
  if (typeof seconds !== "number" || !Number.isFinite(seconds) || seconds < 0) throw new RangeError("runFor(state, seconds): seconds must be a finite number >= 0");
  const G = state.settings;
  const snap = snapshotEnabled(opts.snapshotEvery !== undefined ? opts.snapshotEvery : G.snapshot_every);
  const target = state.t + (state.acc > 0 ? state.acc : 0) + seconds;
  state.acc = 0;
  // 续跑对齐（同 Python state 传入分支；t=0 时与全新 simulate 的初值一致）。
  state.next_buy = (Math.floor(state.t / G.buy_every) + 1) * G.buy_every;
  state.next_snapshot = Number.isFinite(snap) ? (Math.floor(state.t / snap) + 1) * snap : Infinity;
  while (state.t < target) {
    const d = Math.min(G.tick, target - state.t);
    combatTick(state, d, snap);
  }
  // 调完后把节拍对齐到绝对时间，便于 stepRun 接着走。
  state.next_buy = (Math.floor(state.t / G.buy_every) + 1) * G.buy_every;
  const ownSnap = snapshotEnabled(G.snapshot_every);
  state.next_snapshot = Number.isFinite(ownSnap) ? (Math.floor(state.t / ownSnap) + 1) * ownSnap : Infinity;
  return state;
}

// ───────────────────────── 离线 ─────────────────────────

function offlineSummary(S) {
  let casts = 0;
  for (let i = 0; i < SKILL_COUNT; i++) casts += S.skill_casts[i];
  const realm = Math.max(0, Math.min(REALM_NAMES.length - 1, Math.floor(S.realm || 0)));
  return {
    t: S.t, max_zone: S.max_zone, z: S.z, realm, realm_name: REALM_NAMES[realm],
    chain_levels: S.chain_levels.slice(), chain_total: chainTotalLevels(S),
    xp: S.xp, gold: S.gold, boss_fails: S.boss_fails, skill_casts: casts,
  };
}

/**
 * 离线自动挂机：真实离线 seconds 秒 → 有效在线时长 = min(seconds, 12h) × 离线效率。
 * 离线效率 = OFFLINE_RATES[state.offline_level] / 100（0 档 30% … 8 档 100%）。
 * 用与在线完全相同的战斗规则（runFor，含神通自动施放、自动购买、突破、BOSS）跑完
 * 有效时长；快照沿用 settings.snapshot_every（与 Python 续跑口径一致，默认 300s 一条，
 * 记在 state.log 末尾；想要安静的离线日志可在 settings 里把 snapshot_every 设为 0）。
 * 原地修改 state。
 * opts.efficiency: 直接指定 0..1 的效率（默认按 offline_level 查表；对拍/特殊活动用）。
 * → 报告 {real_seconds, capped_seconds, offline_level, offline_rate_pct, efficiency,
 *         effective_seconds, before, after, delta}
 *   before/after: {t,max_zone,z,realm,realm_name,chain_levels,chain_total,xp,gold,boss_fails,skill_casts}
 *   delta: {max_zone, boss_fails, skill_casts, xp, gold, chain_levels, chain_total, realm_from, realm_to}
 */
function advanceOffline(state, seconds, opts = {}) {
  if (typeof seconds !== "number" || !Number.isFinite(seconds) || seconds < 0) throw new RangeError("advanceOffline(state, seconds): seconds must be a finite number >= 0");
  // 离线自动挂机绝不自动打/自动通过心魔副本：如正在挑战，离线前先退出（回到本世主战斗，不扣次数/资源）。
  if (state.heart && state.heart.active) {
    const hr = Math.min(REALMS.length, Math.max(0, Math.floor(state.realm || 0)) + 1);
    state.heart.active = false;
    state.heart.hp = 0.0;
    state.heart.elapsed = 0.0;
    state.heart.time_bonus = 0.0;
    pushEvent(state, "heart_leave", { realm: hr, name: REALMS[hr - 1] ? REALMS[hr - 1].name : null, reason: "offline" });
  }
  const level = Math.max(0, Math.min(SKILL_COUNT, Math.floor(state.offline_level || 0)));
  const ratePct = OFFLINE_RATES[level];
  const efficiency = opts.efficiency !== undefined ? opts.efficiency : ratePct / 100;
  const capped = Math.min(seconds, OFFLINE_CAP_SECONDS);
  const effective = capped * efficiency;
  const before = offlineSummary(state);
  runFor(state, effective); // 用 state 自身的快照节拍（Python 离线续跑同样按 snapshot_every 记 log）
  const after = offlineSummary(state);
  const report = {
    real_seconds: seconds, capped_seconds: capped, offline_level: level, offline_rate_pct: ratePct,
    efficiency, effective_seconds: effective, before, after,
    delta: {
      max_zone: after.max_zone - before.max_zone,
      boss_fails: after.boss_fails - before.boss_fails, skill_casts: after.skill_casts - before.skill_casts,
      xp: after.xp - before.xp, gold: after.gold - before.gold,
      chain_levels: after.chain_levels.map((v, i) => v - before.chain_levels[i]),
      chain_total: after.chain_total - before.chain_total,
      realm_from: before.realm, realm_to: after.realm, realm_from_name: before.realm_name, realm_to_name: after.realm_name,
    },
  };
  pushEvent(state, "offline", {
    real_seconds: seconds, effective_seconds: effective, efficiency,
    max_zone: state.max_zone, chain_total: chainTotalLevels(state),
  });
  return report;
}

// ───────────────────────── 转世 / 道果 / 先天道体 / 悟道 ─────────────────────────

/** 转世预览：本轮最高层 → 可得道果 / 转世后次数 / 新解锁的神通。 */
function prestigeQuote(state) {
  const fruit = fruitFor(state.max_zone);
  const countAfter = state.prestige_count + 1;
  const unlockedAfter = Math.min(countAfter, SKILL_COUNT);
  const newlyUnlocked = unlockedAfter > Math.min(state.prestige_count, SKILL_COUNT) && unlockedAfter >= 1
    ? SKILLS[unlockedAfter - 1].key : null;
  return {
    max_zone: state.max_zone, fruit, prestige_count_before: state.prestige_count,
    prestige_count_after: countAfter, unlocked_skills_after: unlockedAfter,
    newly_unlocked_skill: newlyUnlocked, dao_level: state.dao_level, wallet: state.wallet,
    offline_level: state.offline_level,
  };
}

/**
 * 可选的一键悟道工具（同 Python spend_wisdom；v4 起不会被 applyPrestige 默认调用，UI 已移除入口，
 * 悟道必须由玩家自行选择）。原地修改 state 的 wallet / dao_level / skill_tiers /
 * offline_level，并同步 prestige_mult = 1.1 ** dao_level。优先级循环：
 *   1) 买得起下一级道体（全属性 ×1.1/级）就买；
 *   2) 已解锁且未圆满的神通里最便宜的一档（同价取索引小者）升一阶；
 *   3) 买得起下一档离线效率就买；
 *   4) 都买不起则停。
 * 如玩家明确选择一键分配，可在转世后、下一世开始前调用（此时 prestige_count 已 +1，
 * 解锁数 = min(prestige_count, 8)）；也可由玩家在道果阁逐项手动购买。
 * → {spent, wallet, dao_level, offline_level, offline_rate_pct, skill_tiers, prestige_mult, purchases[]}
 */
function spendWisdom(state) {
  const startWallet = state.wallet;
  const purchases = [];
  const unlocked = Math.min(Math.max(0, Math.floor(state.prestige_count || 0)), SKILL_COUNT);
  for (;;) {
    const cost = daoCost(state.dao_level + 1);
    if (cost <= state.wallet) {
      state.wallet -= cost;
      state.dao_level += 1;
      purchases.push({ type: "dao", level: state.dao_level, cost });
      continue;
    }
    let best = null;
    for (let i = 0; i < unlocked; i++) {
      const t = state.skill_tiers[i] || 0;
      if (t >= 1 && t < 4) {
        const c = SKILL_UPGRADE_COSTS[t - 1];
        if (best === null || c < best.cost) best = { cost: c, index: i };
      }
    }
    if (best && best.cost <= state.wallet) {
      state.wallet -= best.cost;
      state.skill_tiers[best.index] += 1;
      purchases.push({ type: "skill", index: best.index, key: SKILLS[best.index].key, tier: state.skill_tiers[best.index], cost: best.cost });
      continue;
    }
    if (state.offline_level < OFFLINE_COSTS.length && state.wallet >= OFFLINE_COSTS[state.offline_level]) {
      const c = OFFLINE_COSTS[state.offline_level];
      state.wallet -= c;
      state.offline_level += 1;
      purchases.push({ type: "offline", level: state.offline_level, cost: c });
      continue;
    }
    break;
  }
  state.prestige_mult = Math.pow(DAO_MULT, state.dao_level);
  const lv = Math.max(0, Math.min(SKILL_COUNT, state.offline_level));
  return {
    spent: startWallet - state.wallet, wallet: state.wallet, dao_level: state.dao_level,
    offline_level: state.offline_level, offline_rate_pct: OFFLINE_RATES[lv],
    skill_tiers: state.skill_tiers.slice(), prestige_mult: state.prestige_mult, purchases,
  };
}

/** 把 state 重置为「新的一世」（只保留 meta：prestige_count/dao_level/wallet/total_fruit/skill_tiers/offline_level/events）。 */
function resetRun(state, keepEvents) {
  const G = state.settings;
  const snap = snapshotEnabled(G.snapshot_every);
  state.t = 0.0; state.z = 1; state.idx = 0; state.gold = 0.0; state.xp = 0.0; state.realm = 0;
  state.chain_levels = new Array(CHAIN_COUNT).fill(0);
  state.enemy_hp = 0.0; state.enemy_is_boss = false; state.boss_elapsed = 0.0;
  state.max_zone = 1; state.boss_fails = 0; state.boss_fail_zones = {};
  state.buys = 0; state.taps = 0; state.tap_damage_total = 0.0;
  state.skill_ready = zeros8(); state.skill_until = zeros8(); state.skill_casts = zeros8(); state.boss_time_bonus = 0.0;
  state.heart = newHeart();
  state.acc = 0.0; state.next_buy = G.buy_every; state.next_snapshot = snap;
  state.last_progress_t = 0.0; state.last_buy = null;
  state.log = [];
  if (!keepEvents) state.events = [];
  startZone(state);
}

/**
 * 转世：结算本轮道果 → 自动解锁下一个神通（初悟）→（仅当 opts.autoSpend === true）按一键悟道路线花道果
 * → prestige_mult = 1.1 ** dao_level → 重置本世开始新的一世（t=0, 第 1 层，技能链/境界清零，
 * 技能冷却与施放计数清零；保留 prestige_count/dao_level/wallet/skill_tiers/offline_level 等 meta）。
 * opts.autoSpend: 默认 false —— 只入账道果并解锁神通，道果余额原样保留（wallet_before_spend === wallet，
 *   spent === 0，purchases === []），之后由玩家在道果阁自行选择；显式 {autoSpend:true} 仍按旧语义
 *   调用 spendWisdom（主要留给历史对拍/测试兼容）。
 * → 报告 {fruit_gained, max_zone, wallet_before_spend, wallet, total_fruit, prestige_count,
 *         unlocked_skills, newly_unlocked_skill, dao_level_before, dao_level, prestige_mult,
 *         skill_tiers, offline_level, offline_rate_pct, spent, purchases,
 *         life:{t,max_zone,z,realm,realm_name,chain_levels,chain_total,xp,gold,boss_fails,skill_casts}}
 *   life 是刚结束的这一世的战绩快照（重置前采集，供史册/结算面板展示）。
 * 与 Python prestige_loop 的对应：每轮 run_one(...) 结束后调用一次即得下一轮的 mult/tiers。
 */
function applyPrestige(state, opts = {}) {
  // v4：默认不自动花道果（悟道必须由玩家自己选择）；只有显式 autoSpend:true 才走旧的一键分配。
  const autoSpend = opts.autoSpend === true;
  const quote = prestigeQuote(state);
  const before = { dao_level: state.dao_level, prestige_mult: state.prestige_mult, wallet: state.wallet };
  const life = offlineSummary(state); // 重置前的本世战绩快照（给结算面板/史册）
  state.wallet += quote.fruit;
  state.total_fruit += quote.fruit;
  state.prestige_count += 1;
  const unlocked = Math.min(state.prestige_count, SKILL_COUNT);
  for (let i = 0; i < unlocked; i++) {
    if ((state.skill_tiers[i] || 0) < 1) state.skill_tiers[i] = 1;
  }
  let spendReport = null;
  if (autoSpend) spendReport = spendWisdom(state);
  state.prestige_mult = Math.pow(DAO_MULT, state.dao_level);
  resetRun(state, true); // 保留 events 缓冲（新事件会按 max_events 自然覆盖旧事件）
  pushEvent(state, "prestige", {
    fruit: quote.fruit, prestige_count: state.prestige_count, dao_level: state.dao_level,
    prestige_mult: state.prestige_mult,
  });
  const lv = Math.max(0, Math.min(SKILL_COUNT, state.offline_level));
  return {
    fruit_gained: quote.fruit, max_zone: quote.max_zone, wallet_before_spend: before.wallet + quote.fruit,
    wallet: state.wallet, total_fruit: state.total_fruit, prestige_count: state.prestige_count,
    unlocked_skills: unlocked, newly_unlocked_skill: quote.newly_unlocked_skill,
    dao_level_before: before.dao_level, dao_level: state.dao_level, prestige_mult: state.prestige_mult,
    skill_tiers: state.skill_tiers.slice(), offline_level: state.offline_level, offline_rate_pct: OFFLINE_RATES[lv],
    spent: spendReport ? spendReport.spent : 0, purchases: spendReport ? spendReport.purchases : [],
    life,
  };
}

// ───────────────────────── 查询视图（给 UI 用，不改 state）─────────────────────────

/**
 * 整个百技能链的 UI 视图（v0.8：无限等级、独立价签、任意已解锁式可买）。
 * → {count, unlock_level, total_levels, learned_skills, unlocked_count, frontier,
 *    current: 前沿式（已解锁的最大编号）的 roster 项,
 *    roster:[{index,key,name,stat,stat_name,level,unlocked,learned,is_frontier,
 *             early_mult,late_mult,early_levels,current_mult,next_mult,next_cost,affordable,gap,
 *             stat_now,stat_next,dps_now,dps_next,power_now,power_next}]}
 * 不再有 max_level / all_maxed：每式都可以一直买，只要付得起。
 */
function getChainInfo(state) {
  const total = chainTotalLevels(state);
  const frontier = chainFrontier(state);
  const a = computeStats(state);
  let learned = 0;
  const roster = SKILL_CHAIN.map((sk, i) => {
    const lv = state.chain_levels[i] || 0;
    if (lv > 0) learned += 1;
    const unlocked = i <= frontier;
    const cm = chainSkillMult(sk, lv);
    const stepMult = lv < sk.early_levels ? sk.early_mult : sk.late_mult;
    const next = cm * stepMult;
    const cost = chainCostAt(i, lv);
    const statNow = a[sk.stat];
    const statNext = statNow * stepMult;
    return {
      index: i, key: "chain_" + i, name: sk.name, stat: sk.stat, stat_name: sk.stat_name,
      level: lv, next_level: lv + 1, unlocked, available: unlocked, learned: lv > 0,
      is_frontier: i === frontier,
      early_mult: sk.early_mult, late_mult: sk.late_mult, early_levels: sk.early_levels,
      current_mult: cm, next_mult: next, next_cost: cost,
      affordable: unlocked && cost <= state.gold + 1e-9,
      gap: unlocked ? Math.max(0, cost - state.gold) : 0,
      stat_now: statNow, stat_next: statNext, dps_now: a.dps, dps_next: a.dps * stepMult,
      power_now: a.power, power_next: a.dps * stepMult,
    };
  });
  return {
    count: CHAIN_COUNT, unlock_level: CHAIN_UNLOCK_LEVEL, total_levels: total,
    learned_skills: learned, unlocked_count: frontier + 1, frontier,
    current: roster[frontier], roster,
  };
}

/** 单击伤害 = 1 + tap_ratio × 当前最终 DPS × 易伤倍率；默认 tap_ratio=5%。不取整，UI 显示时格式化。 */
function tapDamage(state) {
  const cs = computeCombatStats(state);
  const ratio = state.settings.tap_ratio === undefined ? TAP_RATIO : state.settings.tap_ratio;
  return TAP_BASE + cs.dps * ratio * cs.damage_mult;
}

/**
 * 玩家点一下试剑台：真的扣当前妖血、计入 clicks、击杀时给灵石/推进（自动购买仍在 tick 里）。
 * → {ok, damage, killed, reward, enemy_hp, z, idx, enemy_is_boss}
 *   没有体力/冷却，连点即多打；不触发 BOSS 30s 计时（计时仍只由逻辑 tick 推进）。
 */
function tapEnemy(state) {
  const dmg = tapDamage(state);
  if (state.heart && state.heart.active) {
    // 心魔副本：点剑只扣心魔自己的血；血量归零即完成升境（不给灵石/道果，不推进主战斗层数）。
    state.heart.hp -= dmg;
    state.taps = (state.taps || 0) + 1;
    state.tap_damage_total = (state.tap_damage_total || 0) + dmg;
    let heartWon = false;
    if (state.heart.hp <= 0.0) heartWon = winHeart(state);
    return {
      ok: true, damage: dmg, killed: heartWon, reward: 0, enemy_hp: state.enemy_hp,
      z: state.z, idx: state.idx, enemy_is_boss: state.enemy_is_boss,
      heart_active: !!(state.heart && state.heart.active), heart_hp: state.heart ? state.heart.hp : 0,
      heart_won: heartWon,
    };
  }
  state.enemy_hp -= dmg;
  state.taps = (state.taps || 0) + 1;
  state.tap_damage_total = (state.tap_damage_total || 0) + dmg;
  let killed = false;
  let reward = 0;
  if (state.enemy_hp <= 0.0) {
    killed = true;
    reward = killEnemy(state);
  }
  return {
    ok: true, damage: dmg, killed, reward, enemy_hp: state.enemy_hp,
    z: state.z, idx: state.idx, enemy_is_boss: state.enemy_is_boss,
    heart_active: false, heart_hp: 0, heart_won: false,
  };
}

/**
 * 某神通（index 0..7）的完整 UI 数据。
 * → {index, key, name, kind, condition, unlock_at, base, duration, cooldown_base,
 *    unlocked, tier, tier_name, value, cooldown, ready_at, remaining, active_until, active,
 *    upgrade_tier, upgrade_cost, upgrade_tier_name, upgrade_value, upgrade_cooldown}
 *    value=当前阶主效果（未解锁 0）；cooldown=当前阶冷却；remaining=距可再次施放秒数；
 *    active=当前是否有该神通的持续增益在生效（t < skill_until）；active_until=skill_until。
 *    upgrade_*：下一阶（若 tier 1..3 可花道果升阶；tier 0 为转世解锁，tier 4 已满 → null）。
 */
function getSkillInfo(state, index) {
  const sk = SKILLS[index];
  if (!sk) return null;
  const tier = state.skill_tiers[index] || 0;
  const nextTier = tier >= 1 && tier < 4 ? tier + 1 : null;
  return {
    index, key: sk.key, name: sk.name, kind: sk.kind, condition: sk.condition, unlock_at: sk.unlock,
    base: sk.base, duration: sk.duration, cooldown_base: sk.cooldown,
    unlocked: tier > 0, tier, tier_name: SKILL_TIER_NAMES[tier] || SKILL_TIER_NAMES[0],
    value: skillTierValue(index, tier), cooldown: skillCooldown(index, tier),
    ready_at: state.skill_ready[index], remaining: tier > 0 ? Math.max(0, state.skill_ready[index] - state.t) : null,
    active_until: state.skill_until[index], active: tier > 0 && state.t < state.skill_until[index],
    casts: state.skill_casts[index],
    upgrade_tier: nextTier, upgrade_cost: nextTier === null ? null : SKILL_UPGRADE_COSTS[tier - 1],
    upgrade_tier_name: nextTier === null ? null : SKILL_TIER_NAMES[nextTier],
    upgrade_value: nextTier === null ? null : skillTierValue(index, nextTier),
    upgrade_cooldown: nextTier === null ? null : skillCooldown(index, nextTier),
  };
}

/** 八神通信息数组。 */
function getSkills(state) {
  return SKILLS.map((_, i) => getSkillInfo(state, i));
}

/**
 * 心魔版境界进度：realm 只由主动击败心魔晋升；max_zone 达到 need_zone 仅解锁挑战资格。
 * → {realm, name, max_zone, xp, realm_mult: 1.0, gain: 1.0, ascended, ascension_zone,
 *    next: null | {index, name, need_zone, remaining_zones, gain: 1.0, unlocked, zone_ready, heart_active}}
 *   飞升（realm=9）后 next=null、ascended=true；xp 仅 legacy 字段。
 */
function getRealmInfo(state) {
  const maxZone = state.max_zone || 0;
  const realm = Math.max(0, Math.min(REALMS.length, Math.floor(state.realm || 0)));
  const nextRow = realm < REALMS.length ? REALMS[realm] : null;
  const next = nextRow === null ? null : {
    index: realm + 1, name: nextRow.name, need_zone: nextRow.need_zone,
    remaining_zones: Math.max(0, nextRow.need_zone - maxZone), gain: 1.0,
    unlocked: maxZone >= nextRow.need_zone, zone_ready: maxZone >= nextRow.need_zone,
    heart_active: !!(state.heart && state.heart.active),
  };
  return {
    realm, name: REALM_NAMES[realm], max_zone: maxZone, xp: state.xp,
    realm_mult: 1.0, gain: 1.0,
    ascended: realm >= REALMS.length, ascension_zone: ASCENSION_ZONE,
    next,
  };
}

global.GameEngine = Object.freeze({
  ASCENSION_ZONE,
  AUTO_UNLOCK_ZONE,
  BUY_EVERY,
  CHAIN_COUNT,
  CHAIN_UNLOCK_LEVEL,
  DAO_MULT,
  DEFAULT_SETTINGS,
  ENGINE_VERSION,
  FRUIT_UNLOCK_PRESTIGES,
  MAX_ZONE,
  OFFLINE_CAP_HOURS,
  OFFLINE_CAP_SECONDS,
  OFFLINE_COSTS,
  OFFLINE_RATES,
  PRESTIGE_UNLOCK_ZONE,
  REALMS,
  REALM_NAMES,
  REALM_ZONE_THRESHOLDS,
  SKILLS,
  SKILL_CHAIN,
  SKILL_COUNT,
  SKILL_TIER_NAMES,
  SKILL_UPGRADE_COSTS,
  SPEED_UNLOCK_ZONES,
  SPEED_VALUES,
  STARTER_KILLS,
  STARTER_KILL_GOLD,
  TAIL_BOSS_HP_MULT,
  TAIL_GOLD_GROWTH,
  TAIL_HP_ALPHA,
  TAIL_HP_GROWTH,
  TAIL_START,
  TAP_BASE,
  TAP_RATIO,
  TICK,
  advanceOffline,
  applyPrestige,
  autoUnlocked,
  bossHpMultAt,
  buyChain,
  buyDao,
  chainBundleCost,
  chainCostAt,
  chainFrontier,
  chainNextCost,
  chainSkillMult,
  chainTotalLevels,
  chainUnlockedIndex,
  cloneState,
  computeCombatStats,
  computeStats,
  createRun,
  daoCost,
  enemyMaxHp,
  fruitFor,
  fruitUnlocked,
  getChainInfo,
  getHeartInfo,
  getRealmInfo,
  getSkillInfo,
  getSkills,
  heartEnemyMaxHp,
  heartUnlocked,
  leaveHeart,
  maxSpeedUnlocked,
  mobMaxHp,
  prestigeQuote,
  prestigeUnlocked,
  realmFromZone,
  realmMult,
  recentEvents,
  runFor,
  skillCooldown,
  skillTierValue,
  speedUnlocked,
  spendWisdom,
  startHeart,
  stepRun,
  tapDamage,
  tapEnemy,
  unlockedSkillTiers,
});
})(typeof window !== "undefined" ? window : globalThis);
