import Image from "next/image";
import Link from "next/link";
import bagmanArt from "@/assets/img/compound-coffee-subjective.jpg";
import truckMural from "@/assets/img/truck-bagman-mural.jpg";
import { FlowText } from "./FlowText";
import { Reveal } from "./Reveal";

const pillars = [
  { t: "Coffee", d: "Espresso, matcha, cold coffee and signature drinks.", s: "shadow-[6px_6px_0_var(--color-mustard)]" },
  { t: "Events", d: "Workplace catering, pop-ups and private bookings.", s: "shadow-[6px_6px_0_var(--color-hot)]" },
  { t: "Vintage", d: "Clothing, shoes and curated finds from Compound Vintage.", s: "shadow-[6px_6px_0_var(--color-purple)]" },
];

/* The Compound's bio — Bagman, in their own words. */
const bio = [
  "Meet Bagman, the face of The Compound.",
  "We wanted a character that felt like us. Someone we could get creative with and make part of everything we’re building. Bagman came out of our love for coffee, streetwear, art, and music—the same things that shape The Compound.",
  "He’s got his own look and a little mystery to him. You’ll see him on our cups, clothing, stickers, and probably a few things we haven’t thought of yet. That’s one of our favorite parts: finding new ways to bring him into what we do.",
  "And we hope you see a little of yourself in his world, too. Whether you’re working on your own ideas, heading to an early shift, or just pulling up for your usual, there’s a place for you here.",
  "We’re a family building something we love, and Bagman is part of that family. His story is still coming together, right alongside ours. We’re excited to see where it goes and have you along for it.",
];

export function Story({ teaser = false }: { teaser?: boolean }) {
  return (
    <section id="story" className="overflow-x-clip bg-sky pb-[120px] pt-10 text-ink">
      <div className="wrap grid items-center gap-16 lg:grid-cols-[.9fr_1.1fr]">
        <Reveal className="relative min-h-[440px] lg:min-h-[540px]">
          <Image
            src={bagmanArt}
            alt="The Compound Coffee Is Subjective — Bagman graffiti artwork"
            sizes="(max-width: 1024px) 70vw, 400px"
            placeholder="blur"
            className="absolute left-0 top-0 w-[72%] -rotate-4 border-[3px] border-ink bg-black p-2 shadow-hard-lg"
          />
          <Image
            src={truckMural}
            alt="Bagman, The Compound’s paper-bag character, pouring milk into a coffee on the truck"
            sizes="(max-width: 1024px) 52vw, 300px"
            placeholder="blur"
            className="absolute bottom-0 right-0 w-[52%] rotate-5 border-[3px] border-ink shadow-[-10px_10px_0_var(--color-hot)]"
          />
          <span className="absolute right-[4%] top-[6%] z-[2] rotate-6 border-[3px] border-ink bg-mustard px-4 py-2.5 font-marker text-[1.05rem]">
            &ldquo;I ♥ coffee&rdquo;
          </span>
        </Reveal>
        <Reveal>
          <span className="eyebrow">The Face of The Compound</span>
          <h2 className="mega mt-2 text-[clamp(3.4rem,8vw,7.4rem)]">
            <span className="mb-[.12em] block font-drip text-[.72em] text-blue">meet</span>
            <FlowText text="Bagman" />
          </h2>
          <div className="copy mt-6 max-w-[620px] [&_p]:text-[1.12rem]">
            {(teaser ? bio.slice(0, 3) : bio).map((para, i) => (
              <p key={i} className={i === 0 ? "font-bold" : undefined}>
                {para}
              </p>
            ))}
          </div>
          <div className="mt-7 grid gap-3.5 sm:grid-cols-3">
            {pillars.map((p) => (
              <div key={p.t} className={`border-[3px] border-ink bg-cream p-[18px] transition duration-250 ease-pop hover:-translate-y-1.5 hover:-rotate-1 ${p.s}`}>
                <strong className="block font-display text-[1.9rem] font-normal tracking-[.02em]">{p.t}</strong>
                <span className="text-[.92rem] leading-normal">{p.d}</span>
              </div>
            ))}
          </div>
          {teaser && (
            <Link href="/about" className="btn btn-ink mt-9">
              Read Bagman’s story
            </Link>
          )}
        </Reveal>
      </div>
    </section>
  );
}
