import { useSignal } from '@preact/signals';
import { useEffect } from 'preact/hooks';
import { refreshMyTasks } from '../classes';
import { ContestBanner } from '../components/ContestBanner';
import { inClass } from '../contest';

/** Sinf a'zosi bosh sahifada bo'lsa — musobaqa boshlanganini tekshirish oralig'i. */
const CONTEST_POLL = 20_000;
import { HeroGate } from '../components/HeroGate';
import { JoinForm } from '../components/JoinForm';
import { HomeTaskCard } from '../components/TaskView';
import { canOfferInstall, dismissInstall, promptInstall } from '../install';
import { MiniBoard } from '../components/MiniBoard';
import { PlayerChip } from '../components/PlayerChip';
import { ShareButtons } from '../components/ShareButtons';
import { Icon, type IconName } from '../components/ui';
import { states } from '../achievements';
import { courseStepsDone, TOTAL_COURSE_STEPS } from '../courses/state';
import { dailyHistory, refreshDailyStatus, streak, todaySig } from '../daily';
import { t } from '../i18n';
import { switchLang } from '../lang-switch';
import { campaignRankIndex } from '../levelmap';
import { chapterLevels, chapters, levelNumber, levels, MAX_STARS } from '../levels';
import { go, openSettings } from '../router';
import { chapterStars, continueLevel, getDraft, profile, progress, settings, solvedCount, starsShortfall, totalStars } from '../state';
import { hasProgress, moveUrl, onOldHost, siteHost } from '../migrate';
import { TG_APP_URL } from '../share';
import { inTelegram } from '../telegram';
import type { Release } from '../changelog';
import { lang } from '../i18n';
import { APP_VERSION, markNewsSeen, newsFor, seenVersion } from '../version';

export function Home() {
  const started = solvedCount.value > 0;
  const hasActivity = started || streak.value > 0 || !!dailyHistory.value[todaySig.value];
  useEffect(() => {
    refreshMyTasks();
    refreshDailyStatus();
  }, [profile.value?.id]);
  // Sinf a'zosi bo'lsa — o'qituvchi musobaqa boshlaganini tezroq ko'rsin (dars paytida bosh sahifa ochiq turadi).
  useEffect(() => {
    if (!inClass.value) return;
    const id = setInterval(() => document.visibilityState === 'visible' && void refreshMyTasks(true), CONTEST_POLL);
    return () => clearInterval(id);
  }, [inClass.value]);
  return (
    <div class="screen home">
      <div class="home-scroll">
        <div class="home-inner">
          <header class="home-top">
            <h1 class="brand">{t.appName}</h1>
            {/* Kim o'ynayapti — doim ko'rinib turadi (bir xil ismli profillar ID bilan farqlanadi). */}
            <div class="home-top-end">
              <PlayerChip />
              <LangToggle />
            </div>
          </header>
          {/* O'yin: sxema, navbatdagi daraja va bitta asosiy tugma. */}
          <div class="home-lead">
            <HeroGate />
            {!profile.value && <p class="home-hello">{t.tagline}</p>}
            {onOldHost() && hasProgress() && <MoveBanner />}
            <ContestBanner />
            <HomeTaskCard />
            <ContinueCard />
          </div>
          {/* Qolgan hammasi: bitta ro'yxat va vaqtinchalik xabarlar. */}
          <div class="home-more">
            {hasActivity && <HomeMomentum />}
            <CoursesHomeCard />
            {newsFor(started || !!profile.value) && <NewsBanner />}
            {canOfferInstall.value && !inTelegram && solvedCount.value >= 2 && <InstallBanner />}
            <div class="home-list">
              <DailyRow />
              <button class="home-row" onClick={() => go('archive')}>
                <Icon name="archive" />
                <span class="home-row-text">{t.daily.archiveLink}</span>
                <span class="home-row-end">
                  <Icon name="chevron" />
                </span>
              </button>
              <ShareButtons text={t.share.inviteText} label={t.share.invite} row />
              {TG_APP_URL && !inTelegram && (
                <a class="home-row tg" href={TG_APP_URL} target="_blank" rel="noopener noreferrer">
                  <Icon name="telegram" />
                  <span class="home-row-text">{t.telegram.play}</span>
                  <span class="home-row-end">
                    <Icon name="chevron" />
                  </span>
                </a>
              )}
            </div>
            {!profile.value && started && (
              <div class="card">
                <JoinForm />
              </div>
            )}
          </div>
        </div>
      </div>
      <HomeNav />
    </div>
  );
}

/** Navbatdagi daraja: nomi (katta sarlavha), bo'limi, kichik sxemasi, yulduzlar chizig'i va bitta katta tugma. */
function ContinueCard() {
  const allDone = solvedCount.value === levels.length;
  const level = continueLevel();
  const index = chapters.findIndex((c) => c.id === level.chapter);
  const ch = chapters[index];
  const list = chapterLevels(ch.id);
  const solved = list.filter((l) => progress.value[l.id]).length;
  const draft = getDraft(level.id);
  // Ochiq darajalar tugadi, keyingi bo'limga yulduz yetmaydi: yechilgan darajani yaxshilashga yo'llaymiz
  // (avval bu holatda karta yechilgan 1-darajani "Davom etish" deb ko'rsatardi).
  const short = allDone ? null : starsShortfall();
  const head = allDone
    ? t.home.allDoneSub
    : short
      ? t.home.needStars(short.need, chapters.indexOf(short.chapter) + 1)
      : t.home.chapter(index + 1, ch.title);
  return (
    <section class="continue-card">
      <span class="continue-kicker">{head}</span>
      <h2 class="continue-title">{allDone ? t.home.allDone : `${levelNumber(level)}. ${level.title}`}</h2>
      {short && <p class="muted continue-hint">{t.home.improveHint}</p>}
      {!allDone && (
        <button class="continue-board" onClick={() => go(`level/${level.id}`)} aria-label={t.home.continue} tabIndex={-1}>
          <MiniBoard level={level} circuit={draft} />
        </button>
      )}
      <div class="continue-meter">
        <div class="continue-meter-row">
          <span>
            {allDone
              ? t.home.solved(solvedCount.value, levels.length)
              : t.home.chapterProgress(solved, list.length, chapterStars(ch), list.length * 3)}
          </span>
          <span class="continue-stars">{t.home.stars(totalStars.value, MAX_STARS)}</span>
        </div>
        <div class="meter" aria-hidden="true">
          <i style={{ '--fill': totalStars.value / MAX_STARS }} />
        </div>
      </div>
      {/* autoFocus yo'q: har ochilishda tugma atrofida fokus halqasi chiqardi. */}
      <button class="btn primary big" onClick={() => go(allDone ? 'levels' : `level/${level.id}`)}>
        <Icon name="play" />{' '}
        {allDone ? t.home.levels : short ? t.home.improve : solvedCount.value > 0 || draft ? t.home.continue : t.home.play}
      </button>
    </section>
  );
}

const NAV: { route: string; icon: IconName; label: () => string }[] = [
  { route: 'levels', icon: 'levels', label: () => t.home.levels },
  { route: 'sandbox', icon: 'chip', label: () => t.home.sandbox },
  { route: 'leaderboard', icon: 'trophy', label: () => t.home.leaderboard },
  { route: 'achievements', icon: 'medal', label: () => t.achievements.title },
  { route: 'settings', icon: 'settings', label: () => t.home.settings },
];

/** Pastki panel: bo'limlar bosh barmoq yetadigan joyda (bir xil og'irlikdagi tugmalar devori o'rniga). */
function HomeNav() {
  const done = states.value.filter((s) => s.done).length;
  return (
    <nav class="home-nav">
      <div class="home-nav-inner">
        {NAV.map((n) => (
          <button key={n.route} onClick={() => (n.route === 'settings' ? openSettings() : go(n.route))}>
            <Icon name={n.icon} />
            <span>{n.label()}</span>
            {n.route === 'achievements' && done > 0 && <b class="nav-badge">{done}</b>}
          </button>
        ))}
      </div>
    </nav>
  );
}

/** Telefonga o'rnatish taklifi: brauzer tayyor bo'lsa; yopilsa — 30 kun ko'rsatilmaydi. */
function InstallBanner() {
  return (
    <div class="install-banner">
      <Icon name="download" />
      <span>{t.install.banner}</span>
      <button class="btn small primary" onClick={() => void promptInstall()}>
        {t.install.button}
      </button>
      <button class="news-close" onClick={() => dismissInstall()} aria-label={t.close} title={t.close}>
        ×
      </button>
    </div>
  );
}

/**
 * Yangi versiyadan keyin bir marta: nima o'zgarganining birinchi qatori va "Nimalar yangi". Yangiliklar
 * ro'yxati alohida bo'lakda (har relizda bir marta kerak) — birinchi qator u yuklangach chiqadi.
 */
function NewsBanner() {
  const latest = useSignal<Release | null>(null);
  useEffect(() => {
    // Ko'rilmagan relizlar orasidagi eng muhimi (yangi bo'lim kabi) — faqat oxirgi tuzatish emas.
    import('../changelog').then((m) => (latest.value = m.headline(seenVersion.peek()))).catch(() => {});
  }, []);
  const first = latest.value && (lang.value === 'ru' ? latest.value.ru : latest.value.uz)[0];
  return (
    <div class="news-banner">
      <button class="news-banner-main" onClick={() => go('news')}>
        <strong>{t.news.banner(APP_VERSION)}</strong>
        {first && <span>{first}</span>}
        <span class="news-more">{t.news.more} →</span>
      </button>
      <button class="news-close" onClick={markNewsSeen} aria-label={t.news.close} title={t.news.close}>
        ×
      </button>
    </div>
  );
}

/** Tilni tez almashtirish (to'liq tanlov — sozlamalarda). */
function LangToggle() {
  const next = (settings.value.lang ?? 'uz') === 'uz' ? 'ru' : 'uz';
  return (
    <button
      class="lang-toggle"
      lang={next}
      onClick={() => void switchLang(next)}
      aria-label={next === 'ru' ? 'Русский' : "O'zbekcha"}
    >
      {next.toUpperCase()}
    </button>
  );
}

/** Eski manzilda: natijalar bilan yangi manzilga o'tish. */
function MoveBanner() {
  return (
    <div class="card move-banner">
      <strong>{t.migrate.title(siteHost() ?? '')}</strong>
      <p class="muted">{t.migrate.text}</p>
      <a class="btn primary" href={moveUrl()}>
        {t.migrate.button}
      </a>
    </div>
  );
}

/** Bosh sahifadagi 0-dan kurslar (Akademiya) kartochkasi. */
function CoursesHomeCard() {
  const done = courseStepsDone.value;
  const pct = TOTAL_COURSE_STEPS ? Math.round((done / TOTAL_COURSE_STEPS) * 100) : 0;
  return (
    <button type="button" class="courses-home-card" onClick={() => go('courses')}>
      <span class="courses-home-icon" aria-hidden="true">
        <Icon name="book" />
      </span>
      <span class="courses-home-body">
        <span class="courses-home-head">
          <strong>{t.home.coursesTitle}</strong>
          <span class={`courses-home-pill${done > 0 ? ' active' : ''}`}>
            {done > 0 ? t.home.coursesProgress(done, TOTAL_COURSE_STEPS) : t.home.coursesBadge}
          </span>
        </span>
        <span class="courses-home-sub">{t.home.coursesSub}</span>
        {done > 0 && (
          <span class="courses-home-meter" aria-hidden="true">
            <i style={{ width: `${pct}%` }} />
          </span>
        )}
      </span>
      <span class="courses-home-end" aria-hidden="true">
        <Icon name="chevron" />
      </span>
    </button>
  );
}

/** O'yinchi faolligi: yulduzlar va unvon, yechilgan darajalar hamda kunlik masala holati. */
function HomeMomentum() {
  const stars = totalStars.value;
  const solved = solvedCount.value;
  const rankIdx = campaignRankIndex(stars, MAX_STARS);
  const rankTitle = t.chapters.ranks[rankIdx] ?? t.chapters.ranks[0];
  const done = !!dailyHistory.value[todaySig.value];
  const days = streak.value;
  return (
    <div class="home-momentum">
      <button type="button" class="mstat" onClick={() => go('levels')}>
        <span class="mstat-top">
          <Icon name={rankIdx >= 4 ? 'crown' : rankIdx >= 2 ? 'medal' : 'star'} />
          <strong class="gold">{stars} ★</strong>
        </span>
        <span class="mstat-sub">{rankTitle}</span>
      </button>
      <button type="button" class="mstat" onClick={() => go('levels')}>
        <span class="mstat-top">
          <Icon name="levels" />
          <strong>
            {solved}/{levels.length}
          </strong>
        </span>
        <span class="mstat-sub">{t.chapters.solvedLabel}</span>
      </button>
      <button type="button" class={`mstat${done ? ' done' : ' ready'}`} onClick={() => go('daily')}>
        <span class="mstat-top">
          <Icon name={days > 0 ? 'flame' : 'calendar'} />
          <strong>{days > 0 ? t.home.streakShort(days) : done ? t.home.dailyDoneShort : t.home.dailyReady}</strong>
        </span>
        <span class="mstat-sub">{t.daily.home}</span>
      </button>
    </div>
  );
}

/** Kunlik boshqotirma — ro'yxatning birinchi qatori: holati, seriya; yechilmagan bo'lsa — miltillovchi nuqta. */
function DailyRow() {
  const done = dailyHistory.value[todaySig.value];
  const days = streak.value;
  return (
    <button class="home-row" onClick={() => go('daily')}>
      <Icon name="calendar" />
      <span class="home-row-text">
        <strong>{t.daily.home}</strong>
        <span class="muted">{done ? t.daily.homeDone('★'.repeat(done.stars) + '☆'.repeat(3 - done.stars), done.gates) : t.daily.homeNew}</span>
        {days > 0 && (
          <span class="streak">
            <Icon name="flame" /> {t.daily.streak(days)}
          </span>
        )}
      </span>
      <span class="home-row-end">{done ? <Icon name="chevron" /> : <span class="dot" aria-hidden="true" />}</span>
    </button>
  );
}
