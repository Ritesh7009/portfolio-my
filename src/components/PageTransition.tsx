import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useApp } from '../context/AppContext';

const GREETINGS = ['Hello', 'Hallo', 'Bonjour', 'Hola', 'Welcome'];

export function InitialPreloader() {
  const [show, setShow] = useState(false);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const reduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const alreadySeen = window.sessionStorage.getItem('portfolio_preloader_seen');
    if (reduced || alreadySeen) return;

    setShow(true);
    window.sessionStorage.setItem('portfolio_preloader_seen', '1');
  }, []);

  useEffect(() => {
    if (!show) return;
    if (index >= GREETINGS.length - 1) {
      const doneTimer = window.setTimeout(() => setShow(false), 320);
      return () => window.clearTimeout(doneTimer);
    }
    const stepTimer = window.setTimeout(
      () => setIndex((prev) => prev + 1),
      index === 0 ? 340 : 140
    );
    return () => window.clearTimeout(stepTimer);
  }, [show, index]);

  return (
    <AnimatePresence mode="wait">
      {show && (
        <motion.div
          key="preloader"
          initial={{ y: 0 }}
          exit={{ y: '-108%' }}
          transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#141517] text-white"
          aria-live="polite"
        >
          <motion.p
            key={GREETINGS[index]}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.18 }}
            className="font-display text-3xl sm:text-5xl font-medium tracking-tight"
          >
            {GREETINGS[index]}
          </motion.p>
          <svg
            aria-hidden="true"
            viewBox="0 0 1440 120"
            preserveAspectRatio="none"
            className="pointer-events-none absolute -bottom-[119px] left-0 h-[120px] w-full fill-[#141517]"
          >
            <path d="M0,0 L1440,0 L1440,20 Q720,120 0,20 Z" />
          </svg>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function RouteTransitionCurtain() {
  const { isTransitioning, transitionLabel } = useApp();

  return (
    <AnimatePresence>
      {isTransitioning && (
        <motion.div
          key="route-curtain"
          initial={{ y: '108%' }}
          animate={{ y: '0%' }}
          exit={{ y: '-108%' }}
          transition={{ duration: 0.42, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[95] flex items-center justify-center bg-[#141517] text-white"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 1440 100"
            preserveAspectRatio="none"
            className="pointer-events-none absolute -top-[99px] left-0 h-[100px] w-full fill-[#141517]"
          >
            <path d="M0,100 L1440,100 L1440,80 Q720,-20 0,80 Z" />
          </svg>
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="font-display text-3xl sm:text-5xl font-medium tracking-tight"
          >
            {transitionLabel}
          </motion.span>
          <svg
            viewBox="0 0 1440 100"
            preserveAspectRatio="none"
            className="pointer-events-none absolute -bottom-[99px] left-0 h-[100px] w-full fill-[#141517]"
          >
            <path d="M0,0 L1440,0 L1440,20 Q720,120 0,20 Z" />
          </svg>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
