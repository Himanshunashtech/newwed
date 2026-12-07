import React, { forwardRef, useImperativeHandle, useRef, useState } from "react";

const MusicToggle = forwardRef(function MusicToggle({ src }, ref) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const playMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    const p = audio.play();
    if (p && p.catch) p.catch(() => {});
  };

  useImperativeHandle(ref, () => ({
    play: playMusic
  }));

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      playMusic();
    } else {
      audio.pause();
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        id="bg-music"
        src={src}
        loop
        preload="auto"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      <button
        className={`music-toggle${isPlaying ? "" : " is-muted"}`}
        id="music-toggle"
        type="button"
        onClick={toggle}
        aria-pressed={String(isPlaying)}
        aria-label={isPlaying ? "Turn music off" : "Turn music on"}
      >
        <span className="music-toggle__ring" aria-hidden="true" />
        <svg className="icon music-toggle__icon" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M9 18V5l12-2v13" />
          <circle cx="6" cy="18" r="3" />
          <circle cx="18" cy="16" r="3" />
        </svg>
        <svg className="icon music-toggle__slash" viewBox="0 0 24 24" aria-hidden="true">
          <line x1="3" y1="3" x2="21" y2="21" />
        </svg>
      </button>
    </>
  );
});

export default MusicToggle;
