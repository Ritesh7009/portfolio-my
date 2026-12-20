import React, { useRef } from 'react';
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'motion/react';
import { ArrowDownRight } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolioContent';
import { useApp } from '../context/AppContext';
import { ResilientImage } from './ResilientImage';
import { PreferencesStrip } from './PreferencesStrip';

function VelocityMarquee({ text }: { text: string }) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 360 });
  const velocityFactor = useTransform(smoothVelocity, [-1200, 0, 1200], [-3.2, 0, 3.2]);
  const directionRef = useRef(-1);

  useAnimationFrame((_, delta) => {
    const v = velocityFactor.get();
    if (v < -0.1) directionRef.current = 1;
    else if (v > 0.1) directionRef.current = -1;

    const baseSpeed = 0.0042; // percentage per ms
    const moveBy = directionRef.current * (baseSpeed * delta) * (1 + Math.abs(v));
    let next = baseX.get() + moveBy;
    if (next <= -50) next += 50;
    if (next > 0) next -= 50;
    baseX.set(next);
  });

  const x = useTransform(baseX, (val) => `${val}%`);

  return (
    <div className="pointer-events-none select-none overflow-hidden whitespace-nowrap">
      <motion.div style={{ x }} className="inline-flex will-change-transform">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex shrink-0 items-center">
            <span className="font-display text-[clamp(4.2rem,14vw,13.5rem)] font-medium leading-[0.95] tracking-[-0.03em] text-white pr-10 sm:pr-16">
              {text} —
            </span>
            <span className="font-display text-[clamp(4.2rem,14vw,13.5rem)] font-medium leading-[0.95] tracking-[-0.03em] text-white pr-10 sm:pr-16">
              {text} —
            </span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export function Hero() {
  const { locale, t } = useApp();
  const containerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);
  const copyY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);

  return (
    <section
      ref={containerRef}
      aria-label="Introduction"
      className="relative flex min-h-[92vh] w-full flex-col justify-between overflow-hidden bg-[#999D9E] text-white transition-colors duration-300 dark:bg-[#141517]"
    >
      {/* Background Parallax Editorial Portrait */}
      <motion.div
        style={{ y: portraitY, scale: portraitScale }}
        className="pointer-events-none absolute inset-0 z-0 flex items-end justify-center will-change-transform"
      >
        <div className="relative h-[86vh] w-full max-w-[740px]">
          <ResilientImage
            src={PORTFOLIO_PROFILE.portraitImage}
            alt={`${PORTFOLIO_PROFILE.fullName} — ${PORTFOLIO_PROFILE.rolePrimary[locale]}`}
            loading="eager"
            fallbackTitle={PORTFOLIO_PROFILE.fullName}
            className="h-full w-full object-cover object-top"
          />
          {/* Subtle measured contrast scrim for legibility of marquee and role copy */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#141517]/65 via-transparent to-[#141517]/25 dark:from-[#141517]/85 dark:via-[#141517]/20 dark:to-[#141517]/50"
          />
        </div>
      </motion.div>

      {/* Top Spacer for Absolute Navbar */}
      <div className="h-24 shrink-0" aria-hidden="true" />

      {/* Middle Architectural Band: Location Anchor (Left) + Role Statement (Right) */}
      <motion.div
        style={{ y: copyY }}
        className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-end gap-8 px-6 pb-8 sm:px-10 md:flex-row md:items-center md:justify-between md:pb-12"
      >
        {/* Left-edge Dennis Snellenberg Location Anchor */}
        <div className="flex flex-col items-start gap-4">
          <div className="inline-flex items-center gap-5 rounded-full bg-[#1C1D20] py-3 pl-6 pr-3.5 text-white shadow-lg dark:border dark:border-white/10">
            <div className="text-sm leading-snug">
              <p className="text-neutral-300">{t.hero.locatedIn}</p>
              <p className="font-medium text-white">
                {PORTFOLIO_PROFILE.locationCity}, {PORTFOLIO_PROFILE.locationCountry[locale]}
              </p>
            </div>
            <div
              aria-hidden="true"
              className="flex h-12 w-12 items-center justify-center rounded-full bg-[#999D9E]/35"
            >
              <motion.svg
                animate={{ rotate: 360 }}
                transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
                className="h-6 w-6 text-white"
              >
                <circle cx="12" cy="12" r="9.5" />
                <ellipse cx="12" cy="12" rx="4.5" ry="9.5" />
                <line x1="2.5" y1="12" x2="21.5" y2="12" />
                <path d="M4.2 7.5h15.6M4.2 16.5h15.6" />
              </motion.svg>
            </div>
          </div>

          {/* Discoverable Theme + Language Utility Strip */}
          <PreferencesStrip tone="hero" />
        </div>

        {/* Right Role Title + Diagonal Affordance */}
        <div className="max-w-sm md:text-left">
          <ArrowDownRight
            className="mb-4 h-7 w-7 text-white/90"
            strokeWidth={1.6}
            aria-hidden="true"
          />
          <h1 className="font-display text-2xl font-normal leading-snug tracking-tight text-white sm:text-3xl lg:text-[2.15rem]">
            {PORTFOLIO_PROFILE.rolePrimary[locale]}
          </h1>
        </div>
      </motion.div>

      {/* Bottom Oversized Kinetic Marquee Ribbon */}
      <div className="relative z-10 w-full pb-6 pt-2 sm:pb-10">
        <VelocityMarquee text={PORTFOLIO_PROFILE.fullName} />
      </div>
    </section>
  );
}
