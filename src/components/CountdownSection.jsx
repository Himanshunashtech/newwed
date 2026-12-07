import React, { useEffect, useRef, useState } from "react";

function computeParts(targetMs) {
  const diff = Math.max(0, targetMs - Date.now());
  return [
    String(Math.floor(diff / 86400000)).padStart(2, "0"),
    String(Math.floor((diff % 86400000) / 3600000)).padStart(2, "0"),
    String(Math.floor((diff % 3600000) / 60000)).padStart(2, "0"),
    String(Math.floor((diff % 60000) / 1000)).padStart(2, "0")
  ];
}

export default function CountdownSection({ targetDate, countdown }) {
  const targetMs = new Date(targetDate).getTime();
  const [parts, setParts] = useState(() => computeParts(targetMs));
  const [ticks, setTicks] = useState([false, false, false, false]);
  const prevRef = useRef(parts);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const interval = setInterval(() => {
      const next = computeParts(targetMs);
      if (!reduced) {
        const changed = next.map((val, i) => val !== prevRef.current[i]);
        if (changed.some(Boolean)) {
          setTicks([false, false, false, false]);
          requestAnimationFrame(() => setTicks(changed));
        }
      }
      prevRef.current = next;
      setParts(next);
    }, 1000);

    return () => clearInterval(interval);
  }, [targetMs]);

  const labels = ["Days", "Hours", "Minutes", "Seconds"];

  return (
    <section className="finale" aria-labelledby="countdown-title">
      <div className="finale__head" data-reveal>
        <h2 className="finale__title" id="countdown-title">
          <span className="finale__lead">{countdown.lead}</span>
          <span className="finale__forever">{countdown.forever}</span>
        </h2>
        <img
          className="finale__rule"
          src="/assets/images/title-rule.webp"
          width="3546"
          height="443"
          alt=""
          aria-hidden="true"
          loading="eager"
          decoding="async"
        />
      </div>

      <div className="finale__frame" data-reveal style={{ transitionDelay: ".12s" }}>
        <img
          className="finale__art"
          src="/assets/images/countdown-garland.webp"
          width="1672"
          height="941"
          alt=""
          aria-hidden="true"
          loading="eager"
          decoding="async"
        />
        <div
          className="finale__cells"
          id="countdown"
          data-countdown={targetDate}
          role="timer"
          aria-label="Time remaining until the wedding"
        >
          {labels.map((label, i) => (
            <div key={label} className={`cd-cell cd-cell--${i + 1}`}>
              <span className={`cd-num${ticks[i] ? " is-tick" : ""}`}>{parts[i]}</span>
              <span className="cd-label">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
