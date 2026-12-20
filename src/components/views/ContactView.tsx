import React, { useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../../data/portfolioContent';
import { useApp } from '../../context/AppContext';
import { RoundedButton } from '../RoundedButton';
import { ResilientImage } from '../ResilientImage';
import { PreferencesStrip } from '../PreferencesStrip';

interface FormState {
  name: string;
  email: string;
  organization: string;
  services: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  organization: '',
  services: '',
  message: '',
};

export function ContactView() {
  const { locale, t } = useApp();
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (error) setError(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();
    const trimmedMessage = form.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError(t.contact.validationRequired);
      return;
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);
    if (!emailValid) {
      setError(t.contact.validationEmail);
      return;
    }

    setSubmitted(true);
    setError(null);
  };

  const fields: {
    index: string;
    key: keyof FormState;
    label: string;
    placeholder: string;
    type?: 'text' | 'email' | 'textarea';
    required?: boolean;
  }[] = [
    {
      index: '01',
      key: 'name',
      label: t.contact.q1Label,
      placeholder: t.contact.q1Placeholder,
      type: 'text',
      required: true,
    },
    {
      index: '02',
      key: 'email',
      label: t.contact.q2Label,
      placeholder: t.contact.q2Placeholder,
      type: 'email',
      required: true,
    },
    {
      index: '03',
      key: 'organization',
      label: t.contact.q3Label,
      placeholder: t.contact.q3Placeholder,
      type: 'text',
    },
    {
      index: '04',
      key: 'services',
      label: t.contact.q4Label,
      placeholder: t.contact.q4Placeholder,
      type: 'text',
    },
    {
      index: '05',
      key: 'message',
      label: t.contact.q5Label,
      placeholder: t.contact.q5Placeholder,
      type: 'textarea',
      required: true,
    },
  ];

  return (
    <section className="mx-auto max-w-[1320px] px-6 pb-24 pt-14 sm:px-10 md:pt-20">
      <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
        <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
          {t.routes.contact} · {PORTFOLIO_PROFILE.locationCity}
        </p>
        <PreferencesStrip tone="surface" />
      </div>

      {/* Editorial Contact Heading */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end"
      >
        <div className="max-w-3xl">
          <h1 className="font-display text-4xl font-normal leading-[1.08] tracking-[-0.03em] text-[#1C1D20] sm:text-6xl lg:text-[4.5rem] dark:text-[#F4F5F6]">
            {t.contact.heading}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-neutral-600 sm:text-lg dark:text-neutral-300">
            {t.contact.subtitle}
          </p>
        </div>

        <div className="h-20 w-20 shrink-0 overflow-hidden rounded-full bg-[#999D9E] sm:h-24 sm:w-24">
          <ResilientImage
            src={PORTFOLIO_PROFILE.portraitImage}
            alt={PORTFOLIO_PROFILE.fullName}
            className="h-full w-full object-cover object-top"
          />
        </div>
      </motion.div>

      {/* Main Split: Numbered Editorial Form + Direct Contact Sidebar */}
      <div className="mt-16 grid grid-cols-1 gap-16 lg:grid-cols-12">
        <div className="lg:col-span-8">
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              role="status"
              className="rounded-2xl border border-neutral-200 p-10 dark:border-neutral-800 dark:bg-[#141517]"
            >
              <CheckCircle2 className="h-10 w-10 text-[#455CE9]" aria-hidden="true" />
              <h2 className="mt-5 font-display text-3xl font-medium tracking-tight text-[#1C1D20] dark:text-[#F4F5F6]">
                {t.contact.successTitle}
              </h2>
              <p className="mt-3 max-w-lg text-base leading-relaxed text-neutral-600 dark:text-neutral-300">
                {t.contact.successBody}
              </p>
              <div className="mt-8">
                <RoundedButton
                  variant="outline"
                  onClick={() => {
                    setForm(INITIAL_FORM);
                    setSubmitted(false);
                  }}
                  className="text-[#1C1D20] dark:text-[#F4F5F6]"
                >
                  {t.contact.sendAnother}
                </RoundedButton>
              </div>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="border-t border-neutral-200 dark:border-neutral-800">
              {fields.map((field) => {
                const inputId = `contact-field-${field.key}`;
                return (
                  <div
                    key={field.key}
                    className="grid grid-cols-1 gap-3 border-b border-neutral-200 py-8 sm:grid-cols-12 sm:gap-6 dark:border-neutral-800"
                  >
                    <span className="font-mono text-xs text-neutral-400 tabular-nums sm:col-span-1 sm:pt-2">
                      {field.index}
                    </span>
                    <div className="sm:col-span-11">
                      <label
                        htmlFor={inputId}
                        className="block font-display text-xl font-normal text-[#1C1D20] sm:text-2xl dark:text-[#F4F5F6]"
                      >
                        {field.label}
                      </label>
                      {field.type === 'textarea' ? (
                        <textarea
                          id={inputId}
                          rows={4}
                          required={field.required}
                          value={form[field.key]}
                          onChange={(e) => handleChange(field.key, e.target.value)}
                          placeholder={field.placeholder}
                          className="mt-3 w-full resize-none bg-transparent text-base text-[#1C1D20] placeholder:text-neutral-400 focus:outline-none sm:text-lg dark:text-[#F4F5F6] dark:placeholder:text-neutral-500"
                        />
                      ) : (
                        <input
                          id={inputId}
                          type={field.type || 'text'}
                          required={field.required}
                          value={form[field.key]}
                          onChange={(e) => handleChange(field.key, e.target.value)}
                          placeholder={field.placeholder}
                          className="mt-3 w-full bg-transparent py-1 text-base text-[#1C1D20] placeholder:text-neutral-400 focus:outline-none sm:text-lg dark:text-[#F4F5F6] dark:placeholder:text-neutral-500"
                        />
                      )}
                    </div>
                  </div>
                );
              })}

              {error && (
                <p
                  role="alert"
                  className="mt-6 text-sm font-medium text-red-600 dark:text-red-400"
                >
                  {error}
                </p>
              )}

              <div className="mt-12 flex justify-end">
                <RoundedButton
                  type="submit"
                  variant="circle"
                  accentColor="#334BD3"
                  className="h-36 w-36 bg-[#455CE9] text-sm text-white shadow-lg sm:h-44 sm:w-44"
                >
                  {t.contact.submitButton}
                </RoundedButton>
              </div>
            </form>
          )}
        </div>

        {/* Direct Contact Sidebar */}
        <aside className="space-y-10 lg:col-span-4 lg:pl-8">
          <div>
            <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
              {t.contact.contactDetailsHeading}
            </p>
            <div className="mt-4 space-y-2 text-base">
              <a
                href={`mailto:${PORTFOLIO_PROFILE.email}`}
                className="block text-[#1C1D20] hover:text-[#455CE9] transition-colors dark:text-[#F4F5F6]"
              >
                {PORTFOLIO_PROFILE.email}
              </a>
              <a
                href={`tel:${PORTFOLIO_PROFILE.phone.replace(/\s+/g, '')}`}
                className="block text-[#1C1D20] tabular-nums hover:text-[#455CE9] transition-colors dark:text-[#F4F5F6]"
              >
                {PORTFOLIO_PROFILE.phone}
              </a>
            </div>
          </div>

          <div>
            <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
              {t.contact.businessDetailsHeading}
            </p>
            <div className="mt-4 space-y-1.5 text-sm text-neutral-600 dark:text-neutral-300">
              <p>{PORTFOLIO_PROFILE.fullName}</p>
              <p>
                {PORTFOLIO_PROFILE.locationCity}, {PORTFOLIO_PROFILE.locationCountry[locale]}
              </p>
              <p className="font-mono text-xs text-neutral-500 dark:text-neutral-400">
                {PORTFOLIO_PROFILE.timezone} ({PORTFOLIO_PROFILE.timezoneLabel})
              </p>
            </div>
          </div>

          <div>
            <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
              {t.contact.socialsHeading}
            </p>
            <ul className="mt-4 space-y-2.5 text-base">
              {PORTFOLIO_PROFILE.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#1C1D20] hover:text-[#455CE9] transition-colors dark:text-[#F4F5F6]"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </section>
  );
}
