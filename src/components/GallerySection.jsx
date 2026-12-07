import React, { useEffect, useRef, useState } from "react";

export default function GallerySection({ section, photos }) {
  const [current, setCurrent] = useState(0);
  const [fading, setFading] = useState(false);
  const [lbVisible, setLbVisible] = useState(false);
  const [lbOpen, setLbOpen] = useState(false);

  const thumbRefs = useRef([]);
  const fadeTimerRef = useRef(null);
  const lbTimerRef = useRef(null);

  const activePhoto = photos[current] || { src: "", caption: "" };

  const selectPhoto = (nextIndex, instant = false) => {
    if (!photos.length) return;
    const wrapped = ((nextIndex % photos.length) + photos.length) % photos.length;

    if (instant) {
      setCurrent(wrapped);
      setFading(false);
      return;
    }

    setFading(true);
    if (fadeTimerRef.current) clearTimeout(fadeTimerRef.current);
    fadeTimerRef.current = setTimeout(() => {
      setCurrent(wrapped);
      setFading(false);
    }, 200);

    const thumbEl = thumbRefs.current[wrapped];
    if (thumbEl && thumbEl.scrollIntoView) {
      thumbEl.scrollIntoView({ inline: "center", block: "nearest" });
    }
  };

  const openLightbox = () => {
    if (lbTimerRef.current) clearTimeout(lbTimerRef.current);
    setLbVisible(true);
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => setLbOpen(true));
  };

  const closeLightbox = () => {
    setLbOpen(false);
    document.body.style.overflow = "";
    if (lbTimerRef.current) clearTimeout(lbTimerRef.current);
    lbTimerRef.current = setTimeout(() => setLbVisible(false), 300);
  };

  useEffect(() => {
    if (!lbVisible) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowLeft") selectPhoto(current - 1);
      else if (e.key === "ArrowRight") selectPhoto(current + 1);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [lbVisible, current]);

  useEffect(() => {
    return () => {
      if (fadeTimerRef.current) clearTimeout(fadeTimerRef.current);
      if (lbTimerRef.current) clearTimeout(lbTimerRef.current);
    };
  }, []);

  return (
    <>
      <section className="band band--gallery" id="gallery">
        <div className="wrap">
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

          <div className="album" data-reveal style={{ transitionDelay: ".1s" }}>
            <div
              className={`album__stage${fading ? " is-fading" : ""}`}
              id="gallery-featured"
              role="button"
              tabIndex={0}
              aria-label="View photo full screen"
              onClick={openLightbox}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  openLightbox();
                }
              }}
            >
              <img className="album__photo" id="gallery-photo" src={activePhoto.src} alt={activePhoto.caption} />
              <img
                className="album__frame"
                src="/assets/images/gallery-frame.webp"
                alt=""
                aria-hidden="true"
              />
              <button
                className="album__arrow album__arrow--prev"
                id="gallery-prev"
                type="button"
                aria-label="Previous photo"
                onClick={(e) => {
                  e.stopPropagation();
                  selectPhoto(current - 1);
                }}
              >
                <svg className="icon" viewBox="0 0 24 24">
                  <path d="M15 5l-7 7 7 7" />
                </svg>
              </button>
              <button
                className="album__arrow album__arrow--next"
                id="gallery-next"
                type="button"
                aria-label="Next photo"
                onClick={(e) => {
                  e.stopPropagation();
                  selectPhoto(current + 1);
                }}
              >
                <svg className="icon" viewBox="0 0 24 24">
                  <path d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>

            <p className="album__caption" id="gallery-caption">
              {activePhoto.caption}
            </p>

            <div className="album__dots" id="gallery-dots" role="tablist" aria-label="Gallery navigation">
              {photos.map((_, idx) => (
                <button
                  key={idx}
                  className={`album__dot${idx === current ? " is-active" : ""}`}
                  type="button"
                  role="tab"
                  aria-label={`Photo ${idx + 1}`}
                  onClick={() => selectPhoto(idx)}
                />
              ))}
            </div>

            <div className="album__thumbs" id="gallery-thumbs" role="list" aria-label="Photo thumbnails">
              {photos.map((photo, idx) => (
                <div
                  key={photo.src + idx}
                  ref={(el) => {
                    thumbRefs.current[idx] = el;
                  }}
                  className={`thumb${idx === current ? " is-active" : ""}`}
                  role="listitem"
                  aria-label={`Show photo ${idx + 1}`}
                  onClick={() => selectPhoto(idx)}
                >
                  <img className="thumb__photo" src={photo.src} alt={photo.caption} loading="eager" decoding="async" />
                  <img
                    className="thumb__art"
                    src="/assets/images/gallery-frame.webp"
                    alt=""
                    aria-hidden="true"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div
        className={`lightbox${lbOpen ? " is-open" : ""}`}
        id="gallery-lightbox"
        role="dialog"
        aria-modal="true"
        aria-label="Photo viewer"
        hidden={!lbVisible}
        onClick={(e) => {
          if (e.target === e.currentTarget) closeLightbox();
        }}
      >
        <button
          className="lightbox__close"
          id="gallery-lb-close"
          type="button"
          aria-label="Close"
          onClick={closeLightbox}
        >
          <svg className="icon" viewBox="0 0 24 24">
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </button>
        <button
          className="lightbox__step lightbox__step--prev"
          id="gallery-lb-prev"
          type="button"
          aria-label="Previous photo"
          onClick={() => selectPhoto(current - 1)}
        >
          <svg className="icon" viewBox="0 0 24 24">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </button>
        <button
          className="lightbox__step lightbox__step--next"
          id="gallery-lb-next"
          type="button"
          aria-label="Next photo"
          onClick={() => selectPhoto(current + 1)}
        >
          <svg className="icon" viewBox="0 0 24 24">
            <path d="M9 5l7 7-7 7" />
          </svg>
        </button>
        <div className="lightbox__inner">
          <img className="lightbox__img" id="gallery-lb-img" src={activePhoto.src} alt={activePhoto.caption} />
          <p className="lightbox__caption" id="gallery-lb-caption">
            {activePhoto.caption}
          </p>
        </div>
      </div>
    </>
  );
}
