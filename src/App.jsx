import React, { useMemo, useState } from "react";
import {
  ArrowUpRight,
  Bookmark,
  Check,
  ChevronRight,
  Clock3,
  Compass,
  MapPin,
  Route,
  Search,
  Sparkles,
} from "lucide-react";

const filters = ["全部", "世界遗产", "太湖石", "水院", "半日游"];

const gardens = [
  {
    id: "zhuozheng",
    name: "拙政园",
    en: "Humble Administrator's Garden",
    era: "明正德年间",
    type: "文人山水宅园",
    district: "姑苏区东北街",
    duration: "2.5h",
    mood: "阔朗水院",
    tags: ["世界遗产", "水院", "半日游"],
    highlights: ["远香堂", "香洲", "小飞虹"],
    image: "/images/gardens/zhuozheng.jpg",
    summary:
      "以水面组织空间，是苏州园林中最具开合节奏的一座。远香堂前后景深层叠，亭榭、荷池与曲桥共同形成“咫尺山林”的代表画面。",
    source: "https://en.wikipedia.org/wiki/Humble_Administrator%27s_Garden",
  },
  {
    id: "liuyuan",
    name: "留园",
    en: "Lingering Garden",
    era: "明万历二十一年",
    type: "厅堂廊院与石峰",
    district: "姑苏区留园路",
    duration: "2h",
    mood: "移步换景",
    tags: ["世界遗产", "太湖石", "半日游"],
    highlights: ["冠云峰", "涵碧山房", "明瑟楼"],
    image: "/images/gardens/liuyuan.jpg",
    summary:
      "四组空间由曲廊串联，建筑、山石、花木在行进中不断变换焦点。冠云峰成为全园最具辨识度的太湖石意象。",
    source: "https://en.wikipedia.org/wiki/Lingering_Garden",
  },
  {
    id: "wangshi",
    name: "网师园",
    en: "Master of the Nets Garden",
    era: "南宋始，清代重修",
    type: "小尺度精密宅园",
    district: "姑苏区阔家头巷",
    duration: "1.5h",
    mood: "小中见大",
    tags: ["世界遗产", "水院"],
    highlights: ["月到风来亭", "濯缨水阁", "殿春簃"],
    image: "/images/gardens/wangshi.jpg",
    summary:
      "以紧凑尺度制造深远感，池水、廊桥与室内外视线互相借景。它适合慢看细部，也是理解苏州园林比例技巧的入口。",
    source: "https://en.wikipedia.org/wiki/Master_of_the_Nets_Garden",
  },
  {
    id: "shizilin",
    name: "狮子林",
    en: "Lion Grove Garden",
    era: "元至正二年",
    type: "禅意假山迷宫",
    district: "姑苏区园林路",
    duration: "1.5h",
    mood: "石林游观",
    tags: ["世界遗产", "太湖石", "半日游"],
    highlights: ["九狮峰", "燕誉堂", "真趣亭"],
    image: "/images/gardens/shizilin.jpg",
    summary:
      "核心是大型太湖石假山群，穿行其间有洞壑、转折与层层框景。园名来自石峰如狮的传说，也保留着早期禅林气质。",
    source: "https://en.wikipedia.org/wiki/Lion_Grove_Garden",
  },
  {
    id: "canglang",
    name: "沧浪亭",
    en: "Canglang Pavilion",
    era: "北宋庆历年间",
    type: "外水内山格局",
    district: "姑苏区沧浪亭街",
    duration: "1h",
    mood: "古雅清旷",
    tags: ["世界遗产", "水院"],
    highlights: ["复廊", "明道堂", "五百名贤祠"],
    image: "/images/gardens/canglang.jpg",
    summary:
      "以园外水系与园内山林相互呼应，被视为苏州现存最早的古典园林之一。复廊将城市水岸与园中景色并置，是它的独特体验。",
    source: "https://en.wikipedia.org/wiki/Canglang_Pavilion",
  },
  {
    id: "huanxiu",
    name: "环秀山庄",
    en: "Mountain Villa with Embracing Beauty",
    era: "清代成形",
    type: "湖石假山范本",
    district: "姑苏区景德路",
    duration: "45min",
    mood: "寸石千岩",
    tags: ["世界遗产", "太湖石"],
    highlights: ["湖石假山", "补秋舫", "问泉亭"],
    image: "/images/gardens/huanxiu.jpg",
    summary:
      "面积不大，却以假山塑造峰峦、涧谷、洞壑的连续体验。它适合关注造园技术的人，尤其能看出石法与步道关系。",
    source: "https://en.wikipedia.org/wiki/Mountain_Villa_with_Embracing_Beauty",
  },
  {
    id: "yipu",
    name: "艺圃",
    en: "Garden of Cultivation",
    era: "明嘉靖年间",
    type: "明式朴雅小园",
    district: "姑苏区文衙弄",
    duration: "1h",
    mood: "安静水榭",
    tags: ["世界遗产", "水院"],
    highlights: ["乳鱼亭", "延光阁", "响月廊"],
    image: "/images/gardens/yipu.jpg",
    summary:
      "保留明代园林的简净尺度，水池居中，建筑围合不繁。比热门园林更安静，适合看苏州园林的日常气质。",
    source: "https://en.wikipedia.org/wiki/Garden_of_Cultivation",
  },
  {
    id: "ouyuan",
    name: "耦园",
    en: "Couple's Retreat Garden",
    era: "清同治年间",
    type: "东西双园宅第",
    district: "姑苏区小新桥巷",
    duration: "1h",
    mood: "双园并置",
    tags: ["世界遗产", "水院"],
    highlights: ["黄石假山", "吾爱亭", "城曲草堂"],
    image: "/images/gardens/ouyuan.jpg",
    summary:
      "宅居居中，东西两园相对，名称也暗含夫妇偕隐之意。它的尺度更生活化，适合从居住角度理解园林。",
    source: "https://en.wikipedia.org/wiki/Couple%27s_Retreat_Garden",
  },
  {
    id: "tuisi",
    name: "退思园",
    en: "Retreat & Reflection Garden",
    era: "清光绪年间",
    type: "同里水乡园林",
    district: "吴江区同里古镇",
    duration: "1.5h",
    mood: "贴水而筑",
    tags: ["世界遗产", "水院", "半日游"],
    highlights: ["退思草堂", "眠云亭", "闹红一舸"],
    image: "/images/gardens/tuisi.jpg",
    summary:
      "位于同里，水面与建筑关系更贴近江南水乡肌理。游线横向展开，亭、廊、榭像沿水漂移的连续场景。",
    source: "https://en.wikipedia.org/wiki/Retreat_%26_Reflection_Garden",
  },
];

const routes = {
  初访: [
    ["清晨", "拙政园", "用最开阔的水院建立第一印象"],
    ["午后", "狮子林", "穿行太湖石迷宫，观察空间转折"],
    ["傍晚", "平江路", "把园林尺度带回街巷与水岸"],
  ],
  深读: [
    ["上午", "网师园", "看小尺度里的借景与对景"],
    ["午后", "沧浪亭", "比较外水内园的古雅格局"],
    ["黄昏", "艺圃", "收束到更私密的明式水榭"],
  ],
  石法: [
    ["上午", "留园", "从冠云峰理解单峰赏石"],
    ["午后", "环秀山庄", "观察假山如何构成可游山水"],
    ["傍晚", "狮子林", "在洞壑动线中复盘太湖石语言"],
  ],
};

const lexicon = [
  ["水", "不是背景，而是组织视线、倒影与游线的中轴。"],
  ["石", "太湖石以皱、漏、瘦、透制造峰峦幻觉。"],
  ["廊", "把室内外切成连续画面，让转角成为叙事。"],
  ["窗", "框景让一棵树、一角亭、一段水面变成独立画幅。"],
  ["借景", "把园外水巷、树影或天光纳入有限空间。"],
];

function App() {
  const [activeFilter, setActiveFilter] = useState("全部");
  const [selectedId, setSelectedId] = useState(gardens[0].id);
  const [routeName, setRouteName] = useState("初访");
  const [saved, setSaved] = useState(() => new Set(["zhuozheng", "wangshi"]));

  const visibleGardens = useMemo(() => {
    if (activeFilter === "全部") return gardens;
    return gardens.filter((garden) => garden.tags.includes(activeFilter));
  }, [activeFilter]);

  const selectedGarden =
    gardens.find((garden) => garden.id === selectedId) ?? gardens[0];

  const toggleSaved = (id) => {
    setSaved((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className="app">
      <header className="site-header">
        <a className="brand" href="#top" aria-label="回到苏州园林志首页">
          <span>苏州园林志</span>
          <small>Suzhou Garden Atlas</small>
        </a>
        <nav aria-label="主导航">
          <a href="#index">园林索引</a>
          <a href="#routes">游线</a>
          <a href="#lexicon">建筑语汇</a>
          <a href="#saved">收藏</a>
        </nav>
      </header>

      <main>
        <section className="hero" id="top">
          <img
            className="hero-image"
            src="/images/gardens/wangshi.jpg"
            alt="网师园水面、亭榭与树影"
          />
          <div className="hero-shade" />
          <div className="hero-content">
            <h1>苏州园林志</h1>
            <p>
              以九座世界遗产园林为线索，重新阅读水、石、廊、窗与借景。
              这不是景点清单，而是一份可以浏览、筛选、收藏和规划的园林导览。
            </p>
            <div className="hero-actions">
              <a className="primary-action" href="#index">
                开始浏览
                <ChevronRight size={18} strokeWidth={1.7} />
              </a>
              <a className="secondary-action" href="#routes">
                规划一日游
                <Route size={17} strokeWidth={1.7} />
              </a>
            </div>
          </div>
          <div className="hero-panel" aria-label="项目概览">
            <div>
              <strong>09</strong>
              <span>核心园林</span>
            </div>
            <div>
              <strong>XI-XIX</strong>
              <span>世纪跨度</span>
            </div>
            <div>
              <strong>5</strong>
              <span>造园语汇</span>
            </div>
          </div>
        </section>

        <section className="intro-strip" aria-label="导览摘要">
          <p>
            UNESCO 将苏州九座古典园林称为中国“咫尺之内再造乾坤”的典型表达。
          </p>
          <a
            href="https://whc.unesco.org/en/list/813"
            target="_blank"
            rel="noreferrer"
          >
            UNESCO 资料
            <ArrowUpRight size={16} />
          </a>
        </section>

        <section className="index-section section-shell" id="index">
          <div className="section-heading">
            <div>
              <h2>九园索引</h2>
              <p>
                用筛选和详情视图比较每座园林的尺度、主题、观看节奏与代表看点。
              </p>
            </div>
            <div className="search-box" aria-label="视觉搜索入口">
              <Search size={17} />
              <span>按园林气质浏览</span>
            </div>
          </div>

          <div className="filter-row" aria-label="园林筛选">
            {filters.map((filter) => (
              <button
                className={activeFilter === filter ? "is-active" : ""}
                key={filter}
                onClick={() => setActiveFilter(filter)}
                type="button"
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="explorer">
            <div className="garden-list" aria-label="园林列表">
              {visibleGardens.map((garden, index) => (
                <button
                  className={selectedGarden.id === garden.id ? "is-selected" : ""}
                  key={garden.id}
                  onClick={() => setSelectedId(garden.id)}
                  type="button"
                >
                  <span className="garden-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>
                    <strong>{garden.name}</strong>
                    <small>{garden.mood}</small>
                  </span>
                  <ChevronRight size={17} />
                </button>
              ))}
            </div>

            <article className="garden-detail">
              <div className="detail-media">
                <img src={selectedGarden.image} alt={`${selectedGarden.name}景观`} />
                <button
                  className={saved.has(selectedGarden.id) ? "save is-saved" : "save"}
                  onClick={() => toggleSaved(selectedGarden.id)}
                  type="button"
                  aria-label={
                    saved.has(selectedGarden.id)
                      ? `取消收藏${selectedGarden.name}`
                      : `收藏${selectedGarden.name}`
                  }
                >
                  {saved.has(selectedGarden.id) ? (
                    <Check size={18} />
                  ) : (
                    <Bookmark size={18} />
                  )}
                </button>
              </div>

              <div className="detail-copy">
                <div className="detail-title">
                  <div>
                    <h3>{selectedGarden.name}</h3>
                    <p>{selectedGarden.en}</p>
                  </div>
                  <span>{selectedGarden.duration}</span>
                </div>
                <p className="summary">{selectedGarden.summary}</p>
                <dl className="facts">
                  <div>
                    <dt>始建</dt>
                    <dd>{selectedGarden.era}</dd>
                  </div>
                  <div>
                    <dt>类型</dt>
                    <dd>{selectedGarden.type}</dd>
                  </div>
                  <div>
                    <dt>位置</dt>
                    <dd>{selectedGarden.district}</dd>
                  </div>
                </dl>
                <div className="highlight-row">
                  {selectedGarden.highlights.map((highlight) => (
                    <span key={highlight}>{highlight}</span>
                  ))}
                </div>
              </div>
            </article>
          </div>
        </section>

        <section className="routes-section" id="routes">
          <div className="section-shell route-grid">
            <div className="route-copy">
              <h2>一日游线</h2>
              <p>
                把路线从“打卡顺序”改成观看主题。初访看开合，深读看尺度，
                石法线专注太湖石和假山。
              </p>
              <div className="route-tabs" aria-label="游线主题">
                {Object.keys(routes).map((name) => (
                  <button
                    className={routeName === name ? "is-active" : ""}
                    key={name}
                    onClick={() => setRouteName(name)}
                    type="button"
                  >
                    {name}
                  </button>
                ))}
              </div>
            </div>

            <ol className="route-timeline">
              {routes[routeName].map(([time, garden, note]) => (
                <li key={`${routeName}-${time}`}>
                  <span className="time">{time}</span>
                  <div>
                    <strong>{garden}</strong>
                    <p>{note}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section-shell lexicon-section" id="lexicon">
          <div className="section-heading">
            <div>
              <h2>建筑语汇</h2>
              <p>
                读园林时，真正值得比较的是空间手法。它们决定了为什么一亩之地可以显得深远。
              </p>
            </div>
            <Compass size={30} />
          </div>
          <div className="lexicon-grid">
            {lexicon.map(([term, meaning]) => (
              <article key={term}>
                <span>{term}</span>
                <p>{meaning}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="saved-section" id="saved">
          <div className="section-shell saved-grid">
            <div>
              <h2>收藏计划</h2>
              <p>
                已收藏 {saved.size} 座园林。把它当作出行前的短名单，也可以用来记录你想细看的空间主题。
              </p>
            </div>
            <div className="saved-list">
              {gardens
                .filter((garden) => saved.has(garden.id))
                .map((garden) => (
                  <button
                    key={garden.id}
                    onClick={() => setSelectedId(garden.id)}
                    type="button"
                  >
                    <MapPin size={16} />
                    <span>{garden.name}</span>
                    <small>{garden.mood}</small>
                  </button>
                ))}
              {saved.size === 0 && (
                <p className="empty-state">还没有收藏。可在九园索引中加入计划。</p>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <span>苏州园林志</span>
        <span>
          内容参考 UNESCO World Heritage Centre；图片来自 Wikimedia Commons
          相关园林条目。
        </span>
        <span className="footer-icons">
          <Clock3 size={15} />
          2026
          <Sparkles size={15} />
        </span>
      </footer>
    </div>
  );
}

export default App;
