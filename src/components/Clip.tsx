"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "./prefs";

type Labels = { soundOn: string; soundOff: string; play: string; pause: string };

/** A project clip: plays muted while on screen, pauses off screen. Turning the
 *  sound on mutes every other clip. With reduced motion it waits for a tap. */
export default function Clip({
  src,
  poster,
  label,
  labels,
}: {
  src: string;
  poster: string;
  label: string;
  labels: Labels;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(false);
  const manual = useReducedMotion(); // reduced motion: the user starts playback

  useEffect(() => {
    const v = ref.current!;
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    const onOther = (e: Event) => {
      if ((e as CustomEvent).detail !== v) {
        v.muted = true;
        setMuted(true);
      }
    };
    v.addEventListener("play", onPlay);
    v.addEventListener("pause", onPause);
    window.addEventListener("clip:sound", onOther);
    let io: IntersectionObserver | null = null;
    if (!manual) {
      io = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) v.play().catch(() => {});
          else v.pause();
        },
        { threshold: 0.35 },
      );
      io.observe(v);
    }
    return () => {
      io?.disconnect();
      v.removeEventListener("play", onPlay);
      v.removeEventListener("pause", onPause);
      window.removeEventListener("clip:sound", onOther);
    };
  }, [manual]);

  const toggleSound = () => {
    const v = ref.current!;
    const next = !muted;
    v.muted = next;
    setMuted(next);
    if (!next) {
      window.dispatchEvent(new CustomEvent("clip:sound", { detail: v }));
      if (v.paused) v.play().catch(() => {});
    }
  };

  const togglePlay = () => {
    const v = ref.current!;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  return (
    <figure className="relative mx-auto w-full max-w-[22rem]">
      <video
        ref={ref}
        className="melt aspect-[9/16] w-full object-cover"
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={label}
      />
      <div className="absolute bottom-[6%] right-[8%] flex gap-2">
        {manual && (
          <button
            type="button"
            onClick={togglePlay}
            aria-label={playing ? labels.pause : labels.play}
            className="grid size-10 place-items-center rounded-full bg-night/70 text-chalk backdrop-blur-sm transition-colors hover:bg-night"
          >
            {playing ? <PauseIcon /> : <PlayIcon />}
          </button>
        )}
        <button
          type="button"
          onClick={toggleSound}
          aria-label={muted ? labels.soundOn : labels.soundOff}
          aria-pressed={!muted}
          className="grid size-10 place-items-center rounded-full bg-night/70 text-chalk backdrop-blur-sm transition-colors hover:bg-night"
        >
          {muted ? <MutedIcon /> : <SoundIcon />}
        </button>
      </div>
    </figure>
  );
}

const iconProps = {
  width: 18,
  height: 18,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

function MutedIcon() {
  return (
    <svg {...iconProps}>
      <path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" />
      <path d="M16.5 9.5l5 5M21.5 9.5l-5 5" />
    </svg>
  );
}

function SoundIcon() {
  return (
    <svg {...iconProps}>
      <path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" />
      <path d="M16 9a4.5 4.5 0 0 1 0 6M18.6 6.4a8.2 8.2 0 0 1 0 11.2" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg {...iconProps}>
      <path d="M8 5.5v13l10.5-6.5z" />
    </svg>
  );
}

function PauseIcon() {
  return (
    <svg {...iconProps}>
      <path d="M8.5 5.5v13M15.5 5.5v13" />
    </svg>
  );
}
