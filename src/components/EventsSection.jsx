import React, { useEffect, useRef } from "react";

export default function EventsSection({ section, events }) {
  const listRef = useRef(null);

  useEffect(() => {
    const container = listRef.current;
    if (!container) return;

    const cards = Array.from(container.querySelectorAll(".event"));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !("IntersectionObserver" in window)) {
      cards.forEach((el) => el.classList.add("is-open"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-open");
          } else {
            entry.target.classList.remove("is-open");
          }
        });
      },
      { threshold: 0.28, rootMargin: "0px 0px -8% 0px" }
    );

    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, [events]);

  return (
    <section className="band band--events" id="events">
      <div className="events__decor" aria-hidden="true">
        <img className="decor decor--jhoomer decor--jhoomer-l" src="/assets/images/decor-jhoomer.webp" alt="" loading="eager" decoding="async" draggable="false" />
        <img className="decor decor--jhoomer decor--jhoomer-r" src="/assets/images/decor-jhoomer.webp" alt="" loading="eager" decoding="async" draggable="false" />
        <img className="decor decor--chandelier decor--chandelier-1" src="/assets/images/decor-chandelier.webp" alt="" loading="eager" decoding="async" draggable="false" />
        <img className="decor decor--chandelier decor--chandelier-2" src="/assets/images/decor-chandelier.webp" alt="" loading="eager" decoding="async" draggable="false" />
        <img className="decor decor--nazar decor--nazar-1" src="/assets/images/decor-nazar.webp" alt="" loading="eager" decoding="async" draggable="false" />
        <img className="decor decor--nazar decor--nazar-2" src="/assets/images/decor-nazar.webp" alt="" loading="eager" decoding="async" draggable="false" />
        <img className="decor decor--nazar decor--nazar-3" src="/assets/images/decor-nazar.webp" alt="" loading="eager" decoding="async" draggable="false" />
        <img className="decor decor--peacock" src="/assets/images/decor-peacock.webp" alt="" loading="eager" decoding="async" draggable="false" />
        <img className="decor decor--camel" src="/assets/images/decor-camel.webp" alt="" loading="eager" decoding="async" draggable="false" />
        <img className="decor decor--horse" src="/assets/images/decor-horse.webp" alt="" loading="eager" decoding="async" draggable="false" />
      </div>

      <div className="wrap wrap--wide">
        <div className="head">
          <h2 className="head__title" data-reveal style={{ transitionDelay: ".08s" }}>
            {section.title}
          </h2>
          <p className="head__note" data-reveal style={{ transitionDelay: ".16s" }}>
            {section.subtitle}
          </p>
        </div>

        <div className="flourish" data-reveal="short">
          <img
            src="/assets/images/gold-flourish.webp"
            alt=""
            aria-hidden="true"
            loading="eager"
            decoding="async"
            width="888"
            height="124"
          />
        </div>

        <div className="events" ref={listRef} role="list" aria-label="Wedding events">
          {events.map((ev, idx) => (
            <article
              key={ev.id}
              className={`event event--${ev.side || (idx % 2 === 0 ? "left" : "right")}`}
              role="listitem"
              aria-label={`${idx + 1} of ${events.length}: ${ev.name}`}
            >
              <div className="event__stage">
                <div className="event__panel">
                  <div className="event__frame" aria-hidden="true" />
                  <div className="event__body">
                    <img
                      className="event__art"
                      src={ev.image}
                      alt={ev.name}
                      loading="eager"
                      decoding="async"
                      draggable="false"
                    />
                    <h3 className="event__name">{ev.name}</h3>
                    <div className="event__rule" aria-hidden="true" />
                    <p className="event__when">
                      <span className="event__date">
                        {ev.day}
                        <sup className="event__ord">{ev.ord}</sup>
                        {ev.monthYear}
                      </span>
                      <span className="event__time">{ev.time}</span>
                    </p>
                    <p className="event__venue">{ev.venue}</p>
                    <p className="event__note">{ev.note}</p>
                    <a
                      className="map-link"
                      href={ev.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M20 10c0 4.99-5.54 10.19-7.4 11.8a1 1 0 0 1-1.2 0C9.54 20.19 4 14.99 4 10a8 8 0 0 1 16 0" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                      View on map
                    </a>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
