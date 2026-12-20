import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { LayoutGrid, List } from 'lucide-react';
import { PORTFOLIO_PROJECTS, type ProjectCategory } from '../../data/portfolioContent';
import { useApp } from '../../context/AppContext';
import { ResilientImage } from '../ResilientImage';
import { PreferencesStrip } from '../PreferencesStrip';

type FilterMode = 'all' | 'design' | 'development';
type ViewMode = 'list' | 'grid';

export function WorkView() {
  const { locale, t, navigate, setCursor, resetCursor } = useApp();
  const [filter, setFilter] = useState<FilterMode>('all');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');

  const filteredProjects = useMemo(() => {
    if (filter === 'all') return PORTFOLIO_PROJECTS;
    return PORTFOLIO_PROJECTS.filter(
      (p) => p.category === (filter as ProjectCategory) || p.category === 'both'
    );
  }, [filter]);

  const filterButtons: { key: FilterMode; label: string; count: number }[] = [
    { key: 'all', label: t.work.filterAll, count: PORTFOLIO_PROJECTS.length },
    {
      key: 'design',
      label: t.work.filterDesign,
      count: PORTFOLIO_PROJECTS.filter((p) => p.category === 'design' || p.category === 'both')
        .length,
    },
    {
      key: 'development',
      label: t.work.filterDevelopment,
      count: PORTFOLIO_PROJECTS.filter(
        (p) => p.category === 'development' || p.category === 'both'
      ).length,
    },
  ];

  return (
    <section className="mx-auto max-w-[1320px] px-6 pb-24 pt-14 sm:px-10 md:pt-20">
      <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
        <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
          {t.routes.work} · <span className="font-mono tabular-nums">{PORTFOLIO_PROJECTS.length}</span>
        </p>
        <PreferencesStrip tone="surface" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-4xl"
      >
        <h1 className="font-display text-4xl font-normal leading-[1.1] tracking-[-0.03em] text-[#1C1D20] sm:text-6xl lg:text-[4.5rem] dark:text-[#F4F5F6]">
          {t.work.archiveTitle}
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-neutral-600 sm:text-lg dark:text-neutral-300">
          {t.work.archiveSubtitle}
        </p>
      </motion.div>

      {/* Interactive Filter Controls + View Mode Switch */}
      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-8 dark:border-neutral-800">
        <div
          role="group"
          aria-label="Filter projects by discipline"
          className="flex flex-wrap items-center gap-2"
        >
          {filterButtons.map((btn) => {
            const active = filter === btn.key;
            return (
              <button
                key={btn.key}
                type="button"
                onClick={() => setFilter(btn.key)}
                onMouseEnter={() => setCursor({ variant: 'pointer' })}
                onMouseLeave={resetCursor}
                aria-pressed={active}
                className={`min-h-[44px] rounded-full px-6 py-2.5 text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200 ${
                  active
                    ? 'bg-[#1C1D20] text-white dark:bg-[#F4F5F6] dark:text-[#141517]'
                    : 'border border-neutral-300 text-[#1C1D20] hover:border-[#1C1D20] dark:border-neutral-700 dark:text-[#F4F5F6] dark:hover:border-neutral-400'
                }`}
              >
                <span>{btn.label}</span>
                <sup className="ml-1 font-mono text-[11px] opacity-70 tabular-nums">
                  {btn.count}
                </sup>
              </button>
            );
          })}
        </div>

        <div
          role="group"
          aria-label="Toggle layout view"
          className="inline-flex items-center gap-1 rounded-full border border-neutral-200 p-1 dark:border-neutral-800"
        >
          <button
            type="button"
            onClick={() => setViewMode('list')}
            aria-pressed={viewMode === 'list'}
            aria-label={t.work.viewList}
            className={`inline-flex min-h-[40px] min-w-[44px] items-center justify-center gap-1.5 rounded-full px-3.5 text-xs font-medium cursor-pointer transition-colors ${
              viewMode === 'list'
                ? 'bg-[#1C1D20] text-white dark:bg-[#F4F5F6] dark:text-[#141517]'
                : 'text-neutral-600 hover:text-[#1C1D20] dark:text-neutral-400 dark:hover:text-white'
            }`}
          >
            <List className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">{t.work.viewList}</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('grid')}
            aria-pressed={viewMode === 'grid'}
            aria-label={t.work.viewGrid}
            className={`inline-flex min-h-[40px] min-w-[44px] items-center justify-center gap-1.5 rounded-full px-3.5 text-xs font-medium cursor-pointer transition-colors ${
              viewMode === 'grid'
                ? 'bg-[#1C1D20] text-white dark:bg-[#F4F5F6] dark:text-[#141517]'
                : 'text-neutral-600 hover:text-[#1C1D20] dark:text-neutral-400 dark:hover:text-white'
            }`}
          >
            <LayoutGrid className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">{t.work.viewGrid}</span>
          </button>
        </div>
      </div>

      {/* Results */}
      {filteredProjects.length === 0 ? (
        <p className="py-16 text-center text-neutral-500 dark:text-neutral-400">
          {t.work.noMatches}
        </p>
      ) : viewMode === 'grid' ? (
        <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-2">
          {filteredProjects.map((project, idx) => (
            <motion.article
              key={project.slug}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.06, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              onMouseEnter={() => setCursor({ variant: 'view', label: t.work.viewCursor })}
              onMouseLeave={resetCursor}
              className="group"
            >
              <button
                type="button"
                onClick={() => navigate('project', project.slug)}
                className="w-full text-left cursor-pointer"
              >
                <div
                  style={{ backgroundColor: project.accentBg }}
                  className="overflow-hidden rounded-2xl p-6 sm:p-10 transition-colors"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-lg shadow-sm">
                    <ResilientImage
                      src={project.image}
                      alt={project.title}
                      className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                    />
                  </div>
                </div>

                <div className="mt-6 border-b border-neutral-200 pb-4 dark:border-neutral-800">
                  <h2 className="font-display text-2xl font-medium tracking-tight text-[#1C1D20] sm:text-3xl dark:text-[#F4F5F6]">
                    {project.title}
                  </h2>
                </div>

                <div className="mt-3 flex items-center justify-between gap-4 text-sm text-neutral-600 dark:text-neutral-400">
                  <span>{project.roleLabel[locale]}</span>
                  <span className="font-mono text-xs tabular-nums">{project.year}</span>
                </div>
              </button>
            </motion.article>
          ))}
        </div>
      ) : (
        <div className="mt-8">
          <div className="hidden grid-cols-12 pb-4 text-xs text-neutral-500 md:grid dark:text-neutral-400">
            <span className="col-span-5">{t.work.columnClient}</span>
            <span className="col-span-3">{t.work.columnLocation}</span>
            <span className="col-span-3">{t.work.columnServices}</span>
            <span className="col-span-1 text-right">{t.work.columnYear}</span>
          </div>

          <div className="border-t border-neutral-200 dark:border-neutral-800">
            {filteredProjects.map((project) => (
              <button
                key={project.slug}
                type="button"
                onClick={() => navigate('project', project.slug)}
                onMouseEnter={() => setCursor({ variant: 'view', label: t.work.viewCursor })}
                onMouseLeave={resetCursor}
                className="group grid w-full grid-cols-1 items-center gap-2 border-b border-neutral-200 py-7 text-left cursor-pointer transition-colors hover:bg-neutral-50 md:grid-cols-12 md:px-3 dark:border-neutral-800 dark:hover:bg-white/[0.03]"
              >
                <span className="font-display text-2xl font-normal tracking-tight text-[#1C1D20] transition-transform duration-300 group-hover:translate-x-1 md:col-span-5 sm:text-3xl dark:text-[#F4F5F6]">
                  {project.title}
                </span>
                <span className="text-sm text-neutral-600 md:col-span-3 dark:text-neutral-400">
                  {project.location}
                </span>
                <span className="text-sm text-neutral-600 md:col-span-3 dark:text-neutral-400">
                  {project.roleLabel[locale]}
                </span>
                <span className="font-mono text-sm text-neutral-500 tabular-nums md:col-span-1 md:text-right dark:text-neutral-400">
                  {project.year}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
