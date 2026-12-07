import React, { forwardRef, useImperativeHandle, useState } from "react";
import { LanternLayer } from "./HeroSection";

const FarewellFooter = forwardRef(function FarewellFooter(
  { brideName, groomName, wedding, farewell, wishes, wishMs = 7000 },
  ref
) {
  const [releasedWishes, setReleasedWishes] = useState([]);

  const releaseWish = (customText) => {
    const text =
      customText || wishes[Math.floor(Math.random() * wishes.length)] || "";
    const id = Date.now() + Math.random();
    const left = 18 + Math.random() * 64;

    setReleasedWishes((prev) => [...prev, { id, text, left }]);
    setTimeout(() => {
      setReleasedWishes((prev) => prev.filter((item) => item.id !== id));
    }, wishMs);
  };

  useImperativeHandle(ref, () => ({
    release: releaseWish
  }));

  const handleWhatsAppShare = async () => {
    const shareTitle = `${brideName} & ${groomName} — Wedding Invitation | ${wedding.dateFormatted}`;
    const shareText = [
      `💌 *Wedding Invitation*`,
      ``,
      `*${brideName} & ${groomName}*`,
      `📅 *Date:* ${wedding.dateFormatted}`,
      `📍 *Venue:* ${wedding.venueAddress}`,
      ``,
      `Tap the link to open our wedding envelope:`,
      window.location.href
    ].join("\n");

    // On mobile browsers supporting file sharing, attach the card image directly
    if (navigator.share && navigator.canShare) {
      try {
        const res = await fetch("/assets/images/whatsapp-share-envelope.jpg");
        const blob = await res.blob();
        const file = new File([blob], "wedding-invitation.jpg", { type: "image/jpeg" });
        if (navigator.canShare({ files: [file] })) {
          await navigator.share({
            title: shareTitle,
            text: shareText,
            files: [file]
          });
          return;
        }
      } catch {
        // Fallback to WhatsApp link below
      }
    }

    const waUrl = `https://wa.me/?text=${encodeURIComponent(shareText)}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <footer className="farewell">
      <LanternLayer count={7} travel={1.05} />

      <div className="wishes" id="wishes" aria-hidden="true">
        {releasedWishes.map((w) => (
          <div key={w.id} className="wish" style={{ left: `${w.left}%` }}>
            <img src="/assets/images/lantern.webp" alt="" width="580" height="751" />
            <span>{w.text}</span>
          </div>
        ))}
      </div>

      <div className="farewell__inner">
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

        <h2 className="farewell__lines">
          {farewell.line1}
          <br />
          {farewell.line2}
        </h2>

        <div className="farewell__actions">
          <button
            className="farewell__wish glass-plate"
            type="button"
            id="release-wish"
            onClick={() => releaseWish()}
          >
            {farewell.wishButtonText}
          </button>

          <button
            className="farewell__wish farewell__share glass-plate"
            type="button"
            id="share-whatsapp"
            onClick={handleWhatsAppShare}
          >
            <svg className="icon icon--sm" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
              <polyline points="16 6 12 2 8 6" />
              <line x1="12" y1="2" x2="12" y2="15" />
            </svg>
            Share on WhatsApp
          </button>
        </div>

        <p className="farewell__signoff">
          {farewell.signoffLead}
          <br />
          {brideName} &amp; {groomName}
          <br />
          <span className="farewell__families">{farewell.familiesLabel}</span>
        </p>

        <p className="farewell__date">
          {wedding.dateFormatted}
          <br />
          {wedding.venueName}
        </p>

        <p className="farewell__made">
          Made with{" "}
          <svg className="icon icon--heart" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
          </svg>{" "}
          {farewell.madeWithText}
        </p>

        <p className="farewell__credit">{farewell.creditText}</p>
      </div>
    </footer>
  );
});

export default FarewellFooter;
