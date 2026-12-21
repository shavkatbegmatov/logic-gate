import { beforeAll, describe, expect, it, vi } from 'vitest';

// Router brauzer manzilini o'qiydi — Node'da kichik o'rinbosar.
const loc = { hash: '#tgWebAppData=x&tgWebAppPlatform=ios', pathname: '/', search: '' };
const replaced: string[] = [];
let router: typeof import('./router');

beforeAll(async () => {
  vi.stubGlobal('location', loc);
  vi.stubGlobal('history', {
    replaceState: (_s: unknown, _t: string, url: string) => {
      replaced.push(url);
      loc.hash = url.slice(url.indexOf('#'));
    },
  });
  vi.stubGlobal('addEventListener', () => {});
  router = await import('./router');
});

describe('Telegram SDK yuklanguncha hash', () => {
  it("o'zgarmaydi; o'yinchi tanlagan ekran keyin yoziladi", () => {
    const { go, holdHash, releaseHash, route } = router;
    holdHash();
    go('levels');
    expect(route.value).toEqual({ name: 'levels' });
    // SDK hali parametrlarni hashdan o'qimagan — ular joyida.
    expect(loc.hash).toBe('#tgWebAppData=x&tgWebAppPlatform=ios');
    // Deep link (sinf havolasi) o'yinchi tanlagan ekranni bosib ketmaydi.
    releaseHash('class/ABCDEF');
    expect(loc.hash).toBe('#/levels');
    expect(route.value).toEqual({ name: 'levels' });
  });

  it("o'yinchi hech qayerga o'tmagan bo'lsa — deep link", () => {
    const { holdHash, releaseHash, route } = router;
    holdHash();
    releaseHash('class/ABCDEF');
    expect(route.value).toEqual({ name: 'class', code: 'ABCDEF' });
    // Ikkinchi marta qo'yib yuborish hech narsa qilmaydi.
    const n = replaced.length;
    releaseHash('daily');
    expect(replaced.length).toBe(n);
  });

  it("bosh sahifaga qaytish ham tanlov hisoblanadi", () => {
    const { go, holdHash, releaseHash, route } = router;
    holdHash();
    go('levels');
    go('');
    releaseHash('daily');
    expect(route.value).toEqual({ name: 'home' });
  });
});

describe('marshrutlar', () => {
  it("o'qituvchi tarqatmasi — sinf hisobotidan alohida ekran", () => {
    const { go, holdHash, releaseHash, route } = router;
    holdHash();
    go('teacher/C7FD68/handout');
    expect(route.value).toEqual({ name: 'handout', code: 'C7FD68' });
    go('teacher/C7FD68');
    expect(route.value).toEqual({ name: 'teacher', code: 'C7FD68' });
    go('teacher');
    expect(route.value).toEqual({ name: 'teacher' });
    go('courses');
    expect(route.value).toEqual({ name: 'courses' });
    go('course/c1l1');
    expect(route.value).toEqual({ name: 'course', id: 'c1l1' });
    go('course');
    expect(route.value).toEqual({ name: 'courses' });
    releaseHash('');
  });
});

describe("sozlamalarga o'tish va qaytish", () => {
  it("istalgan sahifadan o'tganda Orqaga o'sha sahifaga qaytaradi, qaytish manzili buzilmaydi", () => {
    const { go, holdHash, leaveSettings, openSettings, releaseHash, route } = router;
    holdHash();
    go('level/c1');
    openSettings();
    expect(route.value).toEqual({ name: 'settings' });
    // Sozlamalarning o'zida qayta chaqirilsa ham avvalgi daraja yo'qolmaydi.
    openSettings();
    // Sozlamalardan ichki ekranga (masalan, O'qituvchi) o'tib qaytsa ham avvalgi sahifa saqlanadi.
    go('teacher');
    go('settings');
    leaveSettings();
    expect(route.value).toEqual({ name: 'level', id: 'c1' });
    // Bosh sahifadan o'tganda bosh sahifaga qaytadi.
    go('');
    openSettings();
    expect(route.value).toEqual({ name: 'settings' });
    leaveSettings();
    expect(route.value).toEqual({ name: 'home' });
    releaseHash('');
  });

  it("oddiy hash rejimida va qaytish manzilisiz to'g'ri ishlaydi", () => {
    const { leaveSettings, openSettings, replaceRoute } = router;
    leaveSettings();
    expect(loc.hash).toBe('#/');
    replaceRoute('sandbox');
    openSettings();
    expect(loc.hash).toBe('#/settings');
    leaveSettings();
    expect(loc.hash).toBe('#/sandbox');
  });
});
