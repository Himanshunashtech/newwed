import React, { useEffect, useRef } from "react";
import { WEDDING_DATA } from "../data/weddingData";
import PinkEnvelope3D from "../components/PinkEnvelope3D";
import MusicToggle from "../components/MusicToggle";
import HeroSection from "../components/HeroSection";
import InviteSection from "../components/InviteSection";
import EventsSection from "../components/EventsSection";
import GallerySection from "../components/GallerySection";
import CountdownSection from "../components/CountdownSection";
import FarewellFooter from "../components/FarewellFooter";

function clamp01(val) {
  return val < 0 ? 0 : val > 1 ? 1 : val;
}

export default function HomePage() {
  const musicRef = useRef(null);
  const farewellRef = useRef(null);

  useEffect(() => {
    document.title = `${WEDDING_DATA.bride.name} & ${WEDDING_DATA.groom.name} — Wedding Invitation`;

    // Warm-preload and GPU-decode all page images in the background so every section renders in <1ms
    const urls = new Set([
      "/assets/images/opening-blush.jpg",
      WEDDING_DATA.hero.backgroundImage,
      WEDDING_DATA.hero.bloomImage,
      "/assets/images/ganeshay-namh.webp",
      "/assets/images/lantern.webp",
      "/assets/images/invite-bg.webp",
      "/assets/images/Ornate-Pink-and-Gold-Jhumar.webp",
      "/assets/images/Ornate-Ivory-Ganesha-Invitation-Frame.webp",
      "/assets/images/Pastel-Gold-Lotus-Emblem.webp",
      "/assets/images/gold-flourish.webp",
      "/assets/images/fan-left.webp",
      "/assets/images/fan-right.webp",
      "/assets/images/decor-jhoomer.webp",
      "/assets/images/decor-chandelier.webp",
      "/assets/images/decor-nazar.webp",
      "/assets/images/decor-peacock.webp",
      "/assets/images/decor-camel.webp",
      "/assets/images/decor-horse.webp",
      "/assets/images/gallery-frame.webp",
      "/assets/images/sunset-sky.jpg",
      "/assets/images/title-rule.webp",
      "/assets/images/countdown-garland.webp",
      ...WEDDING_DATA.events.map((e) => e.image),
      ...WEDDING_DATA.gallery.map((g) => g.src)
    ]);

    const warmCache = [];
    const timer = setTimeout(() => {
      urls.forEach((src) => {
        if (!src) return;
        const img = new Image();
        img.decoding = "async";
        img.src = src;
        if (img.decode) {
          img.decode().catch(() => {});
        }
        warmCache.push(img);
      });
    }, 120);

    return () => clearTimeout(timer);
  }, []);

  // Scroll reveal ([data-reveal])
  useEffect(() => {
    const els = Array.from(document.querySelectorAll("[data-reveal]"));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-in"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "-12% 0px -8% 0px" }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Hero scroll parallax
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const parallax = WEDDING_DATA.motion.parallax;
    const bg = document.querySelector('[data-parallax="bg"]');
    const content = document.querySelector('[data-parallax="content"]');
    const blooms = document.querySelectorAll('[data-parallax="bloom"]');
    let ticking = false;

    const update = () => {
      ticking = false;
      const y = window.scrollY;
      const h = window.innerHeight;
      if (y < h + 200) {
        if (bg) bg.style.translate = `0 ${clamp01(y / 900) * parallax.background}px`;
        blooms.forEach((b) => {
          b.style.translate = `0 ${clamp01(y / 900) * parallax.blooms}px`;
        });
        if (content) {
          content.style.translate = `0 ${clamp01(y / 600) * parallax.content}px`;
          content.style.opacity = String(1 - clamp01(y / parallax.fadeOverPx));
        }
      }
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <main className="page">
      <PinkEnvelope3D
        brideName={WEDDING_DATA.bride.name}
        groomName={WEDDING_DATA.groom.name}
        config={WEDDING_DATA.envelope}
        onOpenStart={() => musicRef.current?.play()}
      />

      <MusicToggle ref={musicRef} src={WEDDING_DATA.music.src} />

      <HeroSection
        brideName={WEDDING_DATA.bride.name}
        groomName={WEDDING_DATA.groom.name}
        hero={WEDDING_DATA.hero}
        dateFormatted={WEDDING_DATA.wedding.dateFormatted}
      />

      <InviteSection
        bride={WEDDING_DATA.bride}
        groom={WEDDING_DATA.groom}
        wedding={WEDDING_DATA.wedding}
        invite={WEDDING_DATA.invite}
      />

      <EventsSection
        section={WEDDING_DATA.eventsSection}
        events={WEDDING_DATA.events}
      />

      <GallerySection
        section={WEDDING_DATA.gallerySection}
        photos={WEDDING_DATA.gallery}
      />

      <div className="closing">
        <img
          className="closing__sky"
          src="/assets/images/sunset-sky.jpg"
          alt=""
          aria-hidden="true"
          width="1920"
          height="1024"
          loading="eager"
          decoding="async"
        />
        <div className="closing__wash" aria-hidden="true" />
        <div className="aurora" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>

        <CountdownSection
          targetDate={WEDDING_DATA.wedding.countdownTarget}
          countdown={WEDDING_DATA.countdown}
        />

        <FarewellFooter
          ref={farewellRef}
          brideName={WEDDING_DATA.bride.name}
          groomName={WEDDING_DATA.groom.name}
          wedding={WEDDING_DATA.wedding}
          farewell={WEDDING_DATA.farewell}
          wishes={WEDDING_DATA.wishes}
          wishMs={WEDDING_DATA.motion.wishMs}
        />
      </div>
    </main>
  );
}
