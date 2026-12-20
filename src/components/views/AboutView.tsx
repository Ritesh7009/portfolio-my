import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import {
  AWARDS_LIST,
  CAPABILITIES,
  EDUCATION_LIST,
  PORTFOLIO_PROFILE,
} from '../../data/portfolioContent';
import { useApp } from '../../context/AppContext';
import { ResilientImage } from '../ResilientImage';
import { RoundedButton } from '../RoundedButton';
import { PreferencesStrip } from '../PreferencesStrip';

export function AboutView() {
  const { locale, t, navigate } = useApp();
  const portraitRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: portraitRef,
    offset: ['start end', 'end start'],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  return (
    <section className="mx-auto max-w-[1320px] px-6 pb-24 pt-14 sm:px-10 md:pt-20">
      <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
        <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
          {t.routes.about} · {PORTFOLIO_PROFILE.locationCity}
        </p>
        <PreferencesStrip tone="surface" />
      </div>

      {/* Editorial Heading */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-4xl"
      >
        <h1 className="font-display text-4xl font-normal leading-[1.1] tracking-[-0.03em] text-[#1C1D20] sm:text-6xl lg:text-[4.5rem] dark:text-[#F4F5F6]">
          {t.about.heading}
        </h1>
      </motion.div>

      {/* Biography & Parallax Portrait Split */}
      <div className="mt-16 grid grid-cols-1 items-stretch gap-12 border-t border-neutral-200 pt-14 lg:grid-cols-12 dark:border-neutral-800">
        <div className="flex flex-col justify-between gap-8 lg:col-span-5">
          <div className="space-y-6">
            <p className="text-xl font-normal leading-relaxed text-[#1C1D20] dark:text-[#F4F5F6]">
              {t.about.lead}
            </p>
            <p className="text-base leading-relaxed text-neutral-600 dark:text-neutral-300">
              {t.about.bioParagraphOne}
            </p>
            <p className="text-base leading-relaxed text-neutral-600 dark:text-neutral-300">
              {t.about.bioParagraphTwo}
            </p>
          </div>

          <div className="pt-4">
            <RoundedButton
              variant="outline"
              onClick={() => navigate('resume')}
              className="text-[#1C1D20] dark:text-[#F4F5F6]"
            >
              {t.about.viewResumeCta}
            </RoundedButton>
          </div>
        </div>

        <div
          ref={portraitRef}
          className="overflow-hidden rounded-2xl bg-[#999D9E] lg:col-span-7 dark:bg-[#181A1E]"
        >
          <motion.div
            style={{ y: portraitY }}
            className="h-full min-h-[420px] w-full will-change-transform"
          >
            <ResilientImage
              src={PORTFOLIO_PROFILE.portraitImage}
              alt={PORTFOLIO_PROFILE.fullName}
              className="h-full w-full object-cover object-top"
            />
          </motion.div>
        </div>
      </div>

      {/* 3-Column Numbered Capabilities */}
      <div className="mt-24">
        <h2 className="font-display text-3xl font-normal tracking-tight text-[#1C1D20] sm:text-4xl dark:text-[#F4F5F6]">
          {t.about.servicesHeading}
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-3">
          {CAPABILITIES.map((cap) => (
            <div
              key={cap.index}
              className="border-t border-neutral-200 pt-6 dark:border-neutral-800"
            >
              <span className="font-mono text-xs text-neutral-500 tabular-nums dark:text-neutral-400">
                {cap.index}
              </span>
              <h3 className="mt-5 font-display text-2xl font-medium tracking-tight text-[#1C1D20] dark:text-[#F4F5F6]">
                {cap.title[locale]}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-neutral-600 sm:text-base dark:text-neutral-300">
                {cap.description[locale]}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Achievements & Hackathons Ledger */}
      <div className="mt-24">
        <h2 className="font-display text-3xl font-normal tracking-tight text-[#1C1D20] sm:text-4xl dark:text-[#F4F5F6]">
          {t.about.awardsHeading}
        </h2>

        <div className="mt-10 border-t border-neutral-200 dark:border-neutral-800">
          {AWARDS_LIST.map((award) => (
            <div
              key={`${award.year}-${award.title}-${award.project}`}
              className="grid grid-cols-1 gap-2 border-b border-neutral-200 py-5 sm:grid-cols-12 sm:items-center dark:border-neutral-800"
            >
              <span className="font-mono text-sm text-neutral-500 tabular-nums sm:col-span-2 dark:text-neutral-400">
                {award.year}
              </span>
              <span className="font-display text-lg font-medium text-[#1C1D20] sm:col-span-5 dark:text-[#F4F5F6]">
                {award.title}
              </span>
              <span className="text-sm text-neutral-600 sm:col-span-3 dark:text-neutral-300">
                {award.organization}
              </span>
              <span className="text-sm text-neutral-500 sm:col-span-2 sm:text-right dark:text-neutral-400">
                {award.project}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Education & Relevant Coursework */}
      <div className="mt-24">
        <h2 className="font-display text-3xl font-normal tracking-tight text-[#1C1D20] sm:text-4xl dark:text-[#F4F5F6]">
          {t.about.educationHeading}
        </h2>

        <div className="mt-10 space-y-8">
          {EDUCATION_LIST.map((edu) => (
            <div
              key={edu.id}
              className="rounded-2xl border border-neutral-200 p-8 sm:p-10 dark:border-neutral-800 dark:bg-[#141517]"
            >
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                <h3 className="font-display text-2xl font-medium tracking-tight text-[#1C1D20] dark:text-[#F4F5F6]">
                  {edu.degree[locale]}
                </h3>
                <span className="font-mono text-sm text-neutral-500 tabular-nums dark:text-neutral-400">
                  {edu.period}
                </span>
              </div>

              <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
                {edu.institution} · {edu.location} ·{' '}
                <span className="font-mono text-[#1C1D20] tabular-nums dark:text-[#F4F5F6]">
                  {edu.gpa}
                </span>
              </p>

              <p className="mt-4 max-w-3xl text-base leading-relaxed text-neutral-600 dark:text-neutral-300">
                {edu.details[locale]}
              </p>

              <div className="mt-6 border-t border-neutral-200 pt-5 dark:border-neutral-800">
                <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                  {t.about.courseworkLabel}
                </p>
                <p className="mt-2 text-sm leading-7 text-[#1C1D20] dark:text-neutral-200">
                  {edu.coursework.join(' · ')}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
