import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { useApp } from '../context/AppContext';

export function CustomCursor() {
  const { cursor, t } = useApp();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const smoothX = useSpring(mouseX, { stiffness: 420, damping: 32, mass: 0.35 });
  const smoothY = useSpring(mouseY, { stiffness: 420, damping: 32, mass: 0.35 });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced) return;

    setEnabled(true);

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);
    };

    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
    };
  }, [mouseX, mouseY, visible]);

  if (!enabled || !visible || cursor.variant === 'hidden') return null;

  const isView = cursor.variant === 'view';
  const isPointer = cursor.variant === 'pointer';

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x: smoothX,
        y: smoothY,
        translateX: '-50%',
        translateY: '-50%',
      }}
      animate={{
        width: isView ? 82 : isPointer ? 22 : 10,
        height: isView ? 82 : isPointer ? 22 : 10,
        opacity: 1,
      }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      className={`pointer-events-none fixed left-0 top-0 z-[90] flex items-center justify-center rounded-full ${
        isView
          ? 'bg-[#455CE9] text-white shadow-xl'
          : isPointer
            ? 'border border-[#455CE9] bg-[#455CE9]/15'
            : 'bg-[#1C1D20] dark:bg-white'
      }`}
    >
      {isView && (
        <motion.span
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.7 }}
          transition={{ duration: 0.16 }}
          className="text-xs font-medium tracking-wide text-white whitespace-nowrap"
        >
          {cursor.label || t.work.viewCursor}
        </motion.span>
      )}
    </motion.div>
  );
}
