/* ── Visual effect overlays ───────────────────────── */

const Grain = () => <div className="grain" aria-hidden="true" />;

const Snow = ({ count = 60 }) => {
  const flakes = React.useMemo(() => {
    return Array.from({ length: count }, (_, i) => {
      const size = 1 + Math.random() * 3;
      return {
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * -20,
        duration: 16 + Math.random() * 22,
        drift: (Math.random() - 0.5) * 200,
        op: 0.15 + Math.random() * 0.5,
        size,
      };
    });
  }, [count]);
  return (
    <div className="snow" aria-hidden="true">
      {flakes.map((f) => (
        <div
          key={f.id}
          className="snowflake"
          style={{
            left: `${f.left}%`,
            width: `${f.size}px`,
            height: `${f.size}px`,
            animationDelay: `${f.delay}s`,
            animationDuration: `${f.duration}s`,
            "--drift": `${f.drift}px`,
            "--op": f.op,
          }}
        />
      ))}
    </div>
  );
};

const Cursor = ({ trail = true }) => {
  const ringRef = React.useRef(null);
  const dotRef = React.useRef(null);
  const trailRefs = React.useRef([]);
  const TRAIL = 8;
  const target = React.useRef({ x: 0, y: 0 });
  const pos = React.useRef({ x: 0, y: 0 });
  const trailPos = React.useRef(
    Array.from({ length: TRAIL }, () => ({ x: 0, y: 0 }))
  );
  const [hover, setHover] = React.useState(false);

  React.useEffect(() => {
    const onMove = (e) => {
      target.current.x = e.clientX;
      target.current.y = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
      }
    };
    const onOver = (e) => {
      const isInteractive = e.target.closest("a, button, .route-card, [data-hover]");
      setHover(!!isInteractive);
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);

    let raf;
    const tick = () => {
      // Ring lags target a bit (heavier inertia for cinematic feel)
      pos.current.x += (target.current.x - pos.current.x) * 0.14;
      pos.current.y += (target.current.y - pos.current.y) * 0.14;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${pos.current.x}px, ${pos.current.y}px) translate(-50%, -50%)`;
      }

      // Trail dots follow each preceding dot
      if (trail) {
        let prev = target.current;
        for (let i = 0; i < TRAIL; i++) {
          const tp = trailPos.current[i];
          const lerp = 0.32 - i * 0.025;
          tp.x += (prev.x - tp.x) * lerp;
          tp.y += (prev.y - tp.y) * lerp;
          const el = trailRefs.current[i];
          if (el) {
            const scale = 1 - i * 0.07;
            el.style.transform = `translate(${tp.x}px, ${tp.y}px) translate(-50%, -50%) scale(${scale})`;
          }
          prev = tp;
        }
      }

      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      cancelAnimationFrame(raf);
    };
  }, [trail]);

  return (
    <>
      {trail && Array.from({ length: TRAIL }, (_, i) => (
        <div
          key={i}
          ref={(el) => (trailRefs.current[i] = el)}
          className="cursor-trail"
          style={{ opacity: Math.max(0, 0.5 - i * 0.055) }}
        />
      ))}
      <div ref={ringRef} className={`cursor ${hover ? "hover" : ""}`} />
      <div ref={dotRef} className="cursor-dot" />
    </>
  );
};

/* Reveal-on-enter helpers */

const useInView = (opts = { threshold: 0.2 }) => {
  const ref = React.useRef(null);
  const [inView, setInView] = React.useState(false);
  React.useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      opts
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
};

const RevealText = ({ children, delay = 0, className = "", tag: Tag = "span" }) => {
  const [ref, inView] = useInView({ threshold: 0.3 });
  const chars = String(children).split("");
  return (
    <Tag ref={ref} className={className} aria-label={children}>
      {chars.map((c, i) => (
        <span
          key={i}
          className={`reveal-char ${inView ? "in" : ""}`}
          style={{ transitionDelay: `${delay + i * 22}ms` }}
        >
          {c === " " ? "\u00A0" : c}
        </span>
      ))}
    </Tag>
  );
};

const RevealUp = ({ children, delay = 0, className = "" }) => {
  const [ref, inView] = useInView({ threshold: 0.2 });
  return (
    <div
      ref={ref}
      className={`reveal-up ${inView ? "in" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

/* Counter that animates from 0 → value when in view */

const Counter = ({ to, duration = 1800, format = (v) => v.toLocaleString() }) => {
  const [ref, inView] = useInView({ threshold: 0.4 });
  const [val, setVal] = React.useState(0);
  React.useEffect(() => {
    if (!inView) return;
    let start = null;
    let raf;
    const step = (t) => {
      if (start === null) start = t;
      const p = Math.min((t - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(to * eased);
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, duration]);
  return <span ref={ref}>{format(Math.round(val))}</span>;
};

window.Grain = Grain;
window.Snow = Snow;
window.Cursor = Cursor;
window.useInView = useInView;
window.RevealText = RevealText;
window.RevealUp = RevealUp;
window.Counter = Counter;
