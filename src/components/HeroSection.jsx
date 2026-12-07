import React, { useMemo } from "react";

export function LanternLayer({ count = 9, travel = 1.15 }) {
  const lanterns = useMemo(() => {
    return Array.from({ length: count }, (_, k) => {
      const l = ((k * 0x2455 + 0xc091) % 0x38f40) / 0x38f40;
      const width = 18 + l * 44;
      const bottom = (k * 23 + l * 30) % 72;
      const left = 4 + ((k * 11.3 + l * 17) % 90);
      return {
        id: k,
        left,
        bottom,
        width,
        height: width * 1.3,
        opacity: 0.55 + l * 0.45,
        climb: (100 - bottom + 18) * travel,
        drift: l > 0.5 ? 22 : -18,
        dur: 22 + l * 18
      };
    });
  }, [count, travel]);

  return (
    <div className="lanterns" aria-hidden="true">
      {lanterns.map((item) => (
        <span
          key={item.id}
          className="lantern"
          style={{
            left: `${item.left}%`,
            bottom: `${item.bottom}%`,
            width: `${item.width}px`,
            opacity: item.opacity,
            "--climb": item.climb,
            "--drift": item.drift,
            "--dur": `${item.dur}s`
          }}
        >
          <img
            src="/assets/images/lantern.webp"
            alt=""
            loading="eager"
            decoding="async"
            width={Math.round(item.width)}
            height={Math.round(item.height)}
          />
        </span>
      ))}
    </div>
  );
}

export function PetalLayer({ count = 12 }) {
  const petals = useMemo(() => {
    const hues = ["var(--peach)", "var(--blush)", "var(--rose)"];
    return Array.from({ length: count }, (_, k) => {
      const l = ((k * 0x1eef) % 0x3e5) / 0x3e5;
      const width = 6 + l * 9;
      return {
        id: k,
        left: (k * 13.7 + l * 9) % 100,
        width,
        height: width * 0.62,
        hue: hues[l > 0.6 ? 2 : l > 0.3 ? 1 : 0],
        sway: 30 + l * 50,
        dur: 13 + l * 12,
        delay: -l * 20
      };
    });
  }, [count]);

  return (
    <div className="petals" aria-hidden="true">
      {petals.map((p) => (
        <span
          key={p.id}
          className="petal"
          style={{
            left: `${p.left}%`,
            width: `${p.width}px`,
            height: `${p.height}px`,
            "--hue": p.hue,
            "--sway": p.sway,
            "--dur": `${p.dur}s`,
            "--delay": `${p.delay}s`
          }}
        >
          <span />
        </span>
      ))}
    </div>
  );
}

export default function HeroSection({ brideName, groomName, hero, dateFormatted }) {
  return (
    <section className="hero">
      <div className="hero__bg" data-parallax="bg">
        <img
          src={hero.backgroundImage}
          width="1024"
          height="1536"
          loading="eager"
          decoding="async"
          fetchPriority="high"
          alt="Watercolour illustration of a sandstone palace beneath a blush dawn sky"
        />
      </div>
      <div className="hero__wash" aria-hidden="true" />

      <LanternLayer count={10} travel={1.1} />
      <PetalLayer count={12} />

      <div className="haze" aria-hidden="true">
        <span />
        <span />
      </div>

      <div className="birds" aria-hidden="true">
        <svg viewBox="0 0 24 8">
          <path d="M1 5C4 1 7 1 10 5M14 5c3-4 6-4 9 0" />
        </svg>
        <svg viewBox="0 0 24 8">
          <path d="M1 5C4 1 7 1 10 5M14 5c3-4 6-4 9 0" />
        </svg>
        <svg viewBox="0 0 24 8">
          <path d="M1 5C4 1 7 1 10 5M14 5c3-4 6-4 9 0" />
        </svg>
      </div>

      <img
        className="hero__bloom hero__bloom--left"
        src={hero.bloomImage}
        alt=""
        aria-hidden="true"
        width="957"
        height="715"
        data-parallax="bloom"
      />
      <img
        className="hero__bloom hero__bloom--right"
        src={hero.bloomImage}
        alt=""
        aria-hidden="true"
        width="957"
        height="715"
        data-parallax="bloom"
      />

      <div className="hero__content" data-parallax="content">
        <span className="hero__invocation" role="img" aria-label="Shri Ganeshaya Namah" />
        <p className="hero__kicker">{hero.kicker}</p>

        <h1 className="hero__names">
          <span className="hero__name">{brideName}</span>
          <span className="hero__amp">&amp;</span>
          <span className="hero__name">{groomName}</span>
        </h1>

        <div className="hero__rule" />

        <p className="hero__blessing">
          <span className="gold-text shimmer">{dateFormatted}</span>
        </p>

        <a className="hero__cta glass-plate" href="#events">
          <span className="gold-text shimmer">{hero.ctaText}</span>
        </a>

        <div className="hero__scroll" aria-hidden="true">
          <svg className="icon" viewBox="0 0 24 24">
            <path d="m6 9 6 6 6-6" />
          </svg>
        </div>
      </div>
    </section>
  );
}
