import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { GALLERY_ROW_ONE, GALLERY_ROW_TWO } from '../data/portfolioContent';
import { useApp } from '../context/AppContext';
import { ResilientImage } from './ResilientImage';

export function ParallaxShowcase() {
  const { navigate, setCursor, resetCursor, t } = useApp();
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const rowOneX = useTransform(scrollYProgress, [0, 1], [-80, 90]);
  const rowTwoX = useTransform(scrollYProgress, [0, 1], [90, -80]);
  const curveScaleY = useTransform(scrollYProgress, [0.4, 1], [1, 0.15]);

  return (
    <section
      ref={containerRef}
      aria-label="Selected visual frames"
      className="relative overflow-hidden bg-white pt-10 transition-colors duration-300 dark:bg-[#0E0F11]"
    >
      <div className="flex flex-col gap-6 pb-20 sm:gap-8 sm:pb-28">
        {/* Row 1 gliding right */}
        <motion.div
          style={{ x: rowOneX }}
          className="flex w-[125vw] -ml-[12vw] gap-5 will-change-transform sm:gap-7"
        >
          {GALLERY_ROW_ONE.map((frame) => (
            <button
              key={frame.id}
              type="button"
              onClick={() => navigate('project', frame.projectSlug)}
              onMouseEnter={() => setCursor({ variant: 'view', label: t.work.viewCursor })}
              onMouseLeave={resetCursor}
              aria-label={frame.title}
              className="group relative flex w-1/4 shrink-0 items-center justify-center rounded-xl bg-neutral-100 p-4 cursor-pointer transition-transform duration-300 hover:scale-[1.01] sm:p-6 dark:bg-[#181A1E]"
            >
              <div className="aspect-[4/3] w-full overflow-hidden rounded-lg">
                <ResilientImage
                  src={frame.image}
                  alt={frame.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </button>
          ))}
        </motion.div>

        {/* Row 2 gliding left */}
        <motion.div
          style={{ x: rowTwoX }}
          className="flex w-[125vw] -ml-[12vw] gap-5 will-change-transform sm:gap-7"
        >
          {GALLERY_ROW_TWO.map((frame) => (
            <button
              key={frame.id}
              type="button"
              onClick={() => navigate('project', frame.projectSlug)}
              onMouseEnter={() => setCursor({ variant: 'view', label: t.work.viewCursor })}
              onMouseLeave={resetCursor}
              aria-label={frame.title}
              className="group relative flex w-1/4 shrink-0 items-center justify-center rounded-xl bg-neutral-100 p-4 cursor-pointer transition-transform duration-300 hover:scale-[1.01] sm:p-6 dark:bg-[#181A1E]"
            >
              <div className="aspect-[4/3] w-full overflow-hidden rounded-lg">
                <ResilientImage
                  src={frame.image}
                  alt={frame.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </button>
          ))}
        </motion.div>
      </div>

      {/* Signature Dennis Snellenberg Curved Transition into Obsidian Footer */}
      <div className="relative h-16 w-full overflow-hidden bg-[#1C1D20] dark:bg-[#090A0C] sm:h-24">
        <motion.div
          style={{ scaleY: curveScaleY }}
          className="h-full w-full origin-top will-change-transform"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 1440 120"
            preserveAspectRatio="none"
            className="h-full w-full fill-white transition-colors duration-300 dark:fill-[#0E0F11]"
          >
            <path d="M0,0 L1440,0 L1440,15 Q720,120 0,15 Z" />
          </svg>
        </motion.div>
      </div>
    </section>
  );
}
