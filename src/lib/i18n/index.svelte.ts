// EN/DE localisation for the app's own chrome.
//
// This is about the *interface* language, not the course content: the lessons
// are German by definition and stay as they are. What switches here is the
// scaffolding around them — navigation, buttons, settings, feedback.
//
// The locale contract is shared across all six shashwat.de surfaces (apex,
// blogs, tmux-game, vim-game, german-app, todo-tracker) so the visitor's choice
// follows them between sites. Keep the cookie name, domain logic and value set
// identical everywhere — only DEFAULT_LOCALE differs per surface.
//
// Persistence is a cookie rather than the app's own settings store because the
// choice has to be readable by the other five surfaces, which are separate
// origins and cannot see this app's IndexedDB or localStorage.

import { de } from './de';

export type Locale = 'en' | 'de';

/** Every surface except the apex opens in English. */
export const DEFAULT_LOCALE: Locale = 'en';

const COOKIE_NAME = 'lang';
const ONE_YEAR = 60 * 60 * 24 * 365;
const APEX = 'shashwat.de';

function readCookie(): Locale {
  if (typeof document === 'undefined') return DEFAULT_LOCALE;
  const match = document.cookie.match(/(?:^|;\s*)lang=(en|de)(?:;|$)/);
  return match?.[1] === 'de' ? 'de' : DEFAULT_LOCALE;
}

function cookieDomain(hostname: string): string {
  return hostname === APEX || hostname.endsWith(`.${APEX}`) ? `; domain=.${APEX}` : '';
}

// Module-level rune: reading it inside t() is what makes every component using a
// translation re-render when the language changes.
let locale = $state<Locale>(readCookie());

export function getLocale(): Locale {
  return locale;
}

export function setLocale(next: Locale): void {
  locale = next;
  const domain = cookieDomain(window.location.hostname);
  document.cookie = `${COOKIE_NAME}=${next}; path=/; max-age=${ONE_YEAR}; SameSite=Lax${domain}`;
  applyLocaleToDocument();
}

/** Apply the active locale to <html>. Call once at boot, before first paint. */
export function applyLocaleToDocument(): void {
  document.documentElement.lang = locale === 'de' ? 'de-DE' : 'en';
  document.documentElement.dataset.lang = locale;
}

/**
 * Translate `key`, falling back to the English text supplied at the call site.
 * Placeholders written as {name} are replaced from `vars`, so translators can
 * move a value to wherever the German sentence needs it.
 *
 *   t('nav.today', 'Today')
 *   t('lesson.progress', '{done} of {total}', { done, total })
 */
export function t(
  key: string,
  en: string,
  vars?: Record<string, string | number>,
): string {
  const value = locale === 'de' ? de[key] : undefined;
  const text = value === undefined || value === '' ? en : value;
  if (!vars) return text;
  return text.replace(/\{(\w+)\}/g, (match: string, name: string) =>
    name in vars ? String(vars[name]) : match,
  );
}
