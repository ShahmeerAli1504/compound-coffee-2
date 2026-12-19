"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import truckNight from "@/assets/img/truck-night.jpg";
import { BagPaths } from "./Bag";

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

/* The truck is the main character: scroll pushes into it, then "Be Legendary." wipes in. */
export function Hero() {
  const hero = useRef<HTMLElement>(null);
  const truck = useRef<HTMLDivElement>(null);
  const word = useRef<HTMLHeadingElement>(null);
  const sticker = useRef<HTMLDivElement>(null);
  const reveal = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ease = (t: number) => 1 - Math.pow(1 - t, 3);
    let raf = 0;

    /* Three beats as you scroll:
       1. (0–28%)  full "THE COMPOUND" with the truck peeking below → truck rises into place
       2. (28–70%) truck pushes in, word stretches tall and fades
       3. (70–100%) "Be Legendary." wipes in                                        */
    const scene = () => {
      raf = 0;
      const h = hero.current, t = truck.current, w = word.current, s = sticker.current, rv = reveal.current;
      if (!h || !t || !w || !s || !rv) return;
      const r = h.getBoundingClientRect();
      if (r.bottom < 0) return;
      const p = reduce ? 0.28 : clamp(-r.top / (r.height - innerHeight));
      const a = ease(clamp(p / 0.28));
      const b = clamp((p - 0.28) / 0.42);
      const c = reduce ? 0 : clamp((p - 0.7) / 0.3);
      // same queries as the stack: / short: variants in globals.css
      const stack = matchMedia("(max-width: 639px), (max-width: 1023px) and (orientation: portrait)").matches;
      const short = matchMedia("(min-width: 640px) and (max-height: 500px) and (orientation: landscape)").matches;
      const compact = stack || short;
      const start = stack ? 0 : short ? -148 : -72; // word sits above the truck from the first frame
      const lift = compact ? 0 : 10;
      const rise = compact ? 1.5 : 30; // no spare room below the truck on small screens
      const zoom = compact ? 0.15 : 0.55; // the trailer nearly fills a phone, a bigger push would crop it

      w.style.transform = `translate(-50%, ${start - a * lift - b * 30}%) scaleY(${1 + b * 0.9}) scaleX(${1 - b * 0.08})`;
      w.style.opacity = String(1 - clamp((b - 0.35) / 0.45));
      t.style.transform = `translateY(${(1 - a) * rise - b * 6}vh) scale(${0.94 + a * 0.06 + b * zoom})`;
      s.style.transform = `rotate(${-10 + p * 40}deg) translateY(${p * -30}vh)`;
      rv.style.clipPath = `circle(${c * 150}% at 50% 60%)`;
    };
    const req = () => {
      if (!raf) raf = requestAnimationFrame(scene);
    };
    addEventListener("scroll", req, { passive: true });
    addEventListener("resize", req);
    scene();
    return () => {
      removeEventListener("scroll", req);
      removeEventListener("resize", req);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section ref={hero} aria-label="The Compound Coffee truck" className="relative h-[300vh] bg-[#050409] stack:h-[240vh]">
      <div className="sticky top-0 grid grid-cols-1 h-screen h-[100svh] place-items-center overflow-hidden stack:grid-rows-[minmax(0,1fr)_auto] stack:[--truck-w:min(150vw,76svh)]">
        <div className="stars absolute inset-0 animate-twinkle opacity-80" />
        <div className="absolute -inset-x-[10%] -bottom-[30%] h-[70%] bg-[radial-gradient(closest-side,rgba(90,63,176,.55),transparent)] blur-[10px]" />

        <h1
          ref={word}
          className="absolute left-1/2 top-1/2 z-[1] m-0 whitespace-nowrap font-display text-[clamp(5rem,23vw,24rem)] uppercase leading-[.8] tracking-[-.02em] text-cream will-change-transform [transform:translate(-50%,-72%)] stack:bottom-[calc(var(--truck-w)*.4+6px)] stack:top-auto stack:row-[1/2] stack:text-[25vw] stack:[transform:translate(-50%,0)] short:text-[30svh] short:[transform:translate(-50%,-148%)]"
        >
          <span className="absolute left-[.06em] top-[-.38em] font-marker text-[.22em] tracking-normal text-sky [transform:rotate(-8deg)]">the</span>
          Compound
          <span className="sr-only"> Coffee — mobile coffee truck in Reno, Nevada</span>
        </h1>

        <div ref={truck} className="truck-mask relative z-[2] mt-[12vh] w-[min(1100px,96vw,150svh)] will-change-transform [transform:translateY(30vh)_scale(.94)] stack:row-start-1 stack:mb-[calc(var(--truck-w)*-.09)] stack:mt-0 stack:w-[var(--truck-w)] stack:self-end stack:[transform:translateY(1.5vh)_scale(.94)] short:[transform:translateY(1.5vh)_scale(.94)]">
          <Image
            src={truckNight}
            alt="The Compound Coffee trailer wrapped in vibrant street art, parked at night under the Reno lights"
            priority
            placeholder="blur"
            sizes="(max-width: 639px) 150vw, (max-width: 1150px) 96vw, 1100px"
            className="h-auto w-full"
          />
        </div>

        <div
          ref={sticker}
          className="absolute bottom-[14vh] left-[6vw] z-[3] grid aspect-square w-[clamp(110px,14vw,170px)] place-items-center rounded-full border-[3px] border-ink bg-cream text-center font-marker text-[clamp(.85rem,1.3vw,1.15rem)] leading-[1.15] text-ink shadow-[6px_6px_0_var(--color-sky)] [transform:rotate(-10deg)] stack:bottom-auto stack:left-4 stack:top-[88px] stack:w-24 stack:text-[.78rem] stack:[@media(max-height:719px)]:w-20 stack:[@media(max-height:719px)]:text-[.66rem] stack:[@media(max-height:649px)]:hidden short:hidden"
        >
          Coffee
          <br />×<br />
          Culture
        </div>

        <svg viewBox="0 0 160 160" aria-hidden="true" className="absolute right-[6vw] top-[18vh] z-[3] w-[clamp(110px,13vw,160px)] animate-spin-slow stack:right-3 stack:top-[88px] stack:w-24 stack:[@media(max-height:719px)]:w-20 stack:[@media(max-height:649px)]:hidden short:hidden">
          <defs>
            <path id="hero-circ" d="M80,80 m-62,0 a62,62 0 1,1 124,0 a62,62 0 1,1 -124,0" />
          </defs>
          <text className="fill-mustard font-sans text-[11.5px] font-extrabold tracking-[2.6px]">
            <textPath href="#hero-circ">WHERE COFFEE IS SUBJECTIVE ✦ RENO NV ✦ </textPath>
          </text>
          <g transform="translate(50 48) scale(.5)" className="bag">
            <BagPaths />
          </g>
        </svg>

        <div className="wrap absolute inset-x-0 bottom-[4vh] z-[4] flex items-end justify-between gap-5 stack:relative stack:inset-x-auto stack:bottom-auto stack:row-start-2 stack:mb-[6vh] stack:flex-col stack:items-start">
          <p className="m-0 max-w-[420px] leading-[1.55] text-[#dcd6f0] stack:text-[.94rem] short:max-w-[220px] short:text-[.8rem]">
            Reno&apos;s street-art coffee truck. Specialty drinks named after the songs we love, breakfast sandwiches, and a whole lot of culture — parked at a spot near you.
          </p>
          <div className="flex flex-wrap gap-3.5 short:flex-col max-[359px]:gap-2.5 max-[359px]:[&_.btn]:px-3 max-[359px]:[&_.btn]:text-[.74rem]">
            <Link className="btn" href="/menu">See the Menu</Link>
            <Link className="btn btn-sky" href="/find-us">Find the Truck</Link>
          </div>
        </div>
        <div className="absolute bottom-[2vh] left-1/2 z-[4] -translate-x-1/2 text-[.68rem] uppercase tracking-[.3em] text-[#9b95bd] stack:hidden short:hidden">
          Scroll ↓
        </div>

        <div ref={reveal} className="pointer-events-none absolute inset-0 z-[5] grid place-items-center bg-sky [clip-path:circle(0%_at_50%_60%)]">
          <p className="mega text-center text-[clamp(3.4rem,12vw,11rem)] text-ink" aria-hidden="true">
            Be
            <br />
            <em className="not-italic text-cream [-webkit-text-stroke:3px_var(--color-ink)]">Legendary.</em>
          </p>
        </div>
      </div>
    </section>
  );
}
