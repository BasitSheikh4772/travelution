"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { BlurFade } from "@/components/magicui/blur-fade";
import { ShimmerButton } from "@/components/magicui/shimmer-button";

/** Home page "official film": text on the left, the portrait video in a phone-style frame on the right. */
export function BrandFilm({ c }: { c: Record<string, string> }) {
  const src = c["home.film.video"];
  const ref = useRef<HTMLVideoElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [reduce, setReduce] = useState(false);

  // autoplay (muted) only while visible; never autoplay for people who prefer reduced motion
  useEffect(() => {
    const v = ref.current;
    const el = box.current;
    if (!v || !el) return;
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReduce(rm);
    if (rm) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  if (!src) return null;
  const toggle = () => { const v = ref.current; if (!v) return; if (v.paused) v.play().catch(() => {}); else v.pause(); };

  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_auto] lg:gap-20">
        <BlurFade>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-dark">{c["home.film.eyebrow"]}</p>
          <h2 className="mt-4 font-display text-4xl font-medium leading-[1.05] text-brand sm:text-6xl">
            {c["home.film.titleStart"]} <span className="text-gold-grad">{c["home.film.titleAccent"]}</span>
          </h2>
          <p className="mt-5 max-w-xl text-muted">{c["home.film.body"]}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ShimmerButton href="/contact?topic=quote">Plan my trip <ArrowRight className="size-4" /></ShimmerButton>
            <ShimmerButton href="/tour-packages" variant="gold">Explore packages</ShimmerButton>
          </div>
        </BlurFade>

        <BlurFade delay={0.1}>
          <div ref={box} className="relative mx-auto w-[min(78vw,320px)]">
            <div className="absolute -inset-6 -z-10 rounded-[3rem] bg-gold/25 blur-3xl" />
            <div className="relative aspect-[9/16] overflow-hidden rounded-[2.2rem] border-[6px] border-brand-deep bg-brand-deep shadow-[0_40px_90px_-30px_rgba(70,13,19,0.7)]">
              <video
                ref={ref}
                src={`${src}${reduce ? "#t=0.6" : ""}`}
                muted={muted}
                loop
                playsInline
                preload="metadata"
                onPlay={() => setPlaying(true)}
                onPause={() => setPlaying(false)}
                onClick={toggle}
                className="absolute inset-0 size-full cursor-pointer object-cover"
              />
              {!playing && (
                <button type="button" onClick={toggle} aria-label="Play the Travelution film" className="absolute inset-0 grid place-items-center bg-brand-deep/30">
                  <span className="grid size-16 place-items-center rounded-full bg-gold-grad text-brand-deep shadow-xl"><Play className="ml-0.5 size-7 fill-current" /></span>
                </button>
              )}
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/60 to-transparent p-3">
                <button type="button" onClick={toggle} aria-label={playing ? "Pause" : "Play"} className="grid size-9 place-items-center rounded-full bg-white/15 text-white backdrop-blur transition hover:bg-white/25">
                  {playing ? <Pause className="size-4 fill-current" /> : <Play className="ml-0.5 size-4 fill-current" />}
                </button>
                <button type="button" onClick={() => setMuted((m) => !m)} aria-label={muted ? "Turn sound on" : "Mute"} className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-2 text-xs font-semibold text-white backdrop-blur transition hover:bg-white/25">
                  {muted ? <><VolumeX className="size-4" /> Sound on</> : <><Volume2 className="size-4" /> Mute</>}
                </button>
              </div>
            </div>
          </div>
        </BlurFade>
      </div>
    </section>
  );
}
