import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Printer } from 'lucide-react';
import {
  AWARDS_LIST,
  EDUCATION_LIST,
  EXPERIENCE_TIMELINE,
  PORTFOLIO_PROFILE,
  PORTFOLIO_PROJECTS,
  SKILL_GROUPS,
} from '../../data/portfolioContent';
import { useApp } from '../../context/AppContext';
import { RoundedButton } from '../RoundedButton';
import { PreferencesStrip } from '../PreferencesStrip';

export function ResumeView() {
  const { locale, t, navigate } = useApp();

  const handlePrint = () => {
    if (typeof window !== 'undefined' && typeof window.print === 'function') {
      window.print();
    }
  };

  return (
    <section className="mx-auto max-w-[1200px] px-6 pb-24 pt-14 sm:px-10 md:pt-20">
      <div className="mb-10 flex flex-wrap items-center justify-between gap-4 no-print">
        <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
          {t.routes.resume} · {PORTFOLIO_PROFILE.fullName}
        </p>
        <PreferencesStrip tone="surface" />
      </div>

      {/* Resume Header */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col justify-between gap-8 border-b border-neutral-200 pb-12 lg:flex-row lg:items-end dark:border-neutral-800"
      >
        <div className="max-w-2xl">
          <h1 className="font-display text-4xl font-normal leading-[1.08] tracking-[-0.03em] text-[#1C1D20] sm:text-6xl dark:text-[#F4F5F6]">
            {t.resume.heading}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-neutral-600 sm:text-lg dark:text-neutral-300">
            {t.resume.subtitle}
          </p>
          <p className="mt-4 text-sm text-neutral-500 dark:text-neutral-400">
            {PORTFOLIO_PROFILE.fullName} · {PORTFOLIO_PROFILE.locationCity},{' '}
            {PORTFOLIO_PROFILE.locationCountry[locale]} · {PORTFOLIO_PROFILE.phone} ·{' '}
            {PORTFOLIO_PROFILE.email}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 no-print">
          <RoundedButton
            variant="outline"
            onClick={handlePrint}
            className="text-[#1C1D20] dark:text-[#F4F5F6]"
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            <span>{t.resume.printButton}</span>
          </RoundedButton>
          <RoundedButton
            variant="pill"
            onClick={() => navigate('contact')}
            className="bg-[#1C1D20] text-white dark:bg-[#F4F5F6] dark:text-[#141517]"
          >
            {t.resume.contactButton}
          </RoundedButton>
        </div>
      </motion.div>

      {/* Objective */}
      <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <h2 className="font-display text-xl font-medium tracking-tight text-[#1C1D20] dark:text-[#F4F5F6]">
            {t.resume.objectiveHeading}
          </h2>
        </div>
        <div className="lg:col-span-9">
          <p className="text-base leading-relaxed text-[#1C1D20] sm:text-lg dark:text-neutral-200">
            {PORTFOLIO_PROFILE.objective[locale]}
          </p>
        </div>
      </div>

      {/* Education */}
      <div className="mt-14 grid grid-cols-1 gap-8 border-t border-neutral-200 pt-14 lg:grid-cols-12 dark:border-neutral-800">
        <div className="lg:col-span-3">
          <h2 className="font-display text-xl font-medium tracking-tight text-[#1C1D20] dark:text-[#F4F5F6]">
            {t.resume.educationHeading}
          </h2>
        </div>

        <div className="space-y-8 lg:col-span-9">
          {EDUCATION_LIST.map((edu) => (
            <div key={edu.id}>
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                <h3 className="font-display text-2xl font-medium text-[#1C1D20] dark:text-[#F4F5F6]">
                  {edu.degree[locale]}
                </h3>
                <span className="font-mono text-sm text-neutral-500 tabular-nums dark:text-neutral-400">
                  {edu.period}
                </span>
              </div>
              <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
                {edu.institution}, {edu.location} ·{' '}
                <span className="font-mono text-[#1C1D20] tabular-nums dark:text-[#F4F5F6]">
                  {edu.gpa}
                </span>
              </p>
              <p className="mt-4 text-xs font-medium text-neutral-500 dark:text-neutral-400">
                {t.resume.courseworkLabel}
              </p>
              <p className="mt-1.5 text-sm leading-7 text-neutral-700 dark:text-neutral-300">
                {edu.coursework.join(' · ')}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Experience Timeline */}
      <div className="mt-14 grid grid-cols-1 gap-8 border-t border-neutral-200 pt-14 lg:grid-cols-12 dark:border-neutral-800">
        <div className="lg:col-span-3">
          <h2 className="font-display text-xl font-medium tracking-tight text-[#1C1D20] dark:text-[#F4F5F6]">
            {t.resume.experienceHeading}
          </h2>
        </div>

        <div className="space-y-10 lg:col-span-9">
          {EXPERIENCE_TIMELINE.map((item) => (
            <div key={item.id}>
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                <h3 className="font-display text-2xl font-medium tracking-tight text-[#1C1D20] dark:text-[#F4F5F6]">
                  {item.role[locale]} — {item.company}
                </h3>
                <span className="font-mono text-sm text-neutral-500 tabular-nums dark:text-neutral-400">
                  {item.period}
                </span>
              </div>

              <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
                {item.location} · {item.stack.join(' / ')}
              </p>

              <p className="mt-4 text-base leading-relaxed text-neutral-600 dark:text-neutral-300">
                {item.summary[locale]}
              </p>

              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#1C1D20] dark:text-neutral-200">
                {item.highlights[locale].map((bullet) => (
                  <li key={bullet} className="flex gap-3">
                    <span aria-hidden="true" className="text-neutral-400">
                      —
                    </span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Technical Skills */}
      <div className="mt-14 grid grid-cols-1 gap-8 border-t border-neutral-200 pt-14 lg:grid-cols-12 dark:border-neutral-800">
        <div className="lg:col-span-3">
          <h2 className="font-display text-xl font-medium tracking-tight text-[#1C1D20] dark:text-[#F4F5F6]">
            {t.resume.skillsHeading}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 lg:col-span-9">
          {SKILL_GROUPS.map((group) => (
            <div key={group.category.en}>
              <h3 className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                {group.category[locale]}
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-[#1C1D20] dark:text-neutral-200">
                {group.items.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Key Projects Summary */}
      <div className="mt-14 grid grid-cols-1 gap-8 border-t border-neutral-200 pt-14 lg:grid-cols-12 dark:border-neutral-800">
        <div className="lg:col-span-3">
          <h2 className="font-display text-xl font-medium tracking-tight text-[#1C1D20] dark:text-[#F4F5F6]">
            {t.resume.projectsHeading}
          </h2>
        </div>

        <div className="space-y-8 lg:col-span-9">
          {PORTFOLIO_PROJECTS.map((project) => (
            <div
              key={project.slug}
              className="border-b border-neutral-200 pb-6 last:border-b-0 dark:border-neutral-800"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <button
                  type="button"
                  onClick={() => navigate('project', project.slug)}
                  className="group inline-flex items-center gap-1.5 font-display text-xl font-medium text-[#1C1D20] hover:text-[#455CE9] cursor-pointer transition-colors dark:text-[#F4F5F6]"
                >
                  <span>{project.title}</span>
                  <ArrowUpRight
                    className="h-4 w-4 opacity-50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100 no-print"
                    aria-hidden="true"
                  />
                </button>
                <span className="text-xs text-neutral-500 dark:text-neutral-400">
                  {project.statusLabel[locale]} ·{' '}
                  <span className="font-mono tabular-nums">{project.year}</span>
                </span>
              </div>

              <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
                {project.stack.join(' · ')}
              </p>

              <p className="mt-3 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
                {project.summary[locale]}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Achievements & Activities */}
      <div className="mt-14 grid grid-cols-1 gap-8 border-t border-neutral-200 pt-14 lg:grid-cols-12 dark:border-neutral-800">
        <div className="lg:col-span-3">
          <h2 className="font-display text-xl font-medium tracking-tight text-[#1C1D20] dark:text-[#F4F5F6]">
            {t.resume.awardsHeading}
          </h2>
        </div>

        <div className="space-y-4 lg:col-span-9">
          {AWARDS_LIST.map((award) => (
            <div
              key={`${award.year}-${award.title}`}
              className="flex flex-wrap items-baseline justify-between gap-2 border-b border-neutral-200 pb-4 text-sm dark:border-neutral-800"
            >
              <span className="font-medium text-[#1C1D20] dark:text-[#F4F5F6]">
                {award.title} — {award.organization}
              </span>
              <span className="text-neutral-500 dark:text-neutral-400">
                {award.project} · <span className="font-mono tabular-nums">{award.year}</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
