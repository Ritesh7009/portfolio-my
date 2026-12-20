import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  AWARDS_LIST,
  CAPABILITIES,
  EDUCATION_LIST,
  EXPERIENCE_TIMELINE,
  GALLERY_ROW_ONE,
  GALLERY_ROW_TWO,
  PORTFOLIO_PROFILE,
  PORTFOLIO_PROJECTS,
  SKILL_GROUPS,
  type LocaleCode,
} from '../src/data/portfolioContent';
import { SUPPORTED_LOCALES, TRANSLATIONS } from '../src/i18n/translations';

const ROOT = process.cwd();

function collectKeys(obj: Record<string, unknown>, prefix = ''): string[] {
  const keys: string[] = [];
  for (const [k, v] of Object.entries(obj)) {
    const full = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      keys.push(...collectKeys(v as Record<string, unknown>, full));
    } else {
      keys.push(full);
    }
  }
  return keys.sort();
}

test('Localization: all supported locales have complete key parity and non-empty strings', () => {
  const baseKeys = collectKeys(TRANSLATIONS.en as unknown as Record<string, unknown>);
  assert.ok(baseKeys.length > 40, 'Expected substantial translation coverage');

  for (const { code } of SUPPORTED_LOCALES) {
    const localeObj = TRANSLATIONS[code];
    assert.ok(localeObj, `Missing translation bundle for locale ${code}`);
    const localeKeys = collectKeys(localeObj as unknown as Record<string, unknown>);
    assert.deepEqual(localeKeys, baseKeys, `Translation key mismatch for locale ${code}`);

    const checkNonEmpty = (val: unknown, keyPath: string) => {
      if (typeof val === 'string') {
        assert.ok(val.trim().length > 0, `Empty translation string at ${code}.${keyPath}`);
      } else if (val && typeof val === 'object') {
        for (const [k, child] of Object.entries(val as Record<string, unknown>)) {
          checkNonEmpty(child, keyPath ? `${keyPath}.${k}` : k);
        }
      }
    };
    checkNonEmpty(localeObj, '');
  }
});

test('Portfolio projects: unique slugs, complete localized copy, and valid local image assets', () => {
  assert.equal(PORTFOLIO_PROJECTS.length, 6, 'Expected all 6 portfolio projects from Ritesh resume');
  const slugs = new Set<string>();
  const locales: LocaleCode[] = ['en', 'nl', 'de', 'es'];

  for (const project of PORTFOLIO_PROJECTS) {
    assert.match(project.slug, /^[a-z0-9-]+$/, `Invalid slug format: ${project.slug}`);
    assert.ok(!slugs.has(project.slug), `Duplicate project slug: ${project.slug}`);
    slugs.add(project.slug);

    const diskPath = path.join(ROOT, project.image.replace(/^\//, ''));
    assert.ok(fs.existsSync(diskPath), `Project image missing on disk: ${project.image}`);

    for (const loc of locales) {
      assert.ok(project.statusLabel[loc].trim().length > 0);
      assert.ok(project.roleLabel[loc].trim().length > 0);
      assert.ok(project.summary[loc].trim().length > 0);
      assert.ok(project.challenge[loc].trim().length > 0);
      assert.ok(project.approach[loc].trim().length > 0);
    }

    assert.ok(project.metrics.length >= 3, `Expected metrics for ${project.slug}`);
  }
});

test('Gallery parallax frames reference valid projects and existing images', () => {
  const validSlugs = new Set(PORTFOLIO_PROJECTS.map((p) => p.slug));
  for (const frame of [...GALLERY_ROW_ONE, ...GALLERY_ROW_TWO]) {
    assert.ok(
      validSlugs.has(frame.projectSlug),
      `Unknown project slug in gallery: ${frame.projectSlug}`
    );
    const diskPath = path.join(ROOT, frame.image.replace(/^\//, ''));
    assert.ok(fs.existsSync(diskPath), `Gallery image missing on disk: ${frame.image}`);
  }
});

test('Profile & Resume data integrity for Ritesh', () => {
  assert.equal(PORTFOLIO_PROFILE.email, '7009allthings@gmail.com');
  assert.equal(PORTFOLIO_PROFILE.phone, '+91 9464835265');
  const portraitDiskPath = path.join(ROOT, PORTFOLIO_PROFILE.portraitImage.replace(/^\//, ''));
  assert.ok(fs.existsSync(portraitDiskPath), 'Hero portrait image must exist on disk');
  assert.ok(EXPERIENCE_TIMELINE.length >= 1);
  assert.ok(EDUCATION_LIST.length >= 1);
  assert.ok(EDUCATION_LIST[0].coursework.length >= 5);
  assert.equal(CAPABILITIES.length, 3);
  assert.ok(SKILL_GROUPS.length >= 3);
  assert.ok(AWARDS_LIST.length >= 3);
});

test('Styling, Dark Mode, Accessibility & Metadata configuration contracts', () => {
  const css = fs.readFileSync(path.join(ROOT, 'src/index.css'), 'utf8');
  assert.ok(
    css.includes('@custom-variant dark (&:where(.dark, .dark *));'),
    'Tailwind v4 @custom-variant dark must be declared in src/index.css'
  );
  assert.ok(
    css.includes('prefers-reduced-motion: reduce'),
    'Reduced motion accessibility rule must exist in src/index.css'
  );

  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  assert.ok(html.includes('Ritesh Choubey'), 'index.html title should include Ritesh Choubey');
  assert.match(html, /<meta[\s\S]*?name="description"/, 'SEO description meta tag must exist');
  assert.ok(html.includes('og:title'), 'OpenGraph title must exist');

  const metadata = JSON.parse(fs.readFileSync(path.join(ROOT, 'metadata.json'), 'utf8'));
  assert.ok(metadata.name.trim().length > 0, 'metadata.json name must be populated');
  assert.ok(metadata.description.trim().length > 0, 'metadata.json description must be populated');
});
