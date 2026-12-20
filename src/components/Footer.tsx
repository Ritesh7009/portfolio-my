import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDownLeft, Check } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolioContent';
import { useApp } from '../context/AppContext';
import { RoundedButton } from './RoundedButton';
import { ResilientImage } from './ResilientImage';
import { PreferencesStrip } from './PreferencesStrip';

function useLocalTime(timezone: string) {
  const [timeString, setTimeString] = useState('');

  useEffect(() => {
    const update = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-GB', {
          timeZone: timezone,
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        }).format(new Date());
        setTimeString(formatted.toUpperCase());
      } catch {
        setTimeString('12:00 PM');
      }
    };
    update();
    const id = window.setInterval(update, 30000);
    return () => window.clearInterval(id);
  }, [timezone]);

  return timeString;
}

export function Footer() {
  const { t, navigate } = useApp();
  const footerRef = useRef<HTMLElement>(null);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const localTime = useLocalTime(PORTFOLIO_PROFILE.timezone);

  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ['start end', 'end end'],
  });

  const ctaX = useTransform(scrollYProgress, [0, 1], [-40, 20]);

  const handleCopy = async (text: string, field: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      navigate('contact');
    }
  };

  return (
    <footer
      ref={footerRef}
      className="relative overflow-hidden bg-[#1C1D20] text-white dark:bg-[#090A0C]"
    >
      <div className="mx-auto max-w-[1320px] px-6 pb-12 pt-20 sm:px-10 md:pt-28">
        {/* Top Headline Row */}
        <div className="flex items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-4 sm:gap-6">
              <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full bg-neutral-700 sm:h-20 sm:w-20">
                <ResilientImage
                  src={PORTFOLIO_PROFILE.portraitImage}
                  alt={PORTFOLIO_PROFILE.fullName}
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <h2 className="font-display text-4xl font-normal leading-none tracking-[-0.03em] sm:text-6xl lg:text-[5.2rem]">
                {t.footer.headlineLine1}
              </h2>
            </div>
            <p className="mt-1 font-display text-4xl font-normal leading-none tracking-[-0.03em] sm:text-6xl lg:text-[5.2rem]">
              {t.footer.headlineLine2}
            </p>
          </div>

          <ArrowDownLeft
            className="hidden h-7 w-7 text-neutral-400 sm:block"
            strokeWidth={1.5}
            aria-hidden="true"
          />
        </div>

        {/* Hairline Divider + Overlapping Magnetic Cobalt Circle CTA */}
        <div className="relative my-16 sm:my-20">
          <div className="h-px w-full bg-white/20" />
          <motion.div
            style={{ x: ctaX }}
            className="mt-8 flex justify-end will-change-transform sm:absolute sm:-top-20 sm:right-12 sm:mt-0"
          >
            <RoundedButton
              variant="circle"
              accentColor="#334BD3"
              onClick={() => navigate('contact')}
              className="h-36 w-36 bg-[#455CE9] text-sm text-white shadow-xl sm:h-44 sm:w-44"
            >
              {t.footer.ctaButton}
            </RoundedButton>
          </motion.div>
        </div>

        {/* Direct Contact Magnetic Buttons */}
        <div className="flex flex-wrap items-center gap-4 pt-2 sm:pt-6">
          <RoundedButton
            variant="outline"
            onClick={() => handleCopy(PORTFOLIO_PROFILE.email, 'email')}
            className="border-white/25 text-white hover:border-[#455CE9]"
          >
            {copiedField === 'email' ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>{t.footer.copiedFeedback}</span>
              </>
            ) : (
              <span>{PORTFOLIO_PROFILE.email}</span>
            )}
          </RoundedButton>

          <RoundedButton
            variant="outline"
            onClick={() => handleCopy(PORTFOLIO_PROFILE.phone, 'phone')}
            className="border-white/25 text-white hover:border-[#455CE9]"
          >
            {copiedField === 'phone' ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>{t.footer.copiedFeedback}</span>
              </>
            ) : (
              <span className="tabular-nums">{PORTFOLIO_PROFILE.phone}</span>
            )}
          </RoundedButton>
        </div>

        {/* Quiet Metadata, Live Local Time, Theme/Locale Strip & Socials */}
        <div className="mt-20 flex flex-col justify-between gap-10 border-t border-white/10 pt-8 md:flex-row md:items-end">
          <div className="flex flex-wrap items-end gap-10">
            <div>
              <p className="mb-2 text-xs text-neutral-400">{t.footer.versionLabel}</p>
              <p className="text-sm text-neutral-100">{t.footer.editionValue}</p>
            </div>
            <div>
              <p className="mb-2 text-xs text-neutral-400">{t.footer.localTimeLabel}</p>
              <p className="font-mono text-sm text-neutral-100 tabular-nums">
                {localTime} {PORTFOLIO_PROFILE.timezoneLabel}
              </p>
            </div>
          </div>

          <div className="flex flex-col items-start gap-5 md:items-end">
            <PreferencesStrip tone="footer" />
            <div>
              <p className="mb-2 text-xs text-neutral-400 md:text-right">{t.footer.socialsLabel}</p>
              <div className="flex flex-wrap gap-6 text-sm text-neutral-200">
                {PORTFOLIO_PROFILE.socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="transition-colors hover:text-white hover:underline underline-offset-4"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
