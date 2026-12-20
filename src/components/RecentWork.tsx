import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'motion/react';
import { PORTFOLIO_PROJECTS } from '../data/portfolioContent';
import { useApp } from '../context/AppContext';
import { RoundedButton } from './RoundedButton';
import { ResilientImage } from './ResilientImage';

export function RecentWork() {
  const { locale, t, navigate, setCursor, resetCursor } = useApp();
  const introRef = useRef<HTMLDivElement>(null);
  const [modalState, setModalState] = useState<{ active: boolean; index: number }>({
    active: false,
    index: 0,
  });
  const [canHover, setCanHover] = useState(false);

  const { scrollYProgress } = useScroll({
    target: introRef,
    offset: ['start end', 'end start'],
  });

  const buttonParallaxY = useTransform(scrollYProgress, [0, 1], [32, -32]);

  const previewX = useMotionValue(-500);
  const previewY = useMotionValue(-500);
  const smoothX = useSpring(previewX, { stiffness: 220, damping: 26, mass: 0.55 });
  const smoothY = useSpring(previewY, { stiffness: 220, damping: 26, mass: 0.55 });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    setCanHover(window.matchMedia('(pointer: fine)').matches);
  }, []);

  const handleListMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!canHover) return;
    previewX.set(e.clientX);
    previewY.set(e.clientY);
  };

  return (
    <section
      aria-label={t.work.recentHeading}
      className="relative bg-white text-[#1C1D20] transition-colors duration-300 dark:bg-[#0E0F11] dark:text-[#F4F5F6]"
    >
      {/* Manifesto & About Me Parallax Split */}
      <div
        ref={introRef}
        className="mx-auto max-w-[1320px] px-6 pb-20 pt-24 sm:px-10 md:pb-28 md:pt-36"
      >
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-8">
            <h2 className="font-display text-2xl font-normal leading-[1.3] tracking-[-0.02em] sm:text-3xl lg:text-[2.5rem]">
              {t.intro.manifesto}
            </h2>
          </div>

          <div className="flex flex-col items-start justify-between gap-10 lg:col-span-4 lg:pl-8">
            <p className="text-base leading-relaxed text-neutral-600 dark:text-neutral-300">
              {t.intro.subcopy}
            </p>

            <motion.div style={{ y: buttonParallaxY }} className="will-change-transform">
              <RoundedButton
                variant="circle"
                onClick={() => navigate('about')}
                className="h-36 w-36 bg-[#1C1D20] text-sm text-white sm:h-44 sm:w-44 dark:bg-[#F4F5F6] dark:text-[#141517]"
              >
                {t.intro.aboutButton}
              </RoundedButton>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Recent Work Interactive List */}
      <div
        onMouseMove={handleListMouseMove}
        className="mx-auto max-w-[1320px] px-6 pb-24 sm:px-10"
      >
        <p className="mb-8 text-xs font-medium tracking-wide text-neutral-500 dark:text-neutral-400">
          {t.work.recentHeading}
        </p>

        <div className="border-t border-neutral-200 dark:border-neutral-800">
          {PORTFOLIO_PROJECTS.filter((p) => p.featured).map((project, idx) => (
            <article
              key={project.slug}
              onMouseEnter={() => {
                setModalState({ active: true, index: idx });
                setCursor({ variant: 'view', label: t.work.viewCursor });
              }}
              onMouseLeave={() => {
                setModalState((prev) => ({ ...prev, active: false }));
                resetCursor();
              }}
              className="group border-b border-neutral-200 dark:border-neutral-800"
            >
              <button
                type="button"
                onClick={() => navigate('project', project.slug)}
                className="w-full py-8 text-left cursor-pointer sm:py-12"
              >
                {/* Mobile / Tablet visual card preview */}
                <div className="mb-6 overflow-hidden rounded-xl bg-neutral-100 dark:bg-neutral-900 lg:hidden">
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <ResilientImage
                      src={project.image}
                      alt={project.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </div>

                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center sm:px-4">
                  <h3 className="font-display text-3xl font-normal tracking-tight text-[#1C1D20] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-x-2 group-hover:opacity-65 sm:text-5xl lg:text-6xl dark:text-[#F4F5F6]">
                    {project.title}
                  </h3>

                  <div className="flex items-center gap-2 text-sm text-neutral-600 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2 sm:text-base dark:text-neutral-400">
                    <span>{project.roleLabel[locale]}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono text-xs sm:text-sm tabular-nums">
                      {project.year}
                    </span>
                  </div>
                </div>
              </button>
            </article>
          ))}
        </div>

        {/* More Work CTA */}
        <div className="mt-16 flex justify-center">
          <RoundedButton
            variant="outline"
            onClick={() => navigate('work')}
            className="min-h-[56px] px-10 text-base text-[#1C1D20] dark:text-[#F4F5F6]"
          >
            <span>{t.work.moreWorkButton}</span>
            <sup className="font-mono text-xs opacity-65 tabular-nums">
              {PORTFOLIO_PROJECTS.length}
            </sup>
          </RoundedButton>
        </div>
      </div>

      {/* Floating Cursor-Tracked Project Image Preview Modal (Desktop only) */}
      {canHover && (
        <motion.div
          aria-hidden="true"
          style={{
            x: smoothX,
            y: smoothY,
            translateX: '-50%',
            translateY: '-50%',
          }}
          initial={false}
          animate={{
            scale: modalState.active ? 1 : 0,
            opacity: modalState.active ? 1 : 0,
          }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none fixed left-0 top-0 z-40 hidden h-[300px] w-[390px] overflow-hidden rounded-xl shadow-2xl lg:block"
        >
          <motion.div
            animate={{ y: `${-modalState.index * 100}%` }}
            transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
            className="h-full w-full"
          >
            {PORTFOLIO_PROJECTS.filter((p) => p.featured).map((project) => (
              <div
                key={project.slug}
                style={{ backgroundColor: project.accentBg }}
                className="flex h-full w-full items-center justify-center p-7"
              >
                <div className="aspect-[4/3] w-full overflow-hidden rounded-md shadow-md">
                  <ResilientImage
                    src={project.image}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}
