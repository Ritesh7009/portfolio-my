import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Magnetic } from './Magnetic';
import { useApp } from '../context/AppContext';

interface RoundedButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  target?: string;
  rel?: string;
  type?: 'button' | 'submit' | 'reset';
  variant?: 'circle' | 'pill' | 'outline';
  accentColor?: string;
  className?: string;
  ariaLabel?: string;
  disabled?: boolean;
}

export function RoundedButton({
  children,
  onClick,
  href,
  target,
  rel,
  type = 'button',
  variant = 'pill',
  accentColor = '#455CE9',
  className = '',
  ariaLabel,
  disabled = false,
}: RoundedButtonProps) {
  const [hovered, setHovered] = useState(false);
  const { setCursor, resetCursor } = useApp();

  const baseStyles =
    variant === 'circle'
      ? 'relative overflow-hidden rounded-full flex items-center justify-center text-center font-medium select-none cursor-pointer transition-colors duration-200'
      : variant === 'outline'
        ? 'relative overflow-hidden rounded-full border border-neutral-300 dark:border-neutral-700 px-7 py-4 inline-flex items-center justify-center gap-2 text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200'
        : 'relative overflow-hidden rounded-full px-7 py-4 inline-flex items-center justify-center gap-2 text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200';

  const content = (
    <>
      <motion.span
        aria-hidden="true"
        initial={false}
        animate={{
          y: hovered ? '0%' : '105%',
          scale: hovered ? 1.15 : 0.85,
        }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        style={{ backgroundColor: accentColor }}
        className="pointer-events-none absolute inset-0 rounded-full"
      />
      <span
        className={`relative z-10 transition-colors duration-200 flex items-center gap-2 ${
          hovered ? 'text-white' : ''
        }`}
      >
        {children}
      </span>
    </>
  );

  const interactionHandlers = {
    onMouseEnter: () => {
      if (!disabled) {
        setHovered(true);
        setCursor({ variant: 'pointer' });
      }
    },
    onMouseLeave: () => {
      setHovered(false);
      resetCursor();
    },
  };

  if (href) {
    return (
      <Magnetic strength={variant === 'circle' ? 0.35 : 0.22}>
        <a
          href={href}
          target={target}
          rel={rel}
          aria-label={ariaLabel}
          className={`${baseStyles} ${className}`}
          {...interactionHandlers}
        >
          {content}
        </a>
      </Magnetic>
    );
  }

  return (
    <Magnetic strength={variant === 'circle' ? 0.35 : 0.22}>
      <button
        type={type}
        onClick={onClick}
        aria-label={ariaLabel}
        disabled={disabled}
        className={`${baseStyles} ${disabled ? 'opacity-50 pointer-events-none' : ''} ${className}`}
        {...interactionHandlers}
      >
        {content}
      </button>
    </Magnetic>
  );
}
