/* ── Section components (i18n-aware) ───────────────── */

const LangSwitcher = () => {
  const { lang, setLang } = React.useContext(LangContext);
  const langs = [
    { id: "en", label: "EN" },
    { id: "ru", label: "RU" },
    { id: "zh", label: "中" },
  ];
  return (
    <div className="lang-switch" data-hover>
      {langs.map((l, i) => (
        <React.Fragment key={l.id}>
          {i > 0 && <span className="lang-sep">·</span>}
          <button
            className={`lang-btn ${lang === l.id ? "active" : ""}`}
            onClick={() => setLang(l.id)}
            aria-pressed={lang === l.id}
          >
            {l.label}
          </button>
        </React.Fragment>
      ))}
    </div>
  );
};

const Nav = () => {
  const t = useT();
  return (
    <nav className="nav">
      <div className="nav-brand">
        <span className="nav-mark"></span>
        <span>{t("nav.brand")}</span>
      </div>
      <div className="nav-right">
        <div className="nav-links">
          <a href="#routes">{t("nav.routes")}</a>
          <a href="#fleet">{t("nav.fleet")}</a>
          <a href="#edge">{t("nav.edge")}</a>
          <a href="#contact">{t("nav.contact")}</a>
        </div>
        <LangSwitcher />
      </div>
    </nav>
  );
};

/* ── HERO ─────────────────────────────────────────── */

const Hero = ({ heroImg }) => {
  const t = useT();
  const { lang } = React.useContext(LangContext);
  const bgRef = React.useRef(null);
  React.useEffect(() => {
    let raf;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        if (bgRef.current) {
          bgRef.current.style.transform = `translateY(${y * 0.35}px)`;
        }
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // re-trigger letter reveal on load + language change
  const [loaded, setLoaded] = React.useState(false);
  React.useEffect(() => {
    setLoaded(false);
    const t1 = setTimeout(() => setLoaded(true), 80);
    return () => clearTimeout(t1);
  }, [lang]);

  const Line = ({ text, italic, baseDelay = 0 }) => (
    <span className={italic ? "it" : ""} style={{ display: "block" }}>
      {Array.from(text).map((c, i) => (
        <span
          key={i}
          className={`reveal-char ${loaded ? "in" : ""}`}
          style={{ transitionDelay: `${baseDelay + i * 45}ms` }}
        >
          {c === " " ? "\u00A0" : c}
        </span>
      ))}
    </span>
  );

  return (
    <section className="hero">
      <div ref={bgRef} className="hero-bg">
        <img src={heroImg} alt="NewNew container vessel under aurora borealis in Arctic waters" />
      </div>
      <div className="hero-aurora-edges" aria-hidden="true">
        <div className="aurora-edge top"></div>
        <div className="aurora-edge bottom"></div>
        <div className="aurora-edge left"></div>
        <div className="aurora-edge right"></div>
      </div>

      <div className="hero-meta">
        <div>N 73°22'04" / E 080°31'12"</div>
        <div><strong>{t("hero.meta.zone")}</strong></div>
        <div>{t("hero.meta.szn")}</div>
      </div>

      <div className="hero-content">
        <div className="hero-eyebrow mono">
          <span className="line"></span>
          <span>{t("hero.eyebrow")}</span>
        </div>

        <h1 className="display hero-title">
          <Line text={t("hero.title.1")} baseDelay={300} />
          <Line text={t("hero.title.2")} italic baseDelay={1100} />
        </h1>

        <div className="hero-bottom">
          <div className="scroll-indicator">
            <div className="stem"></div>
            <span className="mono">{t("hero.scroll")}</span>
          </div>
          <div className="status-pill mono">
            <span className="status-dot"></span>
            <span>{t("hero.status")}</span>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ── STATS ────────────────────────────────────────── */

const Stats = () => {
  const t = useT();
  const stats = [
    { num: 20000, suffix: t("stats.1.suffix"), label: t("stats.1.label"), index: "01 / 04" },
    { num: 13, suffix: t("stats.2.suffix"), label: t("stats.2.label"), index: "02 / 04" },
    { num: 5, suffix: t("stats.3.suffix"), label: t("stats.3.label"), index: "03 / 04" },
    { num: 40, suffix: t("stats.4.suffix"), label: t("stats.4.label"), index: "04 / 04" },
  ];

  return (
    <section className="stats" id="stats">
      <div className="container">
        <RevealUp>
          <div className="stats-eyebrow mono">
            <span className="dot"></span>
            <span>{t("stats.eyebrow")}</span>
          </div>
        </RevealUp>

        <RevealUp delay={160}>
          <p className="stats-intro">
            {t("stats.intro.a")}<em>{t("stats.intro.em")}</em>{t("stats.intro.b")}
          </p>
        </RevealUp>

        <div className="stats-grid">
          {stats.map((s, i) => (
            <RevealUp key={i} delay={i * 200} className="stat">
              <div className="stat-index mono">{s.index}</div>
              <div className="stat-num">
                <Counter to={s.num} />
                <span className="stat-suffix">{s.suffix}</span>
              </div>
              <div className="stat-label">{s.label}</div>
            </RevealUp>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ── ROUTES ───────────────────────────────────────── */

const RouteMapSVG = ({ paths }) => (
  <svg viewBox="0 0 380 180" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "auto" }}>
    <defs>
      <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
        <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(240,244,248,0.06)" strokeWidth="0.5" />
      </pattern>
      <linearGradient id="routeLine" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#2dd4bf" stopOpacity="0.2" />
        <stop offset="50%" stopColor="#2dd4bf" stopOpacity="1" />
        <stop offset="100%" stopColor="#a78bfa" stopOpacity="0.8" />
      </linearGradient>
    </defs>
    <rect width="380" height="180" fill="url(#grid)" />

    <path d="M0,100 Q40,80 80,90 Q120,95 160,75 Q200,55 240,65 Q280,75 320,55 Q360,40 380,50 L380,180 L0,180 Z"
          fill="rgba(30, 58, 95, 0.4)" stroke="rgba(240,244,248,0.08)" strokeWidth="0.5" />
    <path d="M0,30 Q60,20 120,28 Q180,38 240,25 Q300,15 380,22 L380,0 L0,0 Z"
          fill="rgba(30, 58, 95, 0.3)" stroke="rgba(240,244,248,0.08)" strokeWidth="0.5" />

    <path d={paths.line}
          stroke="url(#routeLine)" strokeWidth="1.5" fill="none"
          strokeDasharray="4 3" strokeLinecap="round">
      <animate attributeName="stroke-dashoffset" from="0" to="-14" dur="2.6s" repeatCount="indefinite" />
    </path>

    {paths.nodes.map((n, i) => (
      <g key={i}>
        <circle cx={n.x} cy={n.y} r="3.5" fill="#050810" stroke="#2dd4bf" strokeWidth="1.2" />
        <text x={n.x} y={n.y - 8} textAnchor="middle" fontSize="7"
              fill="#f0f4f8" fontFamily="JetBrains Mono, monospace"
              style={{ letterSpacing: "0.1em" }}>{n.label}</text>
      </g>
    ))}
  </svg>
);

const Routes = () => {
  const t = useT();
  const cardRefs = React.useRef([]);

  React.useEffect(() => {
    const handlers = [];
    cardRefs.current.forEach((card) => {
      if (!card) return;
      const onMove = (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(1200px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateZ(8px)`;
      };
      const onLeave = () => {
        card.style.transform = "perspective(1200px) rotateY(0) rotateX(0) translateZ(0)";
      };
      card.addEventListener("mousemove", onMove);
      card.addEventListener("mouseleave", onLeave);
      handlers.push({ card, onMove, onLeave });
    });
    return () => {
      handlers.forEach(({ card, onMove, onLeave }) => {
        card.removeEventListener("mousemove", onMove);
        card.removeEventListener("mouseleave", onLeave);
      });
    };
  }, []);

  const routes = [
    {
      num: "R/01",
      nameKey: "routes.r1.name",
      tagKey: "routes.r1.tag",
      savings: "22",
      distance: "13,400",
      transit: "33",
      vs: "−18",
      isFeeder: false,
      paths: {
        line: "M 30,140 Q 90,110 140,90 Q 200,60 280,55 Q 320,52 350,45",
        nodes: [
          { x: 30, y: 140, label: "SHA" },
          { x: 200, y: 60, label: "ARC" },
          { x: 350, y: 45, label: "MOW" },
        ],
      },
    },
    {
      num: "R/02",
      nameKey: "routes.r2.name",
      tagKey: "routes.r2.tag",
      savings: "19",
      distance: "12,200",
      transit: "31",
      vs: "−14",
      isFeeder: false,
      paths: {
        line: "M 30,140 Q 100,120 170,90 Q 240,55 300,50 Q 330,48 360,55",
        nodes: [
          { x: 30, y: 140, label: "SHA" },
          { x: 240, y: 55, label: "NSR" },
          { x: 360, y: 55, label: "KGD" },
        ],
      },
    },
    {
      num: "R/03",
      nameKey: "routes.r3.name",
      tagKey: "routes.r3.tag",
      savings: "21",
      distance: "12,800",
      transit: "32",
      vs: "−16",
      isFeeder: false,
      paths: {
        line: "M 30,140 Q 90,115 150,95 Q 220,65 280,55 Q 320,50 360,60",
        nodes: [
          { x: 30, y: 140, label: "SHA" },
          { x: 240, y: 55, label: "MMK" },
          { x: 360, y: 60, label: "EUR" },
        ],
      },
    },
    {
      num: "R/04",
      nameKey: "routes.r4.name",
      tagKey: "routes.r4.tag",
      savings: null,
      distance: "1,250",
      transit: "4",
      vs: "feeder",
      isFeeder: true,
      paths: {
        line: "M 60,130 Q 120,110 180,100 Q 240,90 320,80",
        nodes: [
          { x: 60, y: 130, label: "NSA" },
          { x: 320, y: 80, label: "TAO" },
        ],
      },
    },
  ];

  // render names with italic on second token
  const renderName = (s) => {
    const parts = s.split(" · ");
    if (parts.length <= 1) return s;
    return parts.map((p, i) => (
      <React.Fragment key={i}>
        {i > 0 && " · "}
        {i === 1 ? <em>{p}</em> : p}
      </React.Fragment>
    ));
  };

  return (
    <section className="routes" id="routes">
      <div className="routes-head">
        <h2>
          <RevealText delay={0}>{t("routes.title.a")}</RevealText>
          <em><RevealText delay={400}>{t("routes.title.em")}</RevealText></em>
        </h2>
        <RevealUp delay={500}>
          <div className="meta">
            {t("routes.meta.1")}<br />
            {t("routes.meta.2")}
          </div>
        </RevealUp>
      </div>

      <div className="routes-track">
        {routes.map((r, i) => (
          <div
            key={i}
            className="route-card"
            ref={(el) => (cardRefs.current[i] = el)}
            data-hover
          >
            <div className="route-num">{r.num}</div>
            <div className="route-name serif">{renderName(t(r.nameKey))}</div>
            <div className="route-tag">{t(r.tagKey)}</div>

            {!r.isFeeder && (
              <div className="route-savings">
                {t("routes.vsSuez")}<br />
                <strong>−{r.savings}{t("routes.unit.dShort")}</strong>
              </div>
            )}

            <div className="route-map">
              <RouteMapSVG paths={r.paths} />
            </div>

            <div className="route-stats">
              <div>
                <div className="route-stat-label">{t("routes.distance")}</div>
                <div className="route-stat-val">{r.distance}<span className="unit">{t("routes.unit.nm")}</span></div>
              </div>
              <div>
                <div className="route-stat-label">{t("routes.transit")}</div>
                <div className="route-stat-val">{r.transit}<span className="unit">{t("routes.unit.d")}</span></div>
              </div>
              <div>
                <div className="route-stat-label">{t("routes.vs")}</div>
                <div className="route-stat-val">
                  {r.isFeeder ? t("routes.feeder") : <>{r.vs}<span className="unit">{t("routes.unit.dShort")}</span></>}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

/* ── FLEET ────────────────────────────────────────── */

const Fleet = ({ heroImg }) => {
  const t = useT();
  const ref = React.useRef(null);
  const [active, setActive] = React.useState(0);

  const slides = [
    { ix: t("fleet.s1.ix"),
      title: <>{t("fleet.s1.title.a")}<em>{t("fleet.s1.title.em")}</em></>,
      copy: t("fleet.s1.copy"),
      specs: [
        [t("fleet.s1.spec1.l"), t("fleet.s1.spec1.v")],
        [t("fleet.s1.spec2.l"), t("fleet.s1.spec2.v")],
        [t("fleet.s1.spec3.l"), t("fleet.s1.spec3.v")],
        [t("fleet.s1.spec4.l"), t("fleet.s1.spec4.v")],
      ],
      callout: { label: t("fleet.s1.callout"), x: "32%", y: "62%" } },
    { ix: t("fleet.s2.ix"),
      title: <>{t("fleet.s2.title.a")}<em>{t("fleet.s2.title.em")}</em></>,
      copy: t("fleet.s2.copy"),
      specs: [
        [t("fleet.s2.spec1.l"), t("fleet.s2.spec1.v")],
        [t("fleet.s2.spec2.l"), t("fleet.s2.spec2.v")],
        [t("fleet.s2.spec3.l"), t("fleet.s2.spec3.v")],
        [t("fleet.s2.spec4.l"), t("fleet.s2.spec4.v")],
      ],
      callout: { label: t("fleet.s2.callout"), x: "48%", y: "32%" } },
    { ix: t("fleet.s3.ix"),
      title: <>{t("fleet.s3.title.a")}<em>{t("fleet.s3.title.em")}</em>{t("fleet.s3.title.b")}</>,
      copy: t("fleet.s3.copy"),
      specs: [
        [t("fleet.s3.spec1.l"), t("fleet.s3.spec1.v")],
        [t("fleet.s3.spec2.l"), t("fleet.s3.spec2.v")],
        [t("fleet.s3.spec3.l"), t("fleet.s3.spec3.v")],
        [t("fleet.s3.spec4.l"), t("fleet.s3.spec4.v")],
      ],
      callout: { label: t("fleet.s3.callout"), x: "44%", y: "26%" } },
    { ix: t("fleet.s4.ix"),
      title: <>{t("fleet.s4.title.a")}<em>{t("fleet.s4.title.em")}</em></>,
      copy: t("fleet.s4.copy"),
      specs: [
        [t("fleet.s4.spec1.l"), t("fleet.s4.spec1.v")],
        [t("fleet.s4.spec2.l"), t("fleet.s4.spec2.v")],
        [t("fleet.s4.spec3.l"), t("fleet.s4.spec3.v")],
        [t("fleet.s4.spec4.l"), t("fleet.s4.spec4.v")],
      ],
      callout: { label: t("fleet.s4.callout"), x: "62%", y: "52%" } },
  ];

  React.useEffect(() => {
    const onScroll = () => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      const p = Math.max(0, Math.min(1, -rect.top / total));
      const idx = Math.min(slides.length - 1, Math.floor(p * slides.length * 0.999));
      setActive(idx);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [slides.length]);

  return (
    <section ref={ref} className="fleet" id="fleet">
      <div className="fleet-sticky">
        <div className="fleet-left">
          <div className="fleet-eyebrow eyebrow">{t("fleet.eyebrow")}</div>

          {slides.map((s, i) => (
            <div key={i} className={`fleet-slide ${i === active ? "active" : ""}`}>
              <div className="ix">{s.ix}</div>
              <h3 className="serif">{s.title}</h3>
              <p>{s.copy}</p>
              <div className="fleet-spec">
                {s.specs.map(([l, v], j) => (
                  <div key={j} className="fleet-spec-item">
                    <div className="l">{l}</div>
                    <div className="v">{v}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}

          <div className="fleet-nav">
            {slides.map((_, i) => (
              <div key={i} className={`fleet-nav-dot ${i === active ? "active" : ""}`}></div>
            ))}
          </div>
        </div>

        <div className="fleet-right">
          <div className="fleet-counter">
            <span className="now">0{active + 1}</span>
            <span className="div"> / 0{slides.length}</span>
          </div>

          <div className="fleet-ship">
            <img src={heroImg} alt="NewNew vessel" />
          </div>

          {slides.map((s, i) => (
            <div
              key={i}
              className={`fleet-callout ${i === active ? "active" : ""}`}
              style={{ left: s.callout.x, top: s.callout.y }}
            >
              <div className="pip"></div>
              <div className="label">
                <div className="l">{t("fleet.detail")}0{i + 1}</div>
                <div className="v">{s.callout.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ── STRATEGIC EDGE ───────────────────────────────── */

const Edge = () => {
  const t = useT();
  const cols = [
    { num: "01",
      title: <>{t("edge.c1.title.a")}<em>{t("edge.c1.title.em")}</em></>,
      copy: t("edge.c1.copy"), ft: t("edge.c1.ft") },
    { num: "02",
      title: <>{t("edge.c2.title.a")}<em>{t("edge.c2.title.em")}</em></>,
      copy: t("edge.c2.copy"), ft: t("edge.c2.ft") },
    { num: "03",
      title: <>{t("edge.c3.title.a")}<em>{t("edge.c3.title.em")}</em></>,
      copy: t("edge.c3.copy"), ft: t("edge.c3.ft") },
  ];

  return (
    <section className="edge" id="edge">
      <div className="edge-aurora"></div>
      <div className="edge-inner container">
        <h2 className="edge-headline">
          <RevealText>{t("edge.h.1")}</RevealText>
          <br />
          <em><RevealText delay={500}>{t("edge.h.2")} </RevealText></em>
          <span className="accent"><RevealText delay={1100}>{t("edge.h.3")}</RevealText></span>
        </h2>

        <div className="edge-cols">
          {cols.map((c, i) => (
            <RevealUp key={i} delay={i * 260} className="edge-col">
              <div className="num">{c.num}</div>
              <h4 className="serif">{c.title}</h4>
              <p>{c.copy}</p>
              <div className="ft">{c.ft}</div>
            </RevealUp>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ── CTA + FOOTER ─────────────────────────────────── */

const Marquee = () => {
  const t = useT();
  const items = [t("cta.mar.1"), t("cta.mar.2"), t("cta.mar.3"), t("cta.mar.4"), t("cta.mar.5")];
  const Row = () => (
    <>
      {items.map((s, i) => (
        <React.Fragment key={i}>
          <span className="star">★</span>
          <span><em>{s}</em></span>
        </React.Fragment>
      ))}
    </>
  );
  return (
    <div className="marquee">
      <div className="marquee-track">
        <Row /><Row /><Row />
      </div>
    </div>
  );
};

const MagneticButton = ({ children }) => {
  const wrapRef = React.useRef(null);
  const btnRef = React.useRef(null);

  React.useEffect(() => {
    const wrap = wrapRef.current;
    const btn = btnRef.current;
    if (!wrap || !btn) return;
    const onMove = (e) => {
      const r = wrap.getBoundingClientRect();
      const x = e.clientX - r.left - r.width / 2;
      const y = e.clientY - r.top - r.height / 2;
      btn.style.transform = `translate(${x * 0.3}px, ${y * 0.4}px)`;
    };
    const onLeave = () => {
      btn.style.transform = "translate(0,0)";
    };
    wrap.addEventListener("mousemove", onMove);
    wrap.addEventListener("mouseleave", onLeave);
    return () => {
      wrap.removeEventListener("mousemove", onMove);
      wrap.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div ref={wrapRef} className="magnetic-wrap">
      <button ref={btnRef} className="magnetic-btn" data-hover>
        <span>{children}</span>
        <span className="arrow"></span>
      </button>
    </div>
  );
};

const Footer = () => {
  const t = useT();
  return (
    <footer className="footer" id="contact">
      <div className="footer-grid">
        <div className="footer-col">
          <div className="footer-brand serif">{t("foot.brand.a")}<em>{t("foot.brand.em")}</em></div>
          <div className="footer-tag">
            {t("foot.tag.1")}<br />
            {t("foot.tag.2")}<br />
            {t("foot.tag.3")}
          </div>
        </div>
        <div className="footer-col">
          <h5>{t("foot.h.ports")}</h5>
          <ul>
            <li>Shanghai <span className="coord">CN-SHA</span></li>
            <li>Nansha <span className="coord">CN-NSA</span></li>
            <li>Taicang <span className="coord">CN-TAO</span></li>
          </ul>
        </div>
        <div className="footer-col">
          <h5>{t("foot.h.dest")}</h5>
          <ul>
            <li>Arkhangelsk <span className="coord">RU-ARH</span></li>
            <li>Kaliningrad <span className="coord">RU-KGD</span></li>
            <li>Moscow <span className="coord">RU-MOW</span></li>
          </ul>
        </div>
        <div className="footer-col">
          <h5>{t("foot.h.svc")}</h5>
          <ul>
            <li>{t("foot.svc.1")}</li>
            <li>{t("foot.svc.2")}</li>
            <li>{t("foot.svc.3")}</li>
            <li>{t("foot.svc.4")}</li>
          </ul>
        </div>
        <div className="footer-col">
          <h5>{t("foot.h.contact")}</h5>
          <ul>
            <li>{t("foot.contact.1")}</li>
            <li>{t("foot.contact.2")}</li>
            <li>{t("foot.contact.3")}</li>
            <li>{t("foot.contact.4")}</li>
          </ul>
        </div>
      </div>

      <div className="footer-base">
        <div>{t("foot.copy")}</div>
        <div>{t("foot.motto")}</div>
        <div>{t("foot.ver")}</div>
      </div>

      <div className="footer-ship-anim">
        <span className="footer-ship">▬▬▬◣◣◣◣◣▬▬▬</span>
      </div>
    </footer>
  );
};

const CTA = () => {
  const t = useT();
  return (
    <section className="cta">
      <Marquee />
      <div className="cta-block">
        <span className="eyebrow">{t("cta.eyebrow")}</span>
        <h2 className="serif">
          {t("cta.h.a")}<em>{t("cta.h.em")}</em>
        </h2>
        <MagneticButton>{t("cta.btn")}</MagneticButton>
      </div>
    </section>
  );
};

window.Nav = Nav;
window.Hero = Hero;
window.Stats = Stats;
window.Routes = Routes;
window.Fleet = Fleet;
window.Edge = Edge;
window.CTA = CTA;
window.Footer = Footer;
