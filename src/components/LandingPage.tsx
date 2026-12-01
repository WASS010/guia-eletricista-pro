import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Cpu,
  Eye,
  FileSearch,
  Layers,
  LockKeyhole,
  MoveHorizontal,
  Plus,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  TrendingUp,
  Video,
  Zap,
} from 'lucide-react';
import {
  BONUSES,
  CLOSING_DATA,
  COMPARISON_DATA,
  FAQ_DATA,
  FOOTER_DATA,
  FOR_WHOM_DATA,
  GUARANTEE_DATA,
  HERO_DATA,
  IMAGES,
  LESSON_PREVIEWS,
  LessonPreview,
  MECHANISM_DATA,
  OFFER_DATA,
  PAIN_DATA,
  RECEIVE_DATA,
  STEPS_DATA,
  URGENCY_SECTION,
  USAGE_PHOTOS,
  USAGE_SECTION,
} from '../data/lessonsData';
import { BlackFridayRibbons } from './BlackFridayRibbons';
import { redirectToCheckout } from '../utils/tracking';

const LessonPreviewModal = lazy(() =>
  import('./Modals').then((m) => ({ default: m.LessonPreviewModal }))
);
const UpgradeModal = lazy(() =>
  import('./Modals').then((m) => ({ default: m.UpgradeModal }))
);
const LegalModal = lazy(() =>
  import('./Modals').then((m) => ({ default: m.LegalModal }))
);
const PurchaseNotificationPopup = lazy(() =>
  import('./PurchaseNotificationPopup').then((m) => ({
    default: m.PurchaseNotificationPopup,
  }))
);
import {
  BonusBookCover,
  BonusGiftIcon,
  CheckCircleBadge,
  GuaranteeSealEmblem,
  SafeImage,
} from './VisualAssets';

interface LandingPageProps {
  onOpenCheckout: (coupon?: string | null) => void;
}

const EXTERNAL_CHECKOUT_URL =
  'https://pay.lowify.com.br/checkout?product_id=Rv5dB6';
const EXTERNAL_CHECKOUT_VALUE = 27.0;
const UPGRADE_CHECKOUT_URL =
  'https://pay.lowify.com.br/checkout?product_id=bGdkBe';
const UPGRADE_CHECKOUT_VALUE = 19.9;

function getTodayFormatted(): string {
  const now = new Date();
  const dd = String(now.getDate()).padStart(2, '0');
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  return `${dd}/${mm}/${now.getFullYear()}`;
}

function formatMinutesCountdown(totalSeconds: number): string {
  const safe = Math.max(0, totalSeconds);
  const m = String(Math.floor(safe / 60)).padStart(2, '0');
  const s = String(safe % 60).padStart(2, '0');
  return `${m}:${s}`;
}

const PAIN_ICONS: Record<string, React.ReactNode> = {
  esquema: <FileSearch className="w-5 h-5 text-[#1E40AF] shrink-0" />,
  videos: <Video className="w-5 h-5 text-[#1E40AF] shrink-0" />,
  revisao: <BookOpen className="w-5 h-5 text-[#1E40AF] shrink-0" />,
  diagramas: <Layers className="w-5 h-5 text-[#1E40AF] shrink-0" />,
  complexas: <ShieldAlert className="w-5 h-5 text-[#1E40AF] shrink-0" />,
  evolucao: <TrendingUp className="w-5 h-5 text-[#1E40AF] shrink-0" />,
};

const MECHANISM_ICONS: Record<string, React.ReactNode> = {
  conceito: <Zap className="w-7 h-7 text-[#1E40AF]" />,
  visual: <Eye className="w-7 h-7 text-[#1E40AF]" />,
  funcionamento: <Cpu className="w-7 h-7 text-[#1E40AF]" />,
  revisao: <RefreshCw className="w-7 h-7 text-[#1E40AF]" />,
};

interface WaveSegment {
  text: string;
  className?: string;
}

function WaveText({
  text,
  segments,
}: {
  text?: string;
  segments?: WaveSegment[];
}) {
  const segList: WaveSegment[] = segments ?? (text ? [{ text }] : []);
  const allChars = segList.reduce(
    (sum, seg) => sum + seg.text.replace(/\s+/g, '').length,
    0
  );
  let charCounter = 0;

  return (
    <>
      {segList.map((seg, sIdx) => {
        const tokens = seg.text.split(/(\s+)/);
        const content = tokens.map((token, tIdx) => {
          if (!token) return null;
          if (/^\s+$/.test(token)) {
            return <React.Fragment key={`sp-${sIdx}-${tIdx}`}> </React.Fragment>;
          }
          return (
            <span
              key={`w-${sIdx}-${tIdx}`}
              className="inline-block whitespace-nowrap"
            >
              {Array.from(token).map((ch, cIdx) => {
                const delayMs =
                  allChars > 1
                    ? Math.round((charCounter / (allChars - 1)) * 520)
                    : 0;
                charCounter += 1;
                return (
                  <span
                    key={`c-${sIdx}-${tIdx}-${cIdx}`}
                    className="wave-char"
                    style={{ '--char-delay': `${delayMs}ms` } as React.CSSProperties}
                  >
                    {ch}
                  </span>
                );
              })}
            </span>
          );
        });

        return seg.className ? (
          <em key={`seg-${sIdx}`} className={`not-italic ${seg.className}`}>
            {content}
          </em>
        ) : (
          <React.Fragment key={`seg-${sIdx}`}>{content}</React.Fragment>
        );
      })}
    </>
  );
}

export function LandingPage({ onOpenCheckout }: LandingPageProps) {
  const [todayDate, setTodayDate] = useState(getTodayFormatted);
  const [countdownSeconds, setCountdownSeconds] = useState(19 * 60);
  const [comparePercent, setComparePercent] = useState(42);
  const [openFaqIndex, setOpenFaqIndex] = useState<number>(-1);

  const [selectedLesson, setSelectedLesson] = useState<LessonPreview | null>(null);
  const [upgradeModalOpen, setUpgradeModalOpen] = useState(false);
  const [legalModal, setLegalModal] = useState<'terms' | 'privacy' | null>(null);
  const hasShownExitUpgrade = useRef(false);

  const previewTrackRef = useRef<HTMLDivElement>(null);
  const previewTimerRef = useRef<number | null>(null);
  const photoTrackRef = useRef<HTMLDivElement>(null);
  const photoTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const id = setInterval(() => setTodayDate(getTodayFormatted()), 60000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const id = setInterval(() => {
      setCountdownSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const els = Array.from(
      document.querySelectorAll<HTMLElement>('[data-reveal], [data-wave-text]')
    );
    if (!els.length) return;

    if (
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      els.forEach((el) => el.classList.add('in'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px -10px 0px' }
    );

    els.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95) {
        requestAnimationFrame(() => el.classList.add('in'));
      } else {
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (hasShownExitUpgrade.current) return;

    let idleTimerId: number | null = null;

    const triggerUpgradeModal = () => {
      if (hasShownExitUpgrade.current || selectedLesson || legalModal) return;
      hasShownExitUpgrade.current = true;
      if (idleTimerId !== null) {
        window.clearTimeout(idleTimerId);
        idleTimerId = null;
      }
      setUpgradeModalOpen(true);
    };

    const IDLE_MS = 25000;
    idleTimerId = window.setTimeout(triggerUpgradeModal, IDLE_MS);
    let lastResetAt = Date.now();

    const resetIdleTimer = () => {
      if (hasShownExitUpgrade.current) return;
      const now = Date.now();
      if (now - lastResetAt < 300) return;
      lastResetAt = now;
      if (idleTimerId !== null) window.clearTimeout(idleTimerId);
      idleTimerId = window.setTimeout(triggerUpgradeModal, IDLE_MS);
    };

    const onMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 10) {
        triggerUpgradeModal();
      }
    };

    const onVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        triggerUpgradeModal();
      }
    };

    const activityEvents: Array<keyof WindowEventMap> = [
      'scroll',
      'touchstart',
      'pointerdown',
      'mousemove',
      'keydown',
      'wheel',
    ];

    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('visibilitychange', onVisibilityChange);
    activityEvents.forEach((evt) =>
      window.addEventListener(evt, resetIdleTimer, { passive: true })
    );

    return () => {
      if (idleTimerId !== null) window.clearTimeout(idleTimerId);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      activityEvents.forEach((evt) =>
        window.removeEventListener(evt, resetIdleTimer)
      );
    };
  }, [selectedLesson, legalModal]);

  const nudgeMarquee = (
    trackRef: React.RefObject<HTMLDivElement | null>,
    timerRef: React.MutableRefObject<number | null>,
    reverse: boolean
  ) => {
    const el = trackRef.current;
    if (!el) return;
    el.classList.toggle('is-reverse', reverse);
    el.classList.add('is-fast');
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      el.classList.remove('is-fast');
    }, 1800);
  };

  const scrollToSection = (id: string) => {
    const target = document.getElementById(id);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0B0F14]">
      {/* Top Offer Bar */}
      <div className="bg-[#0B0F14] text-white border-b border-[#1E40AF]/60 text-center font-medium tracking-wider text-xs sm:text-[15px] py-2.5 px-4 relative z-40">
        <span className="inline-flex items-center gap-1.5 flex-wrap justify-center">
          <Zap className="w-3.5 h-3.5 text-[#FACC15] shrink-0" />
          <span>{HERO_DATA.offerBarText}</span>
          <strong className="text-[#FACC15] font-semibold tabular-nums">{todayDate}</strong>
        </span>
      </div>

      {/* BLOCO 01 — HEADLINE PRINCIPAL */}
      <header className="bg-gradient-to-b from-white via-[#F5F8FC] to-[#E6EEF9] pt-10 sm:pt-12 pb-14 sm:pb-16 overflow-hidden">
        <div className="max-w-[900px] mx-auto px-5 flex flex-col items-center text-center">
          <p
            data-reveal=""
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-[0.14em] text-[#1E40AF]"
          >
            <span
              className="w-2.5 h-2.5 rounded-full bg-[#00C875] inline-block shrink-0 online-dot-slow"
              aria-hidden="true"
            />
            <span>{HERO_DATA.kicker}</span>
          </p>

          <h1
            data-reveal=""
            style={{ '--reveal-delay': '60ms' } as React.CSSProperties}
            className="text-[32px] sm:text-[46px] lg:text-[54px] font-bold leading-[1.08] mt-3 mb-4 max-w-[20ch] text-balance text-[#0B0F14]"
          >
            {HERO_DATA.titleBrandStart}
            <span className="inline-block bg-[#FACC15] text-[#0B0F14] px-2.5 py-0.5 rounded-lg">
              {HERO_DATA.titleBrandHighlight}
            </span>
          </h1>

          <p
            data-reveal=""
            style={{ '--reveal-delay': '90ms' } as React.CSSProperties}
            className="text-[18px] sm:text-[23px] font-semibold text-[#0B0F14] max-w-[44ch] mx-auto mb-7 leading-snug text-balance"
          >
            {HERO_DATA.headline}
          </p>

          <div
            data-reveal=""
            style={{ '--reveal-delay': '120ms' } as React.CSSProperties}
            className="w-full max-w-[540px] mx-auto mb-8"
          >
            <div className="animate-floaty">
              <SafeImage
                src={IMAGES.heroMockup}
                alt="Guia Avançado do Eletricista PRO + 180 fichas visuais"
                width={763}
                height={775}
                fetchPriority="high"
                loading="eager"
                className="w-full h-auto mx-auto object-contain drop-shadow-[0_18px_26px_rgba(11,15,20,0.22)]"
              />
            </div>
          </div>

          <div
            data-reveal=""
            style={{ '--reveal-delay': '180ms' } as React.CSSProperties}
            className="w-full max-w-[740px] mx-auto"
          >
            <p className="text-base sm:text-[18px] text-[#475569] max-w-[54ch] mx-auto mb-6 leading-relaxed">
              {HERO_DATA.lead}
            </p>

            <ul className="space-y-3 w-fit max-w-full mx-auto text-left mb-7">
              {HERO_DATA.bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-3 font-semibold text-[#0B0F14] text-[15px] sm:text-[17px]"
                >
                  <CheckCircleBadge color="green" />
                  <span className="leading-snug">{bullet}</span>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => scrollToSection('oferta')}
              className="w-full sm:w-auto sm:min-w-[420px] inline-flex items-center justify-center gap-2 sm:gap-3 py-4 px-5 sm:py-5 sm:px-9 rounded-[14px] bg-[#F5B800] hover:bg-[#E5A800] text-[#0B0F14] font-bold text-[15px] sm:text-[20px] leading-snug text-center btn-cta-pulse transition-all cursor-pointer"
            >
              <span>{HERO_DATA.cta}</span>
              <ArrowRight className="w-5 h-5 shrink-0" />
            </button>

            <div className="flex items-center justify-center gap-3.5 mt-6 text-left">
              <div className="flex -space-x-3 shrink-0">
                {HERO_DATA.avatars.map((av) => (
                  <div
                    key={av.initials}
                    title={av.name}
                    className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border-2 border-white shadow-sm overflow-hidden bg-[#162D59]"
                  >
                    <SafeImage
                      src={av.image}
                      alt={av.name}
                      fallbackTitle={av.initials}
                      width={44}
                      height={44}
                      loading="eager"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                ))}
              </div>
              <p className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#0B0F14] leading-snug text-balance">
                <span
                  className="w-2.5 h-2.5 rounded-full bg-[#00C875] inline-block shrink-0 online-dot-slow"
                  aria-hidden="true"
                />
                <span>{HERO_DATA.socialProof}</span>
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* BLOCO 02 — IDENTIFICAÇÃO COM A DOR */}
      <section className="bg-white border-y border-[#1E40AF]/20 py-16 sm:py-24">
        <div className="max-w-[1160px] mx-auto px-5">
          <div data-reveal="" className="text-center max-w-[780px] mx-auto">
            <h2
              data-wave-text=""
              className="text-[26px] sm:text-[38px] font-semibold leading-[1.14] text-[#0B0F14] text-balance"
            >
              <WaveText text={PAIN_DATA.title} />
            </h2>
            <p className="mt-4 text-base sm:text-lg font-medium text-[#1E40AF]">
              {PAIN_DATA.subtitle}
            </p>

            <div className="relative w-64 sm:w-80 h-3 mx-auto mt-5" aria-hidden="true">
              <div className="absolute inset-x-0 top-1/2 h-[1px] bg-gradient-to-r from-transparent via-[#1E40AF] to-transparent opacity-75" />
              <div className="absolute left-1/2 top-1/2 w-2.5 h-2.5 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-[#FACC15] ring-2 ring-white" />
            </div>
          </div>

          <div
            data-reveal=""
            style={{ '--reveal-delay': '80ms' } as React.CSSProperties}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5 max-w-[920px] mx-auto mt-10"
          >
            {PAIN_DATA.chips.map((chip) => (
              <div
                key={chip.text}
                className="flex items-start gap-3 px-4 py-4 bg-[#EEF3FA] border border-[#1E40AF]/25 rounded-[14px] text-[14px] sm:text-[15px] font-semibold text-[#0B0F14] text-left"
              >
                <div className="mt-0.5">{PAIN_ICONS[chip.id]}</div>
                <span className="leading-snug">{chip.text}</span>
              </div>
            ))}
          </div>

          <div
            data-reveal=""
            style={{ '--reveal-delay': '140ms' } as React.CSSProperties}
            className="max-w-[700px] mx-auto mt-9 text-center space-y-2.5"
          >
            <p
              data-wave-text=""
              className="text-[16px] sm:text-[18px] font-bold text-[#0B0F14] text-balance"
            >
              <WaveText text={PAIN_DATA.closingBold} />
            </p>
            <p
              data-wave-text=""
              className="text-[15px] sm:text-[16.5px] font-semibold text-[#162D59]"
            >
              <WaveText text={PAIN_DATA.closingSub} />
            </p>
          </div>
        </div>
      </section>

      {/* BLOCO 03 — APRESENTAÇÃO DO MATERIAL */}
      <section className="bg-[#162D59] py-16 sm:py-20 overflow-hidden" id="previas">
        <div className="max-w-[1160px] mx-auto px-5">
          <div data-reveal="" className="text-center max-w-[780px] mx-auto mb-10">
            <h2
              data-wave-text=""
              className="text-[26px] sm:text-[40px] font-semibold leading-[1.1] !text-white text-balance"
            >
              <WaveText text="Veja por dentro o material que vai transformar sua forma de estudar elétrica." />
            </h2>
            <p data-wave-text="" className="text-sm sm:text-base text-[#DBEAFE] mt-3">
              <WaveText text="São 180 fichas visuais que organizam o conhecimento técnico em explicações claras, objetivas e ilustradas. Clique em qualquer ficha abaixo para ampliar." />
            </p>
          </div>
        </div>

        <div
          data-reveal=""
          style={{ '--reveal-delay': '80ms' } as React.CSSProperties}
          className="marquee-wrap marquee-mask overflow-hidden"
        >
          <div ref={previewTrackRef} className="marquee-track py-2">
            {[...LESSON_PREVIEWS, ...LESSON_PREVIEWS].map((lesson, idx) => {
              const isClone = idx >= LESSON_PREVIEWS.length;
              return (
                <button
                  key={`${lesson.id}-${idx}`}
                  type="button"
                  onClick={() => setSelectedLesson(lesson)}
                  aria-label={isClone ? undefined : `${lesson.number}: ${lesson.title}`}
                  aria-hidden={isClone || undefined}
                  tabIndex={isClone ? -1 : 0}
                  className="group shrink-0 w-[240px] sm:w-[290px] bg-white rounded-[20px] shadow-[0_16px_36px_-14px_rgba(7,12,24,0.45)] border border-white/20 overflow-hidden transition-transform duration-200 hover:-translate-y-1.5 cursor-pointer"
                >
                  <div className="aspect-[470/800] relative overflow-hidden bg-[#112447]">
                    <SafeImage
                      src={lesson.image}
                      alt={isClone ? '' : `${lesson.number}: ${lesson.title}`}
                      width={469}
                      height={800}
                      loading="lazy"
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div data-reveal="" className="flex justify-center gap-3.5 mt-6">
          <button
            type="button"
            onClick={() => nudgeMarquee(previewTrackRef, previewTimerRef, true)}
            aria-label="Voltar carrossel de fichas"
            className="w-11 h-11 rounded-full bg-white text-[#0B0F14] hover:bg-[#FACC15] hover:text-[#0B0F14] border border-white/20 shadow-md grid place-items-center transition-all cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => nudgeMarquee(previewTrackRef, previewTimerRef, false)}
            aria-label="Avançar carrossel de fichas"
            className="w-11 h-11 rounded-full bg-white text-[#0B0F14] hover:bg-[#FACC15] hover:text-[#0B0F14] border border-white/20 shadow-md grid place-items-center transition-all cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        <p
          data-reveal=""
          className="text-center text-base sm:text-xl font-bold text-white mt-8 px-5"
        >
          Menos informações espalhadas. <span className="text-[#FACC15]">Mais conhecimento organizado.</span>
        </p>
      </section>

      {/* BLOCO 04 — MECANISMO DO PRODUTO */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-[1160px] mx-auto px-5">
          <div data-reveal="" className="text-center max-w-[780px] mx-auto mb-11">
            <h2
              data-wave-text=""
              className="text-[26px] sm:text-[40px] font-semibold leading-[1.12] text-[#0B0F14] text-balance"
            >
              <WaveText text={MECHANISM_DATA.title} />
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {MECHANISM_DATA.cards.map((card, idx) => (
              <article
                key={card.title}
                data-reveal=""
                style={{ '--reveal-delay': `${idx * 70}ms` } as React.CSSProperties}
                className="bg-white rounded-[22px] p-7 text-center shadow-[0_14px_34px_-16px_rgba(11,15,20,0.14)] border border-[#1E40AF]/25 transition-transform duration-200 hover:-translate-y-1.5"
              >
                <div className="w-16 h-16 rounded-[18px] mx-auto mb-4 grid place-items-center bg-[#EEF3FA] border border-[#1E40AF]/25">
                  {MECHANISM_ICONS[card.id]}
                </div>
                <h3 className="text-lg font-semibold text-[#0B0F14] mb-2">{card.title}</h3>
                <p className="text-sm sm:text-[15px] text-[#475569] leading-relaxed">
                  {card.text}
                </p>
              </article>
            ))}
          </div>

          <div data-reveal="" className="text-center mt-10">
            <p className="text-xl sm:text-[26px] font-semibold text-[#0B0F14] mb-6 text-balance">
              {MECHANISM_DATA.closing}
            </p>
            <button
              type="button"
              onClick={() => scrollToSection('oferta')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 sm:gap-3 py-4 px-5 sm:py-5 sm:px-11 rounded-[16px] bg-[#F5B800] hover:bg-[#E5A800] text-[#0B0F14] font-bold text-[15px] sm:text-xl leading-snug text-center shadow-[0_6px_0_0_#B47B00,0_14px_28px_-8px_rgba(180,123,0,0.5)] active:translate-y-[3px] active:shadow-[0_3px_0_0_#B47B00,0_8px_16px_-6px_rgba(180,123,0,0.45)] transition-all cursor-pointer"
            >
              <span>{MECHANISM_DATA.cta}</span>
              <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" />
            </button>
          </div>
        </div>
      </section>

      {/* BLOCO 05 — COMPARAÇÃO VISUAL */}
      <section className="bg-[#162D59] py-16 sm:py-20">
        <div className="max-w-[1160px] mx-auto px-5">
          <div data-reveal="" className="text-center max-w-[780px] mx-auto mb-10">
            <h2
              data-wave-text=""
              className="text-[26px] sm:text-[40px] font-semibold leading-[1.12] !text-white text-balance"
            >
              <WaveText text={COMPARISON_DATA.title} />
            </h2>
            <p
              data-wave-text=""
              className="text-sm sm:text-base text-[#DBEAFE] mt-3 max-w-[60ch] mx-auto leading-relaxed"
            >
              <WaveText text={COMPARISON_DATA.lead} />
            </p>
            <p className="text-base sm:text-lg font-bold text-[#FACC15] mt-3">
              {COMPARISON_DATA.subtitle}
            </p>
          </div>

          <div
            data-reveal=""
            style={{ '--reveal-delay': '80ms' } as React.CSSProperties}
            className="relative w-full max-w-[540px] mx-auto aspect-square rounded-[22px] overflow-hidden bg-white border-2 border-[#60A5FA]/50 shadow-[0_18px_40px_-14px_rgba(7,12,24,0.45)] select-none"
          >
            <SafeImage
              src={IMAGES.comparisonClean}
              alt="Quadro de distribuição elétrica detalhado e organizado"
              width={720}
              height={720}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover"
            />

            <div
              className="absolute inset-0"
              style={{ clipPath: `inset(0 ${100 - comparePercent}% 0 0)` }}
            >
              <SafeImage
                src={IMAGES.comparisonMessy}
                alt="Quadro elétrico com cablagem desorganizada"
                width={720}
                height={720}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>

            <span
              className={`absolute bottom-3 left-3 z-10 pointer-events-none bg-[#0B0F14]/90 text-white text-xs font-bold tracking-wide px-3 py-1.5 rounded-full backdrop-blur-sm transition-opacity ${
                comparePercent < 16 ? 'opacity-0' : 'opacity-100'
              }`}
            >
              {COMPARISON_DATA.beforeLabel}
            </span>

            <span
              className={`absolute bottom-3 right-3 z-10 pointer-events-none bg-[#162D59] border border-white/25 text-white text-xs font-bold tracking-wide px-3 py-1.5 rounded-full shadow transition-opacity ${
                comparePercent > 84 ? 'opacity-0' : 'opacity-100'
              }`}
            >
              {COMPARISON_DATA.afterLabel}
            </span>

            <div
              className="absolute inset-y-0 w-0.5 bg-white shadow-[0_0_0_1px_rgba(11,15,20,0.25)] pointer-events-none z-10"
              style={{ left: `${comparePercent}%` }}
              aria-hidden="true"
            >
              <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#FACC15] text-[#0B0F14] shadow-lg border-2 border-white grid place-items-center">
                <MoveHorizontal className="w-5 h-5" />
              </span>
            </div>

            <input
              type="range"
              min={0}
              max={100}
              step={1}
              value={comparePercent}
              onChange={(e) => setComparePercent(Number(e.target.value))}
              aria-label="Comparar material convencional com Guia Eletricista PRO"
              className="absolute inset-0 z-20 w-full h-full opacity-0 cursor-ew-resize"
            />
          </div>

          <div
            data-reveal=""
            className="grid sm:grid-cols-2 gap-4 max-w-[740px] mx-auto mt-7"
          >
            <div className="bg-white rounded-2xl p-4 border border-white/15 text-left">
              <p className="text-xs font-bold uppercase tracking-wider text-[#475569] mb-1">
                {COMPARISON_DATA.beforeSummaryTitle}
              </p>
              <p className="text-sm font-medium text-[#0B0F14]">
                {COMPARISON_DATA.beforeSummaryText}
              </p>
            </div>
            <div className="bg-white rounded-2xl p-4 border-2 border-[#FACC15] text-left">
              <p className="text-xs font-bold uppercase tracking-wider text-[#1E40AF] mb-1">
                {COMPARISON_DATA.afterSummaryTitle}
              </p>
              <p className="text-sm font-semibold text-[#0B0F14]">
                {COMPARISON_DATA.afterSummaryText}
              </p>
            </div>
          </div>

          <p
            data-reveal=""
            className="max-w-[660px] mx-auto mt-5 text-center text-sm sm:text-[15px] text-[#DBEAFE]"
          >
            {COMPARISON_DATA.note}
          </p>

          <div data-reveal="" className="text-center mt-8">
            <button
              type="button"
              onClick={() => scrollToSection('oferta')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 sm:gap-3 py-4 px-5 sm:px-9 rounded-[14px] bg-[#F5B800] hover:bg-[#E5A800] text-[#0B0F14] font-bold text-[15px] sm:text-lg leading-snug text-center shadow-[0_12px_26px_-10px_rgba(245,184,0,0.45)] transition-all cursor-pointer"
            >
              <span>{COMPARISON_DATA.cta}</span>
              <ArrowRight className="w-5 h-5 shrink-0" />
            </button>
          </div>
        </div>
      </section>

      {/* BLOCO 06 — DEMONSTRAÇÃO DO PRODUTO */}
      <section className="bg-white py-16 sm:py-20 overflow-hidden">
        <div className="max-w-[1160px] mx-auto px-5 mb-9 text-center">
          <h2
            data-wave-text=""
            className="text-[26px] sm:text-[40px] font-semibold leading-[1.12] text-[#0B0F14] text-balance"
          >
            <WaveText text={USAGE_SECTION.title} />
          </h2>
          <p
            data-reveal=""
            style={{ '--reveal-delay': '60ms' } as React.CSSProperties}
            className="text-sm sm:text-base text-[#475569] mt-3 max-w-[58ch] mx-auto"
          >
            {USAGE_SECTION.subtitle}
          </p>
        </div>

        <div data-reveal="" className="marquee-wrap marquee-mask overflow-hidden">
          <div ref={photoTrackRef} className="marquee-track is-photo py-2">
            {[...USAGE_PHOTOS, ...USAGE_PHOTOS].map((photo, idx) => {
              const isClone = idx >= USAGE_PHOTOS.length;
              return (
                <div
                  key={`${photo.caption}-${idx}`}
                  aria-hidden={isClone || undefined}
                  className="shrink-0 w-[230px] sm:w-[290px] rounded-[22px] overflow-hidden shadow-[0_14px_34px_-16px_rgba(11,15,20,0.22)] border-4 border-[#EEF3FA] bg-[#EEF3FA] relative"
                >
                  <div className="aspect-square relative overflow-hidden">
                    <SafeImage
                      src={photo.src}
                      alt={isClone ? '' : photo.caption}
                      width={600}
                      height={600}
                      loading="lazy"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div data-reveal="" className="flex justify-center gap-3.5 mt-6">
          <button
            type="button"
            onClick={() => nudgeMarquee(photoTrackRef, photoTimerRef, true)}
            aria-label="Voltar carrossel de demonstração"
            className="w-11 h-11 rounded-full bg-white text-[#0B0F14] hover:bg-[#0B0F14] hover:text-[#FACC15] border border-[#1E40AF]/30 shadow-md grid place-items-center transition-all cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => nudgeMarquee(photoTrackRef, photoTimerRef, false)}
            aria-label="Avançar carrossel de demonstração"
            className="w-11 h-11 rounded-full bg-white text-[#0B0F14] hover:bg-[#0B0F14] hover:text-[#FACC15] border border-[#1E40AF]/30 shadow-md grid place-items-center transition-all cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        <div
          data-reveal=""
          className="max-w-[700px] mx-auto px-5 mt-8 text-center space-y-2"
        >
          <p className="text-sm sm:text-base text-[#475569]">{USAGE_SECTION.closingLine1}</p>
          <p className="text-sm sm:text-base font-bold text-[#0B0F14]">
            {USAGE_SECTION.closingLine2}
          </p>
        </div>
      </section>

      {/* BLOCO 07 — VALORIZAÇÃO PROFISSIONAL */}
      <section className="bg-gradient-to-br from-[#0B0F14] to-[#141A23] text-center py-14 sm:py-20 px-5 border-y border-[#1E40AF]/45">
        <div data-reveal="" className="max-w-[900px] mx-auto">
          <div className="w-full max-w-[600px] mx-auto mb-7">
            <SafeImage
              src="/src/assets/images/mockup_guia_eletricista_pro_banner.webp"
              alt="Mockup do Guia Avançado do Eletricista PRO e fichas ilustradas"
              width={899}
              height={676}
              loading="lazy"
              className="w-full h-auto aspect-[4/3] object-contain drop-shadow-[0_18px_32px_rgba(37,99,235,0.28)]"
            />
          </div>
          <h2
            data-wave-text=""
            className="text-[24px] sm:text-[38px] font-semibold !text-white max-w-[26ch] mx-auto leading-tight mb-5 text-balance"
          >
            <WaveText text={URGENCY_SECTION.title} />
          </h2>
          <div className="space-y-3 text-sm sm:text-base text-[#DBEAFE] max-w-[56ch] mx-auto mb-5 leading-relaxed">
            {URGENCY_SECTION.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <p className="text-base sm:text-lg font-bold text-[#FACC15] max-w-[46ch] mx-auto mb-7">
            {URGENCY_SECTION.highlight}
          </p>
          <button
            type="button"
            onClick={() => scrollToSection('oferta')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 sm:gap-3 py-4 px-5 sm:py-5 sm:px-11 rounded-[16px] bg-[#FACC15] hover:bg-[#F5B800] text-[#0B0F14] font-bold text-[15px] sm:text-xl leading-snug text-center shadow-[0_6px_0_0_#B47B00,0_14px_28px_-8px_rgba(180,123,0,0.55)] active:translate-y-[3px] active:shadow-[0_3px_0_0_#B47B00,0_8px_16px_-6px_rgba(180,123,0,0.45)] transition-all cursor-pointer"
          >
            <span>{URGENCY_SECTION.cta}</span>
            <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" />
          </button>
        </div>
      </section>

      {/* BLOCO 08 — PARA QUEM É O MATERIAL */}
      <section className="bg-[#162D59] py-16 sm:py-20">
        <div className="max-w-[1160px] mx-auto px-5">
          <div data-reveal="" className="text-center max-w-[760px] mx-auto mb-11">
            <h2
              data-wave-text=""
              className="text-[26px] sm:text-[40px] font-semibold leading-[1.1] !text-white text-balance"
            >
              <WaveText text={FOR_WHOM_DATA.title} />
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {FOR_WHOM_DATA.cards.map((card, idx) => (
              <article
                key={card.title}
                data-reveal=""
                style={{ '--reveal-delay': `${idx * 65}ms` } as React.CSSProperties}
                className="bg-white rounded-[22px] p-7 shadow-[0_16px_36px_-14px_rgba(7,12,24,0.35)] border border-white/15 transition-transform duration-200 hover:-translate-y-1.5"
              >
                <div className="mb-4">
                  <CheckCircleBadge size="lg" />
                </div>
                <h3 className="text-lg font-semibold text-[#0B0F14] mb-2 leading-snug">
                  {card.title}
                </h3>
                <p className="text-sm sm:text-[15.5px] text-[#475569] leading-relaxed">
                  {card.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Faixas de Black Friday cruzadas acima de BLOCO 09 */}
      <BlackFridayRibbons text="OFERTA BLACK FRIDAY" variant="divider" className="-my-6 sm:-my-8" />

      {/* BLOCO 09 — TUDO O QUE VOCÊ VAI RECEBER */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-[1160px] mx-auto px-5">
          <div data-reveal="" className="text-center max-w-[780px] mx-auto mb-11">
            <h2
              data-wave-text=""
              className="text-[26px] sm:text-[40px] font-semibold leading-[1.12] text-[#0B0F14] text-balance"
            >
              <WaveText text={RECEIVE_DATA.title} />
            </h2>
          </div>

          <div
            data-reveal=""
            style={{ '--reveal-delay': '80ms' } as React.CSSProperties}
            className="max-w-[860px] mx-auto bg-white rounded-[30px] p-7 sm:p-12 shadow-[0_24px_54px_-22px_rgba(11,15,20,0.18)] border border-[#1E40AF]/30 text-center"
          >
            <div className="w-full max-w-[460px] mx-auto mb-6 animate-floaty">
              <SafeImage
                src={IMAGES.heroMockup}
                alt="Pacote Completo Guia Avançado do Eletricista PRO"
                width={763}
                height={775}
                loading="lazy"
                className="w-full h-auto max-h-[300px] object-contain mx-auto drop-shadow-[0_18px_26px_rgba(11,15,20,0.22)]"
              />
            </div>

            <span className="inline-flex items-center gap-1.5 bg-[#162D59] text-white font-semibold text-xs sm:text-sm px-4 py-2 rounded-full shadow-sm uppercase tracking-wider mb-4">
              <Zap className="w-3.5 h-3.5 text-[#FACC15]" />
              {RECEIVE_DATA.badge}
            </span>

            <p className="text-lg sm:text-2xl font-semibold text-[#0B0F14] mb-7 max-w-[40ch] mx-auto text-balance">
              {RECEIVE_DATA.sub}
            </p>

            <ul className="grid sm:grid-cols-2 gap-3.5 sm:gap-x-8 text-left max-w-[740px] mx-auto">
              {RECEIVE_DATA.list.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 font-semibold text-[#0B0F14] text-[15px]"
                >
                  <CheckCircleBadge size="sm" />
                  <span className="leading-snug">{item}</span>
                </li>
              ))}
            </ul>

            <p className="mt-8 pt-6 border-t border-[#1E40AF]/20 text-sm sm:text-base font-bold text-[#162D59] max-w-[54ch] mx-auto">
              {RECEIVE_DATA.closing}
            </p>
          </div>
        </div>
      </section>

      {/* BLOCO 10 — BÔNUS EXCLUSIVOS */}
      <section className="bg-[#162D59] py-16 sm:py-20">
        <div className="max-w-[1160px] mx-auto px-5">
          <div data-reveal="" className="text-center mb-10 max-w-[760px] mx-auto">
            <h2
              data-wave-text=""
              className="text-[28px] sm:text-[44px] font-bold !text-white leading-tight my-2"
            >
              <WaveText text="E NÃO PARA POR AÍ..." />
            </h2>
            <p
              data-wave-text=""
              className="text-sm sm:text-base text-[#DBEAFE] mt-2 leading-relaxed"
            >
              <WaveText text="Além do Guia Avançado do Eletricista PRO, você também poderá receber quatro materiais complementares para ampliar seus estudos." />
            </p>
            <span className="inline-flex items-center gap-2 mt-5 bg-[#00D67D] text-[#0B0F14] font-bold text-sm sm:text-base px-6 py-3 rounded-full shadow-[0_10px_24px_-8px_rgba(0,214,125,0.45)]">
              <span aria-hidden="true" className="text-base sm:text-lg leading-none">
                🎁
              </span>
              <span>4 BÔNUS EXCLUSIVOS</span>
            </span>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {BONUSES.map((bonus, idx) => (
              <article
                key={bonus.num}
                data-reveal=""
                style={{ '--reveal-delay': `${idx * 75}ms` } as React.CSSProperties}
                className="relative bg-white rounded-[28px] overflow-hidden shadow-[0_18px_38px_-14px_rgba(7,12,24,0.42)] flex flex-col transition-transform duration-200 hover:-translate-y-1.5"
              >
                <div
                  className="absolute inset-1.5 rounded-[22px] border-2 border-dashed border-[#1E40AF]/45 pointer-events-none z-10"
                  aria-hidden="true"
                />
                <BonusBookCover bonus={bonus} />
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-lg font-semibold text-[#0B0F14] leading-snug mb-2">
                    {bonus.title}
                  </h3>
                  <p className="text-sm text-[#475569] mb-4 leading-relaxed">
                    {bonus.description}
                  </p>
                  <ul className="mb-5">
                    <li className="flex items-start gap-2.5 text-sm font-semibold text-[#0B0F14]">
                      <CheckCircleBadge size="sm" />
                      <span className="leading-snug">{bonus.benefit}</span>
                    </li>
                  </ul>
                  <div className="mt-auto flex items-center justify-center bg-[#F4FBF7] border border-dashed border-[#00B86B]/55 rounded-[12px] py-2.5 px-3 text-center">
                    <span className="flex flex-col items-center justify-center gap-0.5">
                      <span className="text-xs font-semibold text-[#475569] normal-case tracking-normal">
                        Valor: <s className="text-[#0B0F14]/70">R$47</s>
                      </span>
                      <strong className="text-base sm:text-lg font-extrabold text-[#00A862] uppercase tracking-wider leading-none">
                        GRÁTIS
                      </strong>
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* BLOCO 11 — OFERTA PRINCIPAL */}
      <section className="bg-white py-16 sm:py-20" id="oferta">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-5">
          <div data-reveal="" className="text-center max-w-[760px] mx-auto mb-10">
            <span className="inline-flex items-center gap-2 bg-gradient-to-r from-[#DC2626] via-[#EF4444] to-[#DC2626] text-white border border-[#FCA5A5]/50 font-bold text-xs sm:text-sm px-4 sm:px-5 py-2.5 rounded-full shadow-[0_10px_26px_-6px_rgba(220,38,38,0.68)] tracking-wide">
              <Clock className="w-4 h-4 shrink-0 text-[#FACC15]" />
              <span className="hidden sm:inline">{OFFER_DATA.urgLabel}</span>
              <span className="sm:hidden">{OFFER_DATA.urgLabelShort}</span>
              <b className="tabular-nums bg-[#0B0F14] text-[#FACC15] font-extrabold px-2.5 py-0.5 rounded-md border border-white/15">
                {formatMinutesCountdown(countdownSeconds)}
              </b>
            </span>
            <h2
              data-wave-text=""
              className="text-[26px] sm:text-[40px] font-semibold leading-[1.1] text-[#0B0F14] mt-4 text-balance"
            >
              <WaveText text={OFFER_DATA.title} />
            </h2>
          </div>

          <div
            data-reveal=""
            style={{ '--reveal-delay': '80ms' } as React.CSSProperties}
            className="max-w-[600px] mx-auto"
          >
            <article className="bg-gradient-to-b from-white to-[#ECFFF6] rounded-[30px] p-7 sm:p-9 border-[2.5px] border-[#00D67D] shadow-[0_32px_64px_-22px_rgba(0,214,125,0.36)] flex flex-col text-center">
              <span className="inline-flex self-center bg-[#0B0F14] text-[#FACC15] font-semibold text-xs px-3.5 py-1.5 rounded-full mb-3.5 tracking-wider">
                {OFFER_DATA.miniUrg}
              </span>

              <h3 className="text-[20px] sm:text-[22px] font-semibold uppercase tracking-wide text-[#0B0F14]">
                {OFFER_DATA.planName}
              </h3>

              <div className="my-5 w-full max-w-[320px] mx-auto animate-floaty">
                <SafeImage
                  src="/src/assets/images/kit_completo_eletricista_pro.webp"
                  alt="Pacote Completo Eletricista PRO"
                  width={720}
                  height={540}
                  loading="lazy"
                  className="w-full h-auto max-h-[220px] object-contain mx-auto drop-shadow-[0_16px_24px_rgba(11,15,20,0.22)]"
                />
              </div>

              <ul className="space-y-2.5 text-left mb-6">
                {OFFER_DATA.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[15px] font-semibold text-[#0B0F14]"
                  >
                    <CheckCircleBadge size="sm" color="green" />
                    <span className="leading-snug">{item}</span>
                  </li>
                ))}
                {OFFER_DATA.bonusLines.map(([num, label]) => (
                  <li
                    key={num}
                    className="flex items-start gap-2.5 text-[15px] font-semibold text-[#0B0F14]"
                  >
                    <BonusGiftIcon />
                    <span className="leading-snug">
                      <strong className="font-extrabold">{num}</strong> — {label}
                    </span>
                  </li>
                ))}
              </ul>

              <p className="text-sm font-semibold text-[#475569]">
                {OFFER_DATA.priceLead} <s className="text-[#DC2626] font-bold ml-1">{OFFER_DATA.priceFrom}</s>
              </p>
              <p className="text-[46px] sm:text-[60px] font-bold text-[#00B86B] drop-shadow-[0_4px_14px_rgba(0,214,125,0.28)] leading-none my-1 tabular-nums">
                {OFFER_DATA.priceDisplay}
              </p>
              <p className="text-sm font-medium text-[#475569] mb-5">
                {OFFER_DATA.installmentsText}
              </p>

              <button
                type="button"
                onClick={() =>
                  redirectToCheckout(EXTERNAL_CHECKOUT_URL, EXTERNAL_CHECKOUT_VALUE)
                }
                className="w-full py-4 px-4 sm:py-5 sm:px-6 rounded-[14px] bg-[#F5B800] hover:bg-[#E5A800] text-[#0B0F14] font-bold text-[15px] sm:text-xl leading-snug text-center btn-cta-pulse flex items-center justify-center gap-2 sm:gap-2.5 transition-all cursor-pointer touch-manipulation"
              >
                <span>{OFFER_DATA.cta}</span>
                <ArrowRight className="w-5 h-5 shrink-0" />
              </button>

              <p className="text-xs font-semibold text-[#475569] mt-4">
                {OFFER_DATA.trustLine}
              </p>

              <ul className="grid grid-cols-3 gap-2 sm:gap-6 mt-4 pt-3 border-t border-[#00D67D]/30 text-[#0B0F14]">
                {[
                  { icon: <CheckCircle2 className="w-6 h-6 text-[#00B86B]" />, top: 'Compra', bot: 'SEGURA' },
                  { icon: <Award className="w-6 h-6 text-[#00B86B]" />, top: 'Material', bot: 'DIGITAL' },
                  { icon: <LockKeyhole className="w-6 h-6 text-[#00B86B]" />, top: 'Acesso', bot: 'IMEDIATO' },
                ].map((tr) => (
                  <li
                    key={tr.bot}
                    className="flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-2 text-center sm:text-left"
                  >
                    {tr.icon}
                    <span className="leading-none">
                      <i className="block not-italic text-[11px] sm:text-xs font-medium">
                        {tr.top}
                      </i>
                      <b className="block text-xs sm:text-sm font-extrabold">{tr.bot}</b>
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          </div>

          <div data-reveal="" className="text-center max-w-[660px] mx-auto mt-10">
            <p className="text-base sm:text-xl font-medium text-[#0B0F14] text-balance">
              {OFFER_DATA.closingNote}
            </p>
          </div>
        </div>
      </section>

      {/* Faixas de Black Friday cruzadas entre a oferta e a garantia */}
      <BlackFridayRibbons text="OFERTA BLACK FRIDAY" variant="divider" className="-my-6 sm:-my-8" />

      {/* BLOCO 12 — GARANTIA */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-[1160px] mx-auto px-5">
          <div
            data-reveal=""
            className="max-w-[880px] mx-auto bg-[#EEF3FA]/80 border border-[#1E40AF]/30 rounded-[22px] p-7 sm:p-10 shadow-[0_14px_34px_-16px_rgba(11,15,20,0.12)] flex flex-col md:flex-row items-center gap-7 text-center md:text-left"
          >
            <GuaranteeSealEmblem />
            <div className="flex-1 space-y-2.5">
              <h2 className="text-2xl sm:text-[32px] font-semibold text-[#0B0F14] leading-tight">
                {GUARANTEE_DATA.title}
              </h2>
              {GUARANTEE_DATA.paragraphs.map((p) => (
                <p key={p} className="text-sm sm:text-base text-[#475569] leading-relaxed">
                  {p}
                </p>
              ))}
              <p className="text-sm sm:text-base font-bold text-[#162D59] pt-1">
                {GUARANTEE_DATA.closingBold}
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 max-w-[880px] mx-auto mt-4">
            {GUARANTEE_DATA.security.map((item, idx) => (
              <div
                key={item.title}
                data-reveal=""
                style={{ '--reveal-delay': `${idx * 80}ms` } as React.CSSProperties}
                className="flex items-start gap-3.5 p-5 bg-white border border-[#1E40AF]/30 rounded-[14px]"
              >
                <span className="w-11 h-11 rounded-full bg-[#162D59] text-white grid place-items-center shrink-0">
                  {item.id === 'escudo' ? (
                    <ShieldCheck className="w-6 h-6" />
                  ) : (
                    <Award className="w-6 h-6" />
                  )}
                </span>
                <div>
                  <h3 className="text-base font-bold text-[#0B0F14] mb-1">{item.title}</h3>
                  <p className="text-sm text-[#475569] leading-relaxed">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BLOCO 13 — COMO FUNCIONA O ACESSO */}
      <section className="bg-[#162D59] py-16 sm:py-20">
        <div className="max-w-[1160px] mx-auto px-5">
          <div data-reveal="" className="text-center max-w-[780px] mx-auto mb-11">
            <h2
              data-wave-text=""
              className="text-[26px] sm:text-[40px] font-semibold !text-white text-balance"
            >
              <WaveText text={STEPS_DATA.title} />
            </h2>
          </div>

          <div className="grid md:grid-cols-3 max-w-[940px] mx-auto divide-y md:divide-y-0 md:divide-x divide-white/20">
            {STEPS_DATA.cards.map((step, i) => (
              <article
                key={step.title}
                data-reveal=""
                style={{ '--reveal-delay': `${i * 80}ms` } as React.CSSProperties}
                className="py-6 md:py-2 md:px-8 text-center"
              >
                <span className="inline-grid place-items-center w-14 h-14 rounded-2xl bg-[#FACC15] text-[#0B0F14] text-xl font-extrabold leading-none mb-3 shadow-sm tabular-nums">
                  {step.num}
                </span>
                <h3 className="text-lg font-semibold !text-white mb-1.5">{step.title}</h3>
                <p className="text-sm sm:text-[15px] text-[#DBEAFE] leading-relaxed">
                  {step.text}
                </p>
              </article>
            ))}
          </div>

          <p
            data-reveal=""
            className="text-center text-sm sm:text-base font-semibold text-[#FACC15] mt-7"
          >
            {STEPS_DATA.sub}
          </p>

          <div data-reveal="" className="text-center mt-5">
            <button
              type="button"
              onClick={() => scrollToSection('oferta')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 sm:gap-3 py-4 px-5 sm:py-5 sm:px-11 rounded-[16px] bg-[#F5B800] hover:bg-[#E5A800] text-[#0B0F14] font-bold text-[15px] sm:text-xl leading-snug text-center shadow-[0_6px_0_0_#B47B00,0_14px_28px_-8px_rgba(180,123,0,0.55)] active:translate-y-[3px] active:shadow-[0_3px_0_0_#B47B00,0_8px_16px_-6px_rgba(180,123,0,0.45)] transition-all cursor-pointer"
            >
              <span>{STEPS_DATA.cta}</span>
              <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" />
            </button>
          </div>
        </div>
      </section>

      {/* BLOCO 14 — PERGUNTAS FREQUENTES */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-[1160px] mx-auto px-5">
          <div data-reveal="" className="text-center max-w-[760px] mx-auto mb-10">
            <h2
              data-wave-text=""
              className="text-[26px] sm:text-[40px] font-semibold text-[#0B0F14]"
            >
              <WaveText text={FAQ_DATA.title} />
            </h2>
          </div>

          <div data-reveal="" className="max-w-[820px] mx-auto space-y-3.5">
            {FAQ_DATA.items.map(([question, answer], idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={question}
                  className="bg-white rounded-[20px] shadow-[0_2px_8px_rgba(11,15,20,0.05)] border border-[#1E40AF]/25 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 font-semibold text-[#0B0F14] text-base sm:text-lg cursor-pointer"
                  >
                    <span>{question}</span>
                    <span
                      className={`shrink-0 w-8 h-8 rounded-full grid place-items-center transition-all duration-200 ${
                        isOpen
                          ? 'bg-[#FACC15] text-[#0B0F14] rotate-45'
                          : 'bg-[#EEF3FA] text-[#162D59]'
                      }`}
                    >
                      <Plus className="w-4 h-4" strokeWidth={2.6} />
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 text-[#475569] text-sm sm:text-base leading-relaxed">
                      {answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* BLOCO 15 — FECHAMENTO FINAL */}
      <section className="relative overflow-hidden bg-[#0B0F14] py-14 sm:py-20 px-5 border-t border-[#1E40AF]/40 text-center">
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(760px,110%)] h-[340px] pointer-events-none"
          style={{
            background:
              'radial-gradient(closest-side, rgba(37, 99, 235, 0.24), transparent 72%)',
          }}
          aria-hidden="true"
        />
        <div
          data-reveal=""
          className="relative max-w-[740px] mx-auto flex flex-col items-center gap-4"
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.14em] text-[#93C5FD] uppercase">
            <Zap className="w-3.5 h-3.5 text-[#FACC15]" />
            <span>{CLOSING_DATA.eyebrow}</span>
          </span>
          <h2
            data-wave-text=""
            className="!text-white max-w-[26ch] font-bold text-2xl sm:text-[36px] leading-tight text-balance"
          >
            <WaveText
              segments={[
                { text: CLOSING_DATA.titleStart },
                { text: CLOSING_DATA.titleAccent, className: 'text-[#FACC15]' },
              ]}
            />
          </h2>
          <p data-wave-text="" className="text-sm sm:text-base font-bold text-white">
            <WaveText text={CLOSING_DATA.highlight} />
          </p>
          <button
            type="button"
            onClick={() => scrollToSection('oferta')}
            className="mt-2 w-full sm:w-auto inline-flex items-center justify-center gap-2 sm:gap-3 py-4 px-5 sm:py-5 sm:px-11 rounded-[16px] bg-[#FACC15] hover:bg-[#F5B800] text-[#0B0F14] font-bold text-[15px] sm:text-xl leading-snug text-center shadow-[0_6px_0_0_#B47B00,0_14px_28px_-8px_rgba(180,123,0,0.55)] active:translate-y-[3px] active:shadow-[0_3px_0_0_#B47B00,0_8px_16px_-6px_rgba(180,123,0,0.45)] transition-all cursor-pointer"
          >
            <span>{CLOSING_DATA.cta}</span>
            <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" />
          </button>
          <p className="mt-1 text-xs sm:text-sm text-[#DBEAFE]">{CLOSING_DATA.micro}</p>
        </div>
      </section>

      {/* RODAPÉ */}
      <footer className="bg-[#0B0F14] text-white/70 text-center px-5 py-8 border-t border-white/10 text-xs">
        <div className="max-w-[660px] mx-auto space-y-2.5">
          <p className="text-xs sm:text-[13px] text-white/80 font-medium leading-relaxed">
            {FOOTER_DATA.description}
          </p>
          <p>
            Suporte:{' '}
            <a
              href={`mailto:${FOOTER_DATA.email}`}
              className="text-[#93C5FD] underline hover:text-white inline-block py-1"
            >
              {FOOTER_DATA.email}
            </a>
          </p>
          <p className="text-[11.5px] text-white/55">{FOOTER_DATA.platforms}</p>
          <p className="text-[11.5px] text-white/60 tracking-wide">{FOOTER_DATA.copyright}</p>
          <div className="flex items-center justify-center gap-3 pt-1 text-[11px] text-white/65">
            <button
              type="button"
              onClick={() => setLegalModal('terms')}
              className="underline hover:text-[#FACC15] py-1.5 cursor-pointer"
            >
              Termos de uso
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => setLegalModal('privacy')}
              className="underline hover:text-[#FACC15] py-1.5 cursor-pointer"
            >
              Política de privacidade
            </button>
          </div>
        </div>
      </footer>

      <Suspense fallback={null}>
        {selectedLesson && (
          <LessonPreviewModal
            lesson={selectedLesson}
            onClose={() => setSelectedLesson(null)}
            onGoToOffer={() => scrollToSection('oferta')}
          />
        )}

        {upgradeModalOpen && (
          <UpgradeModal
            open={upgradeModalOpen}
            onClose={() => setUpgradeModalOpen(false)}
            onAcceptDiscount={() => {
              redirectToCheckout(UPGRADE_CHECKOUT_URL, UPGRADE_CHECKOUT_VALUE);
            }}
            onKeepOriginal={() => setUpgradeModalOpen(false)}
          />
        )}

        {legalModal && (
          <LegalModal type={legalModal} onClose={() => setLegalModal(null)} />
        )}

        <PurchaseNotificationPopup />
      </Suspense>
    </div>
  );
}
