import { signal } from '@preact/signals';
import { flushSaves } from './storage';

// Hash asosidagi marshrutlash: server sozlamasiz ishlaydi.
export type Route =
  | { name: 'home' }
  | { name: 'levels' }
  | { name: 'level'; id: string }
  | { name: 'courses' }
  | { name: 'course'; id: string }
  | { name: 'sandbox'; formula?: string }
  | { name: 'leaderboard'; tab: 'overall' | 'daily' }
  | { name: 'daily'; day?: number }
  | { name: 'archive' }
  | { name: 'lesson'; id: string }
  | { name: 'class'; code: string }
  | { name: 'teacher'; code?: string }
  | { name: 'handout'; code: string }
  | { name: 'contest'; code: string; level?: string }
  | { name: 'news' }
  | { name: 'certificate' }
  | { name: 'achievements' }
  | { name: 'custom'; code: string }
  | { name: 'settings' };

/** Buzilgan %-kodlashda ham yiqilmasin (qo'lda yozilgan havola). */
function safeDecode(s: string): string {
  try {
    return decodeURIComponent(s);
  } catch {
    return s;
  }
}

function parse(hash: string): Route {
  const [name, arg, arg2] = hash.replace(/^#\/?/, '').split('/');
  switch (name) {
    case 'contest':
      // #/contest/<sinf kodi> — musobaqa (o'quvchi yoki o'qituvchi proyektori), …/<daraja> — yechish.
      return arg ? { name, code: safeDecode(arg), level: arg2 ? safeDecode(arg2) : undefined } : { name: 'home' };
    case 'daily':
      return arg && /^\d+$/.test(arg) ? { name, day: Number(arg) } : { name };
    case 'sandbox':
      return arg ? { name, formula: safeDecode(arg) } : { name };
    case 'levels':
    case 'courses':
    case 'archive':
    case 'achievements':
    case 'settings':
    case 'news':
    case 'certificate':
      return { name };
    case 'course':
      return arg ? { name: 'course', id: safeDecode(arg) } : { name: 'courses' };
    case 'leaderboard':
      return { name, tab: arg === 'daily' ? 'daily' : 'overall' };
    case 'level':
      return arg ? { name: 'level', id: safeDecode(arg) } : { name: 'levels' };
    case 'lesson':
      return arg ? { name: 'lesson', id: safeDecode(arg) } : { name: 'levels' };
    case 'class':
      return arg ? { name: 'class', code: safeDecode(arg) } : { name: 'settings' };
    case 'teacher':
      // #/teacher/<kod>/handout — sinf havolasining QR-kodli plakati va kartochkalari.
      if (arg && arg2 === 'handout') return { name: 'handout', code: safeDecode(arg) };
      return arg ? { name: 'teacher', code: safeDecode(arg) } : { name: 'teacher' };
    case 'p':
      return arg ? { name: 'custom', code: arg } : { name: 'home' };
    default:
      return { name: 'home' };
  }
}

export const route = signal<Route>(parse(typeof location === 'undefined' ? '' : location.hash));

if (typeof addEventListener === 'function') {
  addEventListener('hashchange', () => {
    route.value = parse(location.hash);
  });
}

// Telegram'da birinchi ochilishda hashda ishga tushirish parametrlari turadi va Telegram SDK ularni
// yuklanayotganda o'qiydi. SDK yuklanguncha (sekin internet) o'yinchi boshqa ekranga o'tsa, hash
// o'zgarmaydi — ekran faqat ilovada almashadi; SDK yuklangach o'sha ekran hashga yoziladi.
let holding = false;
let heldPath: string | undefined;

export function holdHash() {
  holding = true;
  heldPath = undefined;
}

/** Hashni qo'yib yuboradi: o'yinchi kutish paytida tanlagan ekran, tanlamagan bo'lsa — fallback. */
export function releaseHash(fallback: string) {
  if (!holding) return;
  holding = false;
  const path = heldPath ?? fallback;
  heldPath = undefined;
  replaceRoute(path);
}

let settingsReturn: string | null = null;

function currentPath(): string {
  if (holding) return heldPath ?? '';
  return location.hash.replace(/^#\/?/, '');
}

export function go(path: string) {
  if (holding) {
    heldPath = path;
    route.value = parse(`#/${path}`);
    return;
  }
  location.hash = path ? `#/${path}` : '#/';
}

/** Istalgan ekrandan Sozlamalarga o'tish: joriy sahifa eslab qolinadi va saqlanmagan sxemalar yoziladi. */
export function openSettings() {
  flushSaves();
  if (route.peek().name !== 'settings') {
    settingsReturn = currentPath();
  }
  go('settings');
}

/** Sozlamalardan avvalgi ekranga qaytish (saqlanmagan manzil bo'lmasa — bosh sahifa). */
export function leaveSettings() {
  const back = settingsReturn && settingsReturn !== 'settings' ? settingsReturn : '';
  settingsReturn = null;
  go(back);
}

/** Joriy hashni tarixga yangi yozuv qo'shmasdan almashtiradi. */
export function replaceRoute(path: string) {
  history.replaceState(null, '', `${location.pathname}${location.search}#/${path}`);
  route.value = parse(location.hash);
}
