"use client";

import { motion, useReducedMotion } from "framer-motion";
import { STAGES } from "@/lib/content";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** A sprout glyph that visibly grows with the stage index (0 = Seed … 5 = Grove). */
function StageGlyph({ level }: { level: number }) {
  // More foliage and a taller stem as the stage advances.
  const stemTop = 52 - level * 6;
  const leaves = Math.min(level + 1, 6);

  return (
    <svg viewBox="0 0 56 64" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id={`stem-${level}`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#176B3A" />
          <stop offset="1" stopColor="#22C55E" />
        </linearGradient>
        <linearGradient id={`leaf-${level}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7CFF5E" />
          <stop offset="1" stopColor="#22C55E" />
        </linearGradient>
      </defs>

      {/* soil line */}
      <ellipse cx="28" cy="58" rx="14" ry="2.4" fill="#22C55E" opacity="0.25" />

      {/* stem */}
      <path
        d={`M28 58 L28 ${stemTop}`}
        stroke={`url(#stem-${level})`}
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* leaves growing up the stem */}
      {Array.from({ length: leaves }).map((_, i) => {
        const y = 54 - i * ((54 - stemTop) / leaves);
        const side = i % 2 === 0 ? 1 : -1;
        const reach = 10 + i * 1.2;
        return (
          <path
            key={i}
            d={`M28 ${y} C${28 + side * reach * 0.4} ${y - 6}, ${
              28 + side * reach
            } ${y - 4}, ${28 + side * reach} ${y - 10} C${28 + side * reach * 0.5} ${
              y - 7
            }, ${28 + side * 4} ${y - 2}, 28 ${y} Z`}
            fill={`url(#leaf-${level})`}
            opacity={0.85}
          />
        );
      })}

      {/* crown bloom on later stages */}
      {level >= 3 ? (
        <circle cx="28" cy={stemTop - 3} r={3 + (level - 3)} fill={`url(#leaf-${level})`} />
      ) : null}
    </svg>
  );
}

export function GrowthJourney() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="growth" className="ceremony scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          dark
          eyebrow="The Growth Journey"
          title={
            <>
              Watch yourself <span className="text-gradient">grow</span>
            </>
          }
          description="Tracky evolves through six living stages, earned only from the commitments you keep. Seed to Grove — a visible record of who you're becoming."
        />

        {/* Horizontal, swipeable timeline */}
        <div className="relative mt-16">
          {/* the vine */}
          <div className="pointer-events-none absolute left-0 right-0 top-[44px] h-[3px] overflow-hidden rounded-full bg-white/10">
            <motion.div
              className="h-full origin-left rounded-full"
              style={{ backgroundImage: "linear-gradient(to right, #7CFF5E, #22C55E)" }}
              initial={reduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>

          <ol className="grid grid-flow-col auto-cols-[minmax(190px,1fr)] gap-5 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:auto-cols-fr">
            {STAGES.map((stage, i) => (
              <motion.li
                key={stage.name}
                className="snap-start"
                initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{
                  duration: 0.55,
                  delay: reduceMotion ? 0 : i * 0.12,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                {/* node */}
                <div className="relative mx-auto grid h-[88px] w-[88px] place-items-center rounded-full border border-emerald/30 bg-white/[0.04] p-3 shadow-[0_0_40px_-10px_rgba(34,197,94,0.5)]">
                  <StageGlyph level={i} />
                </div>

                <div className="mt-5 text-center">
                  <span className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-mint/70">
                    Stage {i + 1}
                  </span>
                  <h3 className="mt-1 text-lg font-semibold text-white">
                    {stage.name}
                  </h3>
                  <p className="text-xs font-medium text-emerald">{stage.caption}</p>
                  <p className="mt-2 text-[0.8rem] leading-relaxed text-white/55">
                    {stage.description}
                  </p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
