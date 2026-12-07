import React, { useEffect, useMemo, useRef, useState } from "react";

// Lightweight GPU-composited petals
const PETALS = Array.from({ length: 14 }, (_, i) => {
  const tones = ["portal-petal--deep", "portal-petal--mid", "portal-petal--blush"];
  return {
    id: i,
    tone: tones[i % 3],
    left: ((i * 37) % 92) + 4,
    size: 14 + ((i * 7) % 14),
    duration: 7.5 + ((i * 11) % 4),
    delay: -((i * 1.7) % 9),
    rotate: (i * 47) % 360
  };
});

// Subtle twinkling gold/rose glitter motes on the closed pink envelope
const AMBIENT_GLITTER = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  x: 10 + ((i * 43) % 80),
  y: 8 + ((i * 61) % 84),
  size: 1.6 + ((i * 7) % 12) / 10,
  dur: (2.0 + ((i * 13) % 16) / 10).toFixed(2),
  delay: (-((i * 19) % 24) / 10).toFixed(2),
  isStar: i % 2 === 0,
  tone: i % 3 === 0 ? "gold" : i % 3 === 1 ? "rose" : "white"
}));

// Crisp 4-point star sparkles (transform + opacity only, 60fps GPU composited)
const STAR_SPARKLES = Array.from({ length: 22 }, (_, i) => {
  const wave2 = i >= 10;
  const angle = (i * 137.508) % 360;
  const dist = wave2 ? 26 + ((i * 47) % 58) : 14 + ((i * 37) % 36);
  const delay = wave2
    ? (0.45 + ((i * 23) % 75) / 100).toFixed(2)
    : (0.05 + ((i * 17) % 30) / 100).toFixed(2);
  const dur = wave2
    ? (1.2 + ((i * 11) % 45) / 100).toFixed(2)
    : (0.9 + ((i * 13) % 40) / 100).toFixed(2);
  const size = (2.5 + ((i * 19) % 22) / 10).toFixed(2);
  const tones = ["gold", "white", "rose"];
  return {
    id: i,
    angle,
    dist,
    delay,
    dur,
    size,
    spin: ((i % 2 === 0 ? 1 : -1) * (90 + ((i * 31) % 160))).toFixed(0),
    tone: tones[i % 3]
  };
});

// Shimmering 3D tumbling diamond glitter flakes (transform + opacity only)
const GLITTER_FLAKES = Array.from({ length: 28 }, (_, i) => {
  const angle = (i * 137.5 + 22) % 360;
  const dist = 20 + ((i * 53) % 68);
  const delay = (0.14 + ((i * 29) % 95) / 100).toFixed(2);
  const dur = (1.3 + ((i * 17) % 65) / 100).toFixed(2);
  const size = (0.95 + ((i * 11) % 11) / 10).toFixed(2);
  const tones = ["gold", "champagne", "rose", "pearl"];
  return {
    id: i,
    angle,
    dist,
    delay,
    dur,
    size,
    rotZ: (i * 73) % 360,
    tone: tones[i % 4]
  };
});

export default function PinkEnvelope3D({ brideName, groomName, config, onOpenStart, onComplete }) {
  const [ready, setReady] = useState(false);
  const [opening, setOpening] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [removed, setRemoved] = useState(false);
  const timerRef = useRef(null);

  const initials = useMemo(() => {
    const custom = config?.initials?.trim();
    if (custom) return custom;
    return `${brideName.charAt(0).toUpperCase()}&${groomName.charAt(0).toUpperCase()}`;
  }, [brideName, groomName, config?.initials]);

  const coupleTitle = useMemo(() => {
    const custom = config?.coupleTitle?.trim();
    return custom || `${brideName} & ${groomName}`;
  }, [brideName, groomName, config?.coupleTitle]);

  const hintText = config?.hintText || "Tap the seal to open";
  const openDurationMs = config?.openDurationMs ?? 2950;
  const fadeMs = config?.fadeMs ?? 900;

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const raf = requestAnimationFrame(() => setReady(true));
    return () => {
      cancelAnimationFrame(raf);
      document.body.style.overflow = "";
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const triggerLeave = () => {
    if (leaving || removed) return;
    setLeaving(true);
    timerRef.current = setTimeout(() => {
      setRemoved(true);
      document.body.style.overflow = "";
      onComplete?.();
    }, fadeMs);
  };

  const handleOpen = () => {
    if (opening || leaving || removed) return;
    setOpening(true);
    onOpenStart?.();

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    timerRef.current = setTimeout(triggerLeave, reducedMotion ? 150 : openDurationMs);
  };

  const handleSkip = (e) => {
    e.stopPropagation();
    if (timerRef.current) clearTimeout(timerRef.current);
    triggerLeave();
  };

  if (removed) return null;

  const envClasses = [
    "envelope",
    opening ? "is-playing portal-opening" : "",
    leaving ? "is-leaving" : ""
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={envClasses} id="envelope" data-opening="blush">
      <div className="envelope__backdrop" aria-hidden="true" />

      <div className="envelope__petals" aria-hidden="true">
        {PETALS.map((p) => (
          <div
            key={p.id}
            className={`portal-petal ${p.tone}`}
            style={{
              left: `${p.left}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              "--dur": `${p.duration}s`,
              "--delay": `${p.delay}s`,
              "--rot": `${p.rotate}deg`
            }}
          >
            <span />
          </div>
        ))}
      </div>

      <button
        className={`portal-frame${ready ? " is-ready" : ""}`}
        id="envelope-seal"
        type="button"
        onClick={handleOpen}
        aria-label={`Tap the seal to open the wedding invitation of ${coupleTitle}`}
      >
        <div className="portal-base" />
        <div className="portal-pocket" aria-hidden="true" />
        <div className="portal-flap" aria-hidden="true" />

        {/* Subtle ambient glitter motes on the closed card */}
        <div className="portal-ambient-glitter" aria-hidden="true">
          {AMBIENT_GLITTER.map((g) => (
            <span
              key={g.id}
              className={`portal-mote portal-mote--${g.tone}${g.isStar ? " portal-mote--star" : ""}`}
              style={{
                left: `${g.x}%`,
                top: `${g.y}%`,
                width: `${g.size}cqw`,
                height: `${g.size}cqw`,
                "--dur": `${g.dur}s`,
                "--delay": `${g.delay}s`
              }}
            >
              {g.isStar && (
                <svg viewBox="0 0 24 24">
                  <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5Z" />
                </svg>
              )}
            </span>
          ))}
        </div>

        {/* Burgundy wax seal with couple monogram */}
        <div className="portal-seal" aria-hidden="true">
          <span className="portal-seal__initials">{initials}</span>
        </div>

        <span className="portal-ring" aria-hidden="true" />

        <div className="portal-caption">
          <p className="portal-caption__names">{coupleTitle}</p>
          <p className="portal-hint">{hintText}</p>
        </div>

        {/* Shimmer sheen sweep & light layers */}
        <span className="portal-shimmer" aria-hidden="true" />
        <span className="portal-glow" aria-hidden="true" />
        <span className="portal-rays" aria-hidden="true" />
        <span className="portal-swirl" aria-hidden="true">
          <span className="portal-swirl-a" />
          <span className="portal-swirl-b" />
          <span className="portal-core" />
        </span>

        {/* Opening glitter & star-sparkle burst */}
        <div className="portal-sparks" aria-hidden="true">
          {opening &&
            STAR_SPARKLES.map((s) => (
              <span
                key={`star-${s.id}`}
                className={`portal-star portal-star--${s.tone}`}
                style={{
                  "--a": `${s.angle}deg`,
                  "--d": `${s.dist}cqw`,
                  "--delay": `${s.delay}s`,
                  "--dur": `${s.dur}s`,
                  "--spin": `${s.spin}deg`,
                  width: `${s.size}cqw`,
                  height: `${s.size}cqw`
                }}
              >
                <svg viewBox="0 0 24 24">
                  <path d="M12 0L14.4 9.6L24 12L14.4 14.4L12 24L9.6 14.4L0 12L9.6 9.6Z" />
                </svg>
              </span>
            ))}

          {opening &&
            GLITTER_FLAKES.map((f) => (
              <span
                key={`flake-${f.id}`}
                className={`portal-glitter portal-glitter--${f.tone}`}
                style={{
                  "--a": `${f.angle}deg`,
                  "--d": `${f.dist}cqw`,
                  "--delay": `${f.delay}s`,
                  "--dur": `${f.dur}s`,
                  "--rz": `${f.rotZ}deg`,
                  width: `${f.size}cqw`,
                  height: `${f.size}cqw`
                }}
              />
            ))}
        </div>

        <span className="portal-flash" aria-hidden="true" />
      </button>

      <button className="envelope__skip" id="envelope-skip" type="button" onClick={handleSkip}>
        Skip
      </button>
    </div>
  );
}
