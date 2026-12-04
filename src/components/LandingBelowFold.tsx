import React, { memo, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Eye,
  LockKeyhole,
  MoveHorizontal,
  Plus,
  RefreshCw,
  ShieldCheck,
  X,
  Zap,
} from 'lucide-react';
import {
  BONUSES,
  COMPARISON_DATA,
  FAQ_DATA,
  FOOTER_DATA,
  FOR_WHOM_DATA,
  GUARANTEE_DATA,
  IMAGES,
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
import {
  BonusBookCover,
  BonusGiftIcon,
  CheckCircleBadge,
  GuaranteeSealEmblem,
  SafeImage,
} from './VisualAssets';

interface LandingBelowFoldProps {
  onScrollToSection: (id: string) => void;
  onOpenLegal: (type: 'terms' | 'privacy') => void;
}

const EXTERNAL_CHECKOUT_URL =
  'https://pay.lowify.com.br/checkout?product_id=Rv5dB6';
const EXTERNAL_CHECKOUT_VALUE = 27.0;

const MECHANISM_ICONS: Record<string, React.ReactNode> = {
  conceito: <Zap className="w-8 h-8 text-[#FACC15]" strokeWidth={2.2} />,
  visual: <Eye className="w-8 h-8 text-[#FACC15]" strokeWidth={2.2} />,
  funcionamento: <Cpu className="w-8 h-8 text-[#FACC15]" strokeWidth={2.2} />,
  revisao: <RefreshCw className="w-8 h-8 text-[#FACC15]" strokeWidth={2.2} />,
};

function formatMinutesCountdown(totalSeconds: number): string {
  const safe = Math.max(0, totalSeconds);
  const m = String(Math.floor(safe / 60)).padStart(2, '0');
  const s = String(safe % 60).padStart(2, '0');
  return `${m}:${s}`;
}

/** Isolated 4-minute countdown badge so 1s ticks never re-render the rest of the page */
const OfferCountdownBadge = memo(function OfferCountdownBadge() {
  const [countdownSeconds, setCountdownSeconds] = useState(4 * 60);

  useEffect(() => {
    const id = window.setInterval(() => {
      setCountdownSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className="inline-flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 bg-gradient-to-r from-[#DC2626] via-[#EF4444] to-[#DC2626] text-white border-2 border-[#FCA5A5]/65 font-extrabold text-sm sm:text-lg px-5 sm:px-7 py-3 sm:py-3.5 rounded-full shadow-[0_14px_32px_-6px_rgba(220,38,38,0.75)] tracking-wide">
      <span className="hidden sm:inline">{OFFER_DATA.urgLabel}</span>
      <span className="sm:hidden text-base font-black tracking-wide leading-tight">
        {OFFER_DATA.urgLabelShort}
      </span>
      <b className="tabular-nums bg-[#0B0F14] text-[#FACC15] font-extrabold text-base sm:text-xl px-3 sm:px-3.5 py-1 rounded-lg border border-white/20">
        {formatMinutesCountdown(countdownSeconds)}
      </b>
    </span>
  );
});

/** Isolated slider so pointer dragging only re-renders this small visual comparator */
const ComparisonSlider = memo(function ComparisonSlider() {
  const [comparePercent, setComparePercent] = useState(42);

  return (
    <div
      data-reveal=""
      style={{ '--reveal-delay': '80ms' } as React.CSSProperties}
      className="relative w-full max-w-[440px] mx-auto aspect-[523/742] rounded-[22px] overflow-hidden bg-white border-2 border-[#60A5FA]/50 shadow-[0_18px_40px_-14px_rgba(7,12,24,0.45)] select-none"
    >
      <SafeImage
        src={IMAGES.comparisonCleanMobile}
        srcSet={IMAGES.comparisonCleanSrcSet}
        sizes="(max-width: 640px) 92vw, 440px"
        alt="Ficha ilustrada do Guia Eletricista PRO com passo a passo visual"
        width={523}
        height={742}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover object-top"
      />

      <div
        className="absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - comparePercent}% 0 0)` }}
      >
        <SafeImage
          src={IMAGES.comparisonMessyMobile}
          srcSet={IMAGES.comparisonMessySrcSet}
          sizes="(max-width: 640px) 92vw, 440px"
          alt="Página convencional apenas em texto corrido sobre preparação da instalação"
          width={523}
          height={743}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover object-top"
        />
      </div>

      <span
        className={`absolute bottom-3 left-3 z-10 pointer-events-none bg-[#0B0F14]/90 text-white text-xs font-bold tracking-wide px-3 py-1.5 rounded-full transition-opacity ${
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
  );
});

/** Isolated FAQ accordion so toggling an item does not re-render any other section */
const FaqAccordion = memo(function FaqAccordion() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number>(-1);

  return (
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
  );
});

/** Progressive & offscreen-paused Usage Photos Carousel */
const UsageCarousel = memo(function UsageCarousel() {
  const sectionWrapRef = useRef<HTMLDivElement>(null);
  const photoTrackRef = useRef<HTMLDivElement>(null);
  const photoTimerRef = useRef<number | null>(null);
  const [inView, setInView] = useState(false);
  const [loadStage, setLoadStage] = useState<0 | 1 | 2>(0);

  useEffect(() => {
    const el = sectionWrapRef.current;
    if (!el || !('IntersectionObserver' in window)) {
      setInView(true);
      setLoadStage(2);
      return;
    }

    let stageTimer: number | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (entry.isIntersecting) {
          setLoadStage((prev) => (prev < 1 ? 1 : prev));
          if (!stageTimer) {
            stageTimer = window.setTimeout(() => setLoadStage(2), 250);
          }
        }
      },
      { rootMargin: '250px 0px' }
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      if (stageTimer) window.clearTimeout(stageTimer);
    };
  }, []);

  const nudgeMarquee = (reverse: boolean) => {
    const el = photoTrackRef.current;
    if (!el) return;
    el.classList.toggle('is-reverse', reverse);
    el.classList.add('is-fast');
    if (photoTimerRef.current) window.clearTimeout(photoTimerRef.current);
    photoTimerRef.current = window.setTimeout(() => {
      el.classList.remove('is-fast');
    }, 1800);
  };

  return (
    <div ref={sectionWrapRef}>
      <div
        data-reveal=""
        className={`marquee-wrap marquee-mask overflow-hidden ${inView ? '' : 'anim-paused'}`}
      >
        <div ref={photoTrackRef} className="marquee-track is-photo py-2">
          {[...USAGE_PHOTOS, ...USAGE_PHOTOS].map((photo, idx) => {
            const isClone = idx >= USAGE_PHOTOS.length;
            const shouldLoad =
              loadStage === 2 || (loadStage === 1 && !isClone && idx < 3);
            return (
              <div
                key={`${photo.caption}-${idx}`}
                aria-hidden={isClone || undefined}
                className="shrink-0 w-[230px] sm:w-[290px] rounded-[22px] overflow-hidden shadow-[0_14px_34px_-16px_rgba(11,15,20,0.22)] border-4 border-[#EEF3FA] bg-[#EEF3FA] relative"
              >
                <div className="aspect-square relative overflow-hidden">
                  {shouldLoad ? (
                    <SafeImage
                      src={photo.thumbSrc}
                      srcSet={photo.srcSet}
                      sizes="(max-width: 640px) 230px, 290px"
                      alt={isClone ? '' : photo.caption}
                      width={560}
                      height={560}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <div className="w-full h-full bg-[#E2E8F0]" aria-hidden="true" />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div data-reveal="" className="flex justify-center gap-3.5 mt-6">
        <button
          type="button"
          onClick={() => nudgeMarquee(true)}
          aria-label="Voltar carrossel de demonstração"
          className="w-11 h-11 rounded-full bg-white text-[#0B0F14] hover:bg-[#0B0F14] hover:text-[#FACC15] border border-[#1E40AF]/30 shadow-md grid place-items-center transition-all cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={() => nudgeMarquee(false)}
          aria-label="Avançar carrossel de demonstração"
          className="w-11 h-11 rounded-full bg-white text-[#0B0F14] hover:bg-[#0B0F14] hover:text-[#FACC15] border border-[#1E40AF]/30 shadow-md grid place-items-center transition-all cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
});

export function LandingBelowFold({
  onScrollToSection,
  onOpenLegal,
}: LandingBelowFoldProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scope = rootRef.current;
    if (!scope) return;

    const revealEls = Array.from(scope.querySelectorAll<HTMLElement>('[data-reveal]'));
    const animEls = Array.from(scope.querySelectorAll<HTMLElement>('[data-animate-inview]'));

    if (
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      revealEls.forEach((el) => el.classList.add('in'));
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px -10px 0px' }
    );

    revealEls.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95) {
        el.classList.add('in');
      } else {
        revealObserver.observe(el);
      }
    });

    const animObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle('anim-paused', !entry.isIntersecting);
        });
      },
      { rootMargin: '120px 0px' }
    );

    animEls.forEach((el) => animObserver.observe(el));

    return () => {
      revealObserver.disconnect();
      animObserver.disconnect();
    };
  }, []);

  return (
    <div ref={rootRef} className="contents">
      {/* BLOCO 03 — IDENTIFICAÇÃO COM A DOR */}
      <section className="cv-section bg-white border-y border-[#1E40AF]/20 py-16 sm:py-24">
        <div className="max-w-[1160px] mx-auto px-5">
          <div data-reveal="" className="text-center max-w-[780px] mx-auto">
            <h2 className="text-[26px] sm:text-[38px] font-semibold leading-[1.14] text-[#0B0F14] text-balance">
              {PAIN_DATA.title}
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
                className="flex items-start gap-3 px-4 py-4 bg-[#EEF3FA] border border-[#DC2626] rounded-[14px] text-[14px] sm:text-[15px] font-semibold text-[#0B0F14] text-left"
              >
                <div className="mt-0.5">
                  <X className="w-5 h-5 text-[#DC2626] shrink-0" strokeWidth={2.75} />
                </div>
                <span className="leading-snug">{chip.text}</span>
              </div>
            ))}
          </div>

          <div
            data-reveal=""
            style={{ '--reveal-delay': '140ms' } as React.CSSProperties}
            className="max-w-[700px] mx-auto mt-9 text-center space-y-2.5"
          >
            <p className="text-[16px] sm:text-[18px] font-bold text-[#0B0F14] text-balance">
              {PAIN_DATA.closingBold}
            </p>
            <p className="text-[15px] sm:text-[16.5px] font-semibold text-[#162D59]">
              {PAIN_DATA.closingSub}
            </p>
          </div>
        </div>
      </section>

      {/* BLOCO 04 — MECANISMO DO PRODUTO */}
      <section className="cv-section bg-white py-16 sm:py-20">
        <div className="max-w-[1160px] mx-auto px-5">
          <div data-reveal="" className="text-center max-w-[780px] mx-auto mb-11">
            <h2 className="text-[26px] sm:text-[40px] font-semibold leading-[1.12] text-[#0B0F14] text-balance">
              {MECHANISM_DATA.title}
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {MECHANISM_DATA.cards.map((card, idx) => (
              <article
                key={card.title}
                data-reveal=""
                style={{ '--reveal-delay': `${idx * 70}ms` } as React.CSSProperties}
                className="group relative overflow-hidden bg-gradient-to-b from-white via-[#F8FAFD] to-[#EDF3FC] rounded-[24px] p-7 pt-8 text-center border-2 border-[#1E40AF]/20 hover:border-[#F5B800] shadow-[0_18px_38px_-18px_rgba(22,45,89,0.28)] hover:shadow-[0_24px_46px_-14px_rgba(30,64,175,0.34)] transition-all duration-300 hover:-translate-y-2 flex flex-col items-center"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#162D59] via-[#1E40AF] to-[#FACC15]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-10 -right-10 w-28 h-28 rounded-full bg-[#FACC15]/15 blur-xl group-hover:bg-[#FACC15]/30 transition-colors duration-300"
                />
                <div className="relative w-[72px] h-[72px] rounded-[20px] mx-auto mb-5 grid place-items-center bg-gradient-to-br from-[#162D59] to-[#1E40AF] shadow-[0_12px_24px_-8px_rgba(22,45,89,0.55)] ring-4 ring-[#DBEAFE] group-hover:scale-105 group-hover:ring-[#FACC15]/60 transition-all duration-300">
                  {MECHANISM_ICONS[card.id]}
                </div>
                <h3 className="text-[18px] sm:text-[19px] font-bold text-[#0B0F14] mb-2.5 leading-snug group-hover:text-[#162D59] transition-colors">
                  {card.title}
                </h3>
                <div
                  aria-hidden="true"
                  className="w-10 h-1 rounded-full bg-[#FACC15] mx-auto mb-3 group-hover:w-16 transition-all duration-300"
                />
                <p className="text-sm sm:text-[15px] text-[#334155] leading-relaxed font-medium">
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
              onClick={() => onScrollToSection('oferta')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 sm:gap-3 py-4 px-5 sm:py-5 sm:px-11 rounded-[16px] bg-[#F5B800] hover:bg-[#E5A800] text-[#0B0F14] font-bold text-[15px] sm:text-xl leading-snug text-center shadow-[0_6px_0_0_#B47B00,0_14px_28px_-8px_rgba(180,123,0,0.5)] active:translate-y-[3px] active:shadow-[0_3px_0_0_#B47B00,0_8px_16px_-6px_rgba(180,123,0,0.45)] transition-all cursor-pointer"
            >
              <span>{MECHANISM_DATA.cta}</span>
              <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" />
            </button>
          </div>
        </div>
      </section>

      {/* BLOCO 05 — COMPARAÇÃO VISUAL */}
      <section className="cv-section bg-[#162D59] py-16 sm:py-20">
        <div className="max-w-[1160px] mx-auto px-5">
          <div data-reveal="" className="text-center max-w-[780px] mx-auto mb-10">
            <h2 className="text-[26px] sm:text-[40px] font-semibold leading-[1.12] !text-white text-balance">
              {COMPARISON_DATA.title}
            </h2>
            <p className="text-sm sm:text-base text-[#DBEAFE] mt-3 max-w-[60ch] mx-auto leading-relaxed">
              {COMPARISON_DATA.lead}
            </p>
            <p className="text-base sm:text-lg font-bold text-[#FACC15] mt-3">
              {COMPARISON_DATA.subtitle}
            </p>
          </div>

          <ComparisonSlider />

          <div
            data-reveal=""
            className="grid sm:grid-cols-2 gap-4 max-w-[740px] mx-auto mt-7"
          >
            <div className="bg-[#FFF5F5] rounded-2xl p-4 sm:p-5 border-2 border-[#DC2626] shadow-[0_12px_28px_-12px_rgba(220,38,38,0.45)] text-left flex items-start gap-3.5">
              <span
                className="w-10 h-10 rounded-xl bg-[#FEE2E2] border border-[#DC2626]/35 grid place-items-center text-xl leading-none shrink-0"
                aria-hidden="true"
              >
                ❌
              </span>
              <div>
                <p className="text-xs sm:text-[13px] font-extrabold uppercase tracking-wider text-[#DC2626] mb-1">
                  {COMPARISON_DATA.beforeSummaryTitle}
                </p>
                <p className="text-sm sm:text-[15px] font-medium text-[#0B0F14] leading-snug">
                  {COMPARISON_DATA.beforeSummaryText}
                </p>
              </div>
            </div>

            <div className="bg-[#F3F6EE] rounded-2xl p-4 sm:p-5 border-2 border-[#789650] shadow-[0_14px_32px_-12px_rgba(120,150,80,0.48)] text-left flex items-start gap-3.5">
              <span
                className="w-10 h-10 rounded-xl bg-[#E1E9D3] border border-[#688246]/35 grid place-items-center text-xl leading-none shrink-0"
                aria-hidden="true"
              >
                ✅
              </span>
              <div>
                <p className="text-xs sm:text-[13px] font-extrabold uppercase tracking-wider text-[#556E34] mb-1">
                  {COMPARISON_DATA.afterSummaryTitle}
                </p>
                <p className="text-sm sm:text-[15px] font-semibold text-[#0B0F14] leading-snug">
                  {COMPARISON_DATA.afterSummaryText}
                </p>
              </div>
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
              onClick={() => onScrollToSection('oferta')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 sm:gap-3 py-4 px-5 sm:px-9 rounded-[14px] bg-[#F5B800] hover:bg-[#E5A800] text-[#0B0F14] font-bold text-[15px] sm:text-lg leading-snug text-center shadow-[0_12px_26px_-10px_rgba(245,184,0,0.45)] transition-all cursor-pointer"
            >
              <span>{COMPARISON_DATA.cta}</span>
              <ArrowRight className="w-5 h-5 shrink-0" />
            </button>
          </div>
        </div>
      </section>

      {/* BLOCO 06 — DEMONSTRAÇÃO DO PRODUTO */}
      <section className="cv-section bg-white py-16 sm:py-20 overflow-hidden">
        <div className="max-w-[1160px] mx-auto px-5 mb-9 text-center">
          <h2 className="text-[26px] sm:text-[40px] font-semibold leading-[1.12] text-[#0B0F14] text-balance">
            {USAGE_SECTION.title}
          </h2>
          <p
            data-reveal=""
            style={{ '--reveal-delay': '60ms' } as React.CSSProperties}
            className="text-sm sm:text-base text-[#475569] mt-3 max-w-[58ch] mx-auto"
          >
            {USAGE_SECTION.subtitle}
          </p>
        </div>

        <UsageCarousel />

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
      <section className="cv-section bg-gradient-to-br from-[#0B0F14] to-[#141A23] text-center py-14 sm:py-20 px-5 border-y border-[#1E40AF]/45">
        <div data-reveal="" className="max-w-[900px] mx-auto">
          <div className="w-full max-w-[600px] mx-auto mb-7">
            <SafeImage
              src={IMAGES.bannerMockupMobile}
              srcSet={IMAGES.bannerMockupSrcSet}
              sizes="(max-width: 640px) 92vw, 600px"
              alt="Mockup do Guia Avançado do Eletricista PRO e fichas ilustradas"
              width={740}
              height={556}
              loading="lazy"
              decoding="async"
              className="w-full h-auto aspect-[4/3] object-contain drop-shadow-[0_18px_32px_rgba(37,99,235,0.28)]"
            />
          </div>
          <h2 className="text-[24px] sm:text-[38px] font-semibold !text-white max-w-[26ch] mx-auto leading-tight mb-5 text-balance">
            {URGENCY_SECTION.title}
          </h2>
          <p className="text-base sm:text-lg font-bold text-[#FACC15] max-w-[46ch] mx-auto mb-7">
            {URGENCY_SECTION.highlight}
          </p>
          <button
            type="button"
            onClick={() => onScrollToSection('oferta')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 sm:gap-3 py-4 px-5 sm:py-5 sm:px-11 rounded-[16px] bg-[#FACC15] hover:bg-[#F5B800] text-[#0B0F14] font-bold text-[15px] sm:text-xl leading-snug text-center shadow-[0_6px_0_0_#B47B00,0_14px_28px_-8px_rgba(180,123,0,0.55)] active:translate-y-[3px] active:shadow-[0_3px_0_0_#B47B00,0_8px_16px_-6px_rgba(180,123,0,0.45)] transition-all cursor-pointer"
          >
            <span>{URGENCY_SECTION.cta}</span>
            <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" />
          </button>
        </div>
      </section>

      {/* BLOCO 08 — PARA QUEM É O MATERIAL */}
      <section className="cv-section bg-[#162D59] py-16 sm:py-20">
        <div className="max-w-[1160px] mx-auto px-5">
          <div data-reveal="" className="text-center max-w-[760px] mx-auto mb-11">
            <h2 className="text-[26px] sm:text-[40px] font-semibold leading-[1.1] !text-white text-balance">
              {FOR_WHOM_DATA.title}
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
      <section className="cv-section bg-white py-16 sm:py-20">
        <div className="max-w-[1160px] mx-auto px-5">
          <div data-reveal="" className="text-center max-w-[780px] mx-auto mb-11">
            <h2 className="text-[26px] sm:text-[40px] font-semibold leading-[1.12] text-[#0B0F14] text-balance">
              {RECEIVE_DATA.title}
            </h2>
          </div>

          <div
            data-reveal=""
            style={{ '--reveal-delay': '80ms' } as React.CSSProperties}
            className="max-w-[860px] mx-auto bg-white rounded-[30px] p-7 sm:p-12 shadow-[0_24px_54px_-22px_rgba(11,15,20,0.18)] border border-[#1E40AF]/30 text-center"
          >
            <div data-animate-inview="" className="w-full max-w-[460px] mx-auto mb-6 animate-floaty">
              <SafeImage
                src={IMAGES.heroMockupMobile}
                srcSet={IMAGES.heroMockupSrcSet}
                sizes="(max-width: 640px) 84vw, 460px"
                alt="Pacote Completo Guia Avançado do Eletricista PRO"
                width={763}
                height={775}
                loading="lazy"
                decoding="async"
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
                  <CheckCircleBadge size="sm" color="green" />
                  <span className="leading-snug">{item}</span>
                </li>
              ))}
            </ul>

            <p className="mt-8 pt-6 border-t border-[#1E40AF]/20 text-sm sm:text-base font-bold text-[#162D59] max-w-[54ch] mx-auto">
              {RECEIVE_DATA.closing}
            </p>
          </div>

          {/* Mini bloco: Certificado com seu nome */}
          <div
            data-reveal=""
            style={{ '--reveal-delay': '120ms' } as React.CSSProperties}
            className="max-w-[860px] mx-auto mt-7 bg-gradient-to-br from-[#F8FAFD] via-white to-[#F3F6EE] rounded-[26px] p-6 sm:p-8 border-2 border-[#789650]/45 shadow-[0_18px_40px_-18px_rgba(22,45,89,0.22)]"
          >
            <div className="grid md:grid-cols-[1.05fr_1fr] gap-6 sm:gap-8 items-center">
              <div className="relative rounded-[18px] overflow-hidden border-2 border-[#162D59]/20 shadow-[0_14px_30px_-12px_rgba(11,15,20,0.3)] bg-white">
                <SafeImage
                  src={IMAGES.certificatePreviewMobile}
                  srcSet={IMAGES.certificatePreviewSrcSet}
                  sizes="(max-width: 768px) 88vw, 400px"
                  alt="Certificado do Guia Avançado do Eletricista PRO personalizado com o seu nome"
                  width={760}
                  height={537}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto object-cover"
                />
              </div>

              <div className="text-left">
                <h3 className="text-[20px] sm:text-[24px] font-bold text-[#0B0F14] leading-snug mb-2.5 text-balance">
                  Você também ganha um Certificado com o seu nome
                </h3>
                <p className="text-sm sm:text-[15.5px] text-[#334155] leading-relaxed mb-4">
                  Além de todo o material técnico, você recebe um{' '}
                  <strong className="text-[#0B0F14]">certificado exclusivo emitido com o seu nome</strong>{' '}
                  para comprovar seus estudos e valorizar ainda mais o seu perfil profissional.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2.5 text-sm font-semibold text-[#0B0F14]">
                    <CheckCircleBadge size="sm" color="green" />
                    <span>Personalizado com o seu nome completo</span>
                  </li>
                  <li className="flex items-center gap-2.5 text-sm font-semibold text-[#0B0F14]">
                    <CheckCircleBadge size="sm" color="green" />
                    <span>Arquivo digital pronto para baixar e imprimir</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BLOCO 10 — BÔNUS EXCLUSIVOS */}
      <section className="cv-section bg-[#162D59] py-16 sm:py-20">
        <div className="max-w-[1160px] mx-auto px-5">
          <div data-reveal="" className="text-center mb-10 max-w-[760px] mx-auto">
            <h2 className="text-[28px] sm:text-[44px] font-bold !text-white leading-tight my-2">
              E NÃO PARA POR AÍ...
            </h2>
            <p className="text-sm sm:text-base text-[#DBEAFE] mt-2 leading-relaxed">
              Além do Guia Avançado do Eletricista PRO, você também poderá receber quatro materiais complementares para ampliar seus estudos.
            </p>
            <span className="inline-flex items-center gap-2 mt-5 bg-[#84A258] text-[#0B0F14] font-bold text-sm sm:text-base px-6 py-3 rounded-full shadow-[0_10px_24px_-8px_rgba(132,162,88,0.45)]">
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
                  <div className="mt-auto flex items-center justify-center bg-[#F3F6EE] border border-dashed border-[#688246]/55 rounded-[12px] py-2.5 px-3 text-center">
                    <span className="flex flex-col items-center justify-center gap-0.5">
                      <span className="text-xs font-semibold text-[#475569] normal-case tracking-normal">
                        Valor: <s className="text-[#0B0F14]/70">R$47</s>
                      </span>
                      <strong className="text-base sm:text-lg font-extrabold text-[#556E34] uppercase tracking-wider leading-none">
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

      {/* Faixas de Black Friday cruzadas acima do cronômetro da oferta */}
      <BlackFridayRibbons text="OFERTA BLACK FRIDAY" variant="divider" className="-my-6 sm:-my-8" />

      {/* BLOCO 11 — OFERTA PRINCIPAL */}
      <section className="bg-white pt-14 sm:pt-16 pb-16 sm:pb-20" id="oferta">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-5">
          <div data-reveal="" className="text-center max-w-[760px] mx-auto mb-10">
            <OfferCountdownBadge />
            <h2 className="text-[26px] sm:text-[40px] font-semibold leading-[1.1] text-[#0B0F14] mt-4 text-balance">
              {OFFER_DATA.title}
            </h2>
          </div>

          <div
            data-reveal=""
            style={{ '--reveal-delay': '80ms' } as React.CSSProperties}
            className="max-w-[600px] mx-auto"
          >
            <article className="bg-gradient-to-b from-white to-[#EDF2E4] rounded-[30px] p-7 sm:p-9 border-[2.5px] border-[#789650] shadow-[0_32px_64px_-22px_rgba(120,150,80,0.36)] flex flex-col text-center">
              <span className="inline-flex self-center bg-[#84A258] text-[#0B0F14] font-bold text-xs px-3.5 py-1.5 rounded-full mb-3.5 tracking-wider">
                {OFFER_DATA.miniUrg}
              </span>

              <h3 className="text-[20px] sm:text-[22px] font-semibold uppercase tracking-wide text-[#0B0F14]">
                {OFFER_DATA.planName}
              </h3>

              <div data-animate-inview="" className="my-5 w-full max-w-[320px] mx-auto animate-floaty">
                <SafeImage
                  src={IMAGES.heroMockupMobile}
                  srcSet={IMAGES.heroMockupSrcSet}
                  sizes="(max-width: 640px) 78vw, 320px"
                  alt="Guia Avançado do Eletricista PRO + 180 fichas visuais"
                  width={763}
                  height={775}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto max-h-[240px] object-contain mx-auto drop-shadow-[0_16px_24px_rgba(11,15,20,0.22)]"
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
              <p className="text-[46px] sm:text-[60px] font-bold text-[#5A7538] drop-shadow-[0_4px_14px_rgba(120,150,80,0.28)] leading-none my-1 tabular-nums">
                {OFFER_DATA.priceDisplay}
              </p>
              <p className="text-sm font-medium text-[#475569] mb-5">
                {OFFER_DATA.installmentsText}
              </p>

              <button
                type="button"
                data-animate-inview=""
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

              <ul className="grid grid-cols-3 gap-2 sm:gap-6 mt-4 pt-3 border-t border-[#789650]/35 text-[#0B0F14]">
                {[
                  { icon: <CheckCircle2 className="w-6 h-6 text-[#688246]" />, top: 'Compra', bot: 'SEGURA' },
                  { icon: <Award className="w-6 h-6 text-[#688246]" />, top: 'Material', bot: 'DIGITAL' },
                  { icon: <LockKeyhole className="w-6 h-6 text-[#688246]" />, top: 'Acesso', bot: 'IMEDIATO' },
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

      {/* BLOCO 12 — GARANTIA */}
      <section className="cv-section bg-white py-16 sm:py-20">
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
                <span className="w-11 h-11 rounded-full bg-[#688246] text-white grid place-items-center shrink-0">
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
      <section className="cv-section bg-[#162D59] py-16 sm:py-20">
        <div className="max-w-[1160px] mx-auto px-5">
          <div data-reveal="" className="text-center max-w-[780px] mx-auto mb-11">
            <h2 className="text-[26px] sm:text-[40px] font-semibold !text-white text-balance">
              {STEPS_DATA.title}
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
              onClick={() => onScrollToSection('oferta')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 sm:gap-3 py-4 px-5 sm:py-5 sm:px-11 rounded-[16px] bg-[#F5B800] hover:bg-[#E5A800] text-[#0B0F14] font-bold text-[15px] sm:text-xl leading-snug text-center shadow-[0_6px_0_0_#B47B00,0_14px_28px_-8px_rgba(180,123,0,0.55)] active:translate-y-[3px] active:shadow-[0_3px_0_0_#B47B00,0_8px_16px_-6px_rgba(180,123,0,0.45)] transition-all cursor-pointer"
            >
              <span>{STEPS_DATA.cta}</span>
              <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" />
            </button>
          </div>
        </div>
      </section>

      {/* BLOCO 14 — PERGUNTAS FREQUENTES */}
      <section className="cv-section bg-white py-16 sm:py-20">
        <div className="max-w-[1160px] mx-auto px-5">
          <div data-reveal="" className="text-center max-w-[760px] mx-auto mb-10">
            <h2 className="text-[26px] sm:text-[40px] font-semibold text-[#0B0F14]">
              {FAQ_DATA.title}
            </h2>
          </div>

          <FaqAccordion />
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
              onClick={() => onOpenLegal('terms')}
              className="underline hover:text-[#FACC15] py-1.5 cursor-pointer"
            >
              Termos de uso
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="underline hover:text-[#FACC15] py-1.5 cursor-pointer"
            >
              Política de privacidade
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
