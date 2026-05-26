/* ── Main app ──────────────────────────────────────── */

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": "#2dd4bf",
  "snowDensity": 60,
  "grain": true,
  "customCursor": true,
  "cursorTrail": true
}/*EDITMODE-END*/;

const HERO_IMG = "assets/hero.png";

const App = () => {
  const [tweaks, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [lang, setLang] = React.useState(() => {
    try { return localStorage.getItem("nnsl-lang") || "en"; } catch { return "en"; }
  });

  React.useEffect(() => {
    try { localStorage.setItem("nnsl-lang", lang); } catch {}
    document.documentElement.lang = lang;
  }, [lang]);

  React.useEffect(() => {
    document.documentElement.style.setProperty("--aurora-teal", tweaks.accent);
  }, [tweaks.accent]);

  React.useEffect(() => {
    document.body.style.cursor = tweaks.customCursor ? "none" : "auto";
  }, [tweaks.customCursor]);

  return (
    <LangContext.Provider value={{ lang, setLang }}>
      {tweaks.grain && <Grain />}
      <Snow count={tweaks.snowDensity} />
      {tweaks.customCursor && <Cursor trail={tweaks.cursorTrail} />}

      <Nav />

      <div className="page">
        <Hero heroImg={HERO_IMG} />
        <Stats />
        <Routes />
        <Fleet heroImg={HERO_IMG} />
        <Edge />
        <CTA />
        <Footer />
      </div>

      <TweaksPanel title="Tweaks">
        <TweakSection label="Atmosphere">
          <TweakColor
            label="Aurora accent"
            value={tweaks.accent}
            onChange={(v) => setTweak("accent", v)}
            options={["#2dd4bf", "#a78bfa", "#6ee7b7", "#60a5fa", "#f472b6"]}
          />
          <TweakSlider
            label="Snow density"
            value={tweaks.snowDensity}
            onChange={(v) => setTweak("snowDensity", v)}
            min={0} max={180} step={10}
          />
          <TweakToggle
            label="Film grain"
            value={tweaks.grain}
            onChange={(v) => setTweak("grain", v)}
          />
          <TweakToggle
            label="Custom cursor"
            value={tweaks.customCursor}
            onChange={(v) => setTweak("customCursor", v)}
          />
          <TweakToggle
            label="Cursor trail"
            value={tweaks.cursorTrail}
            onChange={(v) => setTweak("cursorTrail", v)}
          />
        </TweakSection>
      </TweaksPanel>
    </LangContext.Provider>
  );
};

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
