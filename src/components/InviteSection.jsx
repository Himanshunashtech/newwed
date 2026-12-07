import React from "react";

export default function InviteSection({ bride, groom, wedding, invite }) {
  return (
    <section className="invite" aria-labelledby="invite-names">
      <div className="invite__bg" aria-hidden="true">
        <img
          src="/assets/images/invite-bg.webp"
          width="941"
          height="1672"
          alt=""
          loading="eager"
          decoding="async"
        />
      </div>

      <img
        className="invite__jhumar"
        src="/assets/images/Ornate-Pink-and-Gold-Jhumar.webp"
        width="941"
        height="1672"
        alt=""
        aria-hidden="true"
        loading="eager"
        decoding="async"
      />

      <div className="invite__card" data-reveal>
        <div className="invite__frame" aria-hidden="true" />

        <div className="invite__text">
          <p className="invite__shloka" lang="sa">
            <span>{invite.shlokaLine1}</span> <span>{invite.shlokaLine2}</span>
          </p>
          <p className="invite__overline">{invite.overline}</p>
          <p className="invite__kicker">
            {invite.kickerLine1}
            <br />
            {invite.kickerLine2}
          </p>

          <img
            className="invite__lotus"
            src="/assets/images/Pastel-Gold-Lotus-Emblem.webp"
            width="1536"
            height="1024"
            alt=""
            aria-hidden="true"
            loading="eager"
            decoding="async"
          />

          <h2 className="invite__names" id="invite-names">
            <span className="invite__person">
              <span className="invite__name">{bride.name}</span>
              <span className="invite__family">{bride.parents}</span>
            </span>
            <span className="invite__amp" aria-hidden="true">
              &amp;
            </span>
            <span className="invite__person">
              <span className="invite__name">{groom.name}</span>
              <span className="invite__family">{groom.parents}</span>
            </span>
          </h2>

          <img
            className="invite__lotus"
            src="/assets/images/Pastel-Gold-Lotus-Emblem.webp"
            width="1536"
            height="1024"
            alt=""
            aria-hidden="true"
            loading="eager"
            decoding="async"
          />

          <div className="invite__meta">
            <p className="invite__date">
              {wedding.cardDateDay}
              <sup>{wedding.cardDateSup}</sup>
              {wedding.cardDateRest}
            </p>
            <p className="invite__time">{wedding.time}</p>
            <p className="invite__venue">{wedding.venueAddress}</p>
            <a
              className="map-link"
              href={wedding.googleMapsUrl}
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
    </section>
  );
}
