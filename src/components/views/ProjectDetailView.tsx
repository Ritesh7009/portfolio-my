import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_PROJECTS } from '../../data/portfolioContent';
import { useApp } from '../../context/AppContext';
import { ResilientImage } from '../ResilientImage';
import { RoundedButton } from '../RoundedButton';
import { PreferencesStrip } from '../PreferencesStrip';

export function ProjectDetailView() {
  const { projectSlug, locale, t, navigate, setCursor, resetCursor } = useApp();
  const imageWrapRef = useRef<HTMLDivElement>(null);

  const currentIndex = Math.max(
    0,
    PORTFOLIO_PROJECTS.findIndex((p) => p.slug === projectSlug)
  );
  const project = PORTFOLIO_PROJECTS[currentIndex] || PORTFOLIO_PROJECTS[0];
  const nextProject = PORTFOLIO_PROJECTS[(currentIndex + 1) % PORTFOLIO_PROJECTS.length];

  const { scrollYProgress } = useScroll({
    target: imageWrapRef,
    offset: ['start end', 'end start'],
  });
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.06, 1]);

  return (
    <article className="mx-auto max-w-[1320px] px-6 pb-24 pt-12 sm:px-10 md:pt-16">
      <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => navigate('work')}
          onMouseEnter={() => setCursor({ variant: 'pointer' })}
          onMouseLeave={resetCursor}
          className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-neutral-600 hover:text-[#1C1D20] cursor-pointer transition-colors dark:text-neutral-300 dark:hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{t.project.backToWork}</span>
        </button>

        <PreferencesStrip tone="surface" />
      </div>

      {/* Case Study Header */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      >
        <h1 className="font-display text-4xl font-normal leading-[1.08] tracking-[-0.03em] text-[#1C1D20] sm:text-6xl lg:text-[5rem] dark:text-[#F4F5F6]">
          {project.title}
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-neutral-600 sm:text-xl dark:text-neutral-300">
          {project.summary[locale]}
        </p>
      </motion.div>

      {/* Clean Unboxed Metadata Bar */}
      <div className="mt-12 grid grid-cols-2 gap-8 border-y border-neutral-200 py-8 sm:grid-cols-4 dark:border-neutral-800">
        <div>
          <p className="text-xs text-neutral-500 dark:text-neutral-400">{t.project.role}</p>
          <p className="mt-2 text-sm font-medium text-[#1C1D20] dark:text-[#F4F5F6]">
            {project.roleLabel[locale]}
          </p>
        </div>
        <div>
          <p className="text-xs text-neutral-500 dark:text-neutral-400">{t.project.client}</p>
          <p className="mt-2 text-sm font-medium text-[#1C1D20] dark:text-[#F4F5F6]">
            {project.client}
          </p>
        </div>
        <div>
          <p className="text-xs text-neutral-500 dark:text-neutral-400">{t.project.location}</p>
          <p className="mt-2 text-sm font-medium text-[#1C1D20] dark:text-[#F4F5F6]">
            {project.location}
          </p>
        </div>
        <div>
          <p className="text-xs text-neutral-500 dark:text-neutral-400">{t.project.year}</p>
          <p className="mt-2 font-mono text-sm font-medium tabular-nums text-[#1C1D20] dark:text-[#F4F5F6]">
            {project.year}
          </p>
        </div>
      </div>

      {/* Hero Parallax Case Image */}
      <div
        ref={imageWrapRef}
        className="mt-12 overflow-hidden rounded-2xl bg-neutral-100 dark:bg-neutral-900"
      >
        <motion.div style={{ scale: imageScale }} className="aspect-[16/10] w-full will-change-transform">
          <ResilientImage
            src={project.image}
            alt={project.title}
            loading="eager"
            className="h-full w-full object-cover"
          />
        </motion.div>
      </div>

      {/* Measured Impact Metrics Row */}
      <div className="mt-14 grid grid-cols-1 gap-8 border-b border-neutral-200 pb-14 sm:grid-cols-3 dark:border-neutral-800">
        {project.metrics.map((metric) => (
          <div key={metric.value}>
            <p className="font-display text-4xl font-medium tracking-tight text-[#1C1D20] tabular-nums sm:text-5xl dark:text-[#F4F5F6]">
              {metric.value}
            </p>
            <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
              {metric.label[locale]}
            </p>
          </div>
        ))}
      </div>

      {/* Challenge & Approach Narrative */}
      <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="space-y-10 lg:col-span-7">
          <div>
            <h2 className="font-display text-2xl font-medium tracking-tight text-[#1C1D20] dark:text-[#F4F5F6]">
              {t.project.challengeHeading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-neutral-600 dark:text-neutral-300">
              {project.challenge[locale]}
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-medium tracking-tight text-[#1C1D20] dark:text-[#F4F5F6]">
              {t.project.approachHeading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-neutral-600 dark:text-neutral-300">
              {project.approach[locale]}
            </p>
          </div>
        </div>

        <div className="space-y-8 lg:col-span-5 lg:pl-10">
          <div className="border-t border-neutral-200 pt-6 dark:border-neutral-800">
            <h3 className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
              {t.project.deliverablesHeading}
            </h3>
            <p className="mt-3 text-sm leading-7 text-[#1C1D20] dark:text-neutral-200">
              {project.deliverables.join(' · ')}
            </p>
          </div>

          <div className="border-t border-neutral-200 pt-6 dark:border-neutral-800">
            <h3 className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
              {t.project.stackHeading}
            </h3>
            <p className="mt-3 text-sm leading-7 text-[#1C1D20] dark:text-neutral-200">
              {project.stack.join(' / ')}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            {project.liveUrl && (
              <RoundedButton
                variant="pill"
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="bg-[#1C1D20] text-white dark:bg-[#F4F5F6] dark:text-[#141517]"
              >
                <span>{t.project.visitLive}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </RoundedButton>
            )}
            {project.githubUrl && (
              <RoundedButton
                variant="outline"
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="text-[#1C1D20] dark:text-[#F4F5F6]"
              >
                <span>{t.project.viewSource}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </RoundedButton>
            )}
            {!project.liveUrl && !project.githubUrl && (
              <RoundedButton
                variant="outline"
                onClick={() => navigate('contact')}
                className="text-[#1C1D20] dark:text-[#F4F5F6]"
              >
                <span>{t.nav.cta}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </RoundedButton>
            )}
          </div>
        </div>
      </div>

      {/* Next Case Study Link */}
      <div className="mt-24 border-t border-neutral-200 pt-16 text-center dark:border-neutral-800">
        <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
          {t.project.nextCaseLabel}
        </p>
        <button
          type="button"
          onClick={() => navigate('project', nextProject.slug)}
          onMouseEnter={() => setCursor({ variant: 'view', label: t.work.viewCursor })}
          onMouseLeave={resetCursor}
          className="group mt-4 inline-flex flex-col items-center cursor-pointer"
        >
          <span className="font-display text-4xl font-normal tracking-tight text-[#1C1D20] transition-opacity group-hover:opacity-65 sm:text-6xl dark:text-[#F4F5F6]">
            {nextProject.title}
          </span>
          <span className="mt-3 text-sm text-neutral-500 dark:text-neutral-400">
            {nextProject.roleLabel[locale]} · <span className="font-mono">{nextProject.year}</span>
          </span>
        </button>
      </div>
    </article>
  );
}
