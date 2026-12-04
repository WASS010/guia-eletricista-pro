import React, { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, Zap } from 'lucide-react';
import {
  CarouselPreviewItem,
  HERO_DATA,
  HERO_IMAGES,
  LESSON_CAROUSEL_ITEMS,
} from '../data/heroData';
import type { LessonPreview } from '../data/lessonsData';
import { redirectToCheckout } from '../utils/tracking';
import { CheckCircleBadge, SafeImage } from './VisualAssets';

const loadBelowFold = () =>
  import('./LandingBelowFold').then((m) => ({ default: m.LandingBelowFold }));
const LandingBelowFold = lazy(loadBelowFold);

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

interface LandingPageProps {
  onOpenCheckout: (coupon?: string | null) => void;
}

const UPGRADE_CHECKOUT_URL =
  'https://pay.lowify.com.br/checkout?product_id=bGdkBe';
const UPGRADE_CHECKOUT_VALUE = 19.9;

function getTodayFormatted(): string {
  const now = new Date();
  const dd = String(now.getDate()).padStart(2, '0');
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  return `${dd}/${mm}/${now.getFullYear()}`;
}

export function LandingPage({ onOpenCheckout: _onOpenCheckout }: LandingPageProps) {
  const [todayDate, setTodayDate] = useState(getTodayFormatted);
  const [selectedLesson, setSelectedLesson] = useState<LessonPreview | null>(null);
  const [upgradeModalOpen, setUpgradeModalOpen] = useState(false);
  const [legalModal, setLegalModal] = useState<'terms' | 'privacy' | null>(null);
  const [showSocialPopup, setShowSocialPopup] = useState(false);

  // Progressive carousel loading & offscreen animation pause
  const previasRef = useRef<HTMLElement>(null);
  const heroFloatRef = useRef<HTMLDivElement>(null);
  const heroCtaRef = useRef<HTMLButtonElement>(null);
  const [previasInView, setPreviasInView] = useState(false);
  const [carouselStage, setCarouselStage] = useState<0 | 1 | 2>(0);

  const hasShownExitUpgrade = useRef(false);

  useEffect(() => {
    const id = window.setInterval(() => setTodayDate(getTodayFormatted()), 60000);
    return () => window.clearInterval(id);
  }, []);

  // Preload below-the-fold sections right after first paint, without blocking LCP
  useEffect(() => {
    const startPrefetch = () => {
      void loadBelowFold();
    };
    const w = window as unknown as {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    let idleId: number | undefined;
    let timerId: number | undefined;

    if (typeof w.requestIdleCallback === 'function') {
      idleId = w.requestIdleCallback(startPrefetch, { timeout: 350 });
    } else {
      timerId = window.setTimeout(startPrefetch, 40);
    }

    // Purchase notification first appears at 3-4s; defer chunk fetch until 2.4s
    const socialTimer = window.setTimeout(() => setShowSocialPopup(true), 2400);

    return () => {
      if (idleId !== undefined && w.cancelIdleCallback) w.cancelIdleCallback(idleId);
      if (timerId !== undefined) window.clearTimeout(timerId);
      window.clearTimeout(socialTimer);
    };
  }, []);

  // Pause Hero animations when scrolled out of viewport & progressively load #previas carousel
  useEffect(() => {
    if (!('IntersectionObserver' in window)) {
      setPreviasInView(true);
      setCarouselStage(2);
      return;
    }

    const animObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle('anim-paused', !entry.isIntersecting);
        });
      },
      { rootMargin: '100px 0px' }
    );

    if (heroFloatRef.current) animObserver.observe(heroFloatRef.current);
    if (heroCtaRef.current) animObserver.observe(heroCtaRef.current);

    let batchTimer: number | undefined;
    const previasObserver = new IntersectionObserver(
      ([entry]) => {
        setPreviasInView(entry.isIntersecting);
        if (entry.isIntersecting) {
          setCarouselStage((prev) => (prev < 1 ? 1 : prev));
          if (!batchTimer) {
            batchTimer = window.setTimeout(() => setCarouselStage(2), 240);
          }
        }
      },
      { rootMargin: '240px 0px' }
    );

    if (previasRef.current) {
      previasObserver.observe(previasRef.current);
    }

    return () => {
      animObserver.disconnect();
      previasObserver.disconnect();
      if (batchTimer) window.clearTimeout(batchTimer);
    };
  }, []);

  useEffect(() => {
    if (hasShownExitUpgrade.current) return;

    const triggerUpgradeModal = () => {
      if (hasShownExitUpgrade.current || selectedLesson || legalModal) return;
      hasShownExitUpgrade.current = true;
      setUpgradeModalOpen(true);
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

    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [selectedLesson, legalModal]);

  const scrollToSection = useCallback((id: string) => {
    const existing = document.getElementById(id);
    if (existing) {
      existing.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    void loadBelowFold().then(() => {
      let attempts = 0;
      const tryScroll = () => {
        const target = document.getElementById(id);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else if (attempts < 20) {
          attempts += 1;
          requestAnimationFrame(tryScroll);
        }
      };
      requestAnimationFrame(tryScroll);
    });
  }, []);

  const handleOpenPreview = useCallback(async (item: CarouselPreviewItem) => {
    const { LESSON_PREVIEWS } = await import('../data/lessonsData');
    const full = LESSON_PREVIEWS.find((l) => l.id === item.id) || LESSON_PREVIEWS[0];
    setSelectedLesson(full);
  }, []);

  const heroHeadlineParts = HERO_DATA.headline.split('GUIA ELETRICISTA PRO');

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0B0F14]">
      {/* Top Offer Bar */}
      <div className="bg-[#F5B800] text-[#0B0F14] border-b border-[#B47B00]/45 text-center font-bold tracking-wider text-xs sm:text-[15px] py-2.5 px-4 relative z-40 shadow-sm">
        <span className="inline-flex items-center gap-1.5 flex-wrap justify-center">
          <Zap className="w-3.5 h-3.5 text-white shrink-0 drop-shadow-[0_1px_2px_rgba(11,15,20,0.45)]" />
          <span className="text-[#0B0F14]">{HERO_DATA.offerBarText}</span>
          <strong className="bg-[#0B0F14] text-[#FACC15] px-2 py-0.5 rounded-md font-extrabold tabular-nums">
            {todayDate}
          </strong>
        </span>
      </div>

      {/* BLOCO 01 — HEADLINE PRINCIPAL (Primeira dobra 100% imediata, sem bloqueio de animação) */}
      <header className="bg-gradient-to-b from-white via-[#F5F8FC] to-[#E6EEF9] pt-10 sm:pt-12 pb-14 sm:pb-16 overflow-hidden">
        <div className="max-w-[900px] mx-auto px-5 flex flex-col items-center text-center">
          <h1 className="text-[32px] sm:text-[46px] lg:text-[54px] font-bold leading-[1.08] mt-1 mb-4 max-w-[20ch] text-balance text-[#0B0F14]">
            {HERO_DATA.titleBrandStart}
            <span className="inline-block bg-[#FACC15] text-[#0B0F14] px-2.5 py-0.5 rounded-lg">
              {HERO_DATA.titleBrandHighlight}
            </span>
          </h1>

          <p className="text-[18px] sm:text-[23px] font-semibold text-[#374151]/75 max-w-[44ch] mx-auto mb-7 leading-snug text-balance">
            {heroHeadlineParts[0]}
            <span className="inline-block bg-[#FACC15] text-[#0B0F14] px-2 py-0.5 rounded-md font-bold">
              GUIA ELETRICISTA PRO
            </span>
            {heroHeadlineParts[1]}
          </p>

          <div className="w-full max-w-[540px] mx-auto mb-8">
            <div ref={heroFloatRef} className="animate-floaty">
              <SafeImage
                src={HERO_IMAGES.heroMockupMobile}
                srcSet={HERO_IMAGES.heroMockupSrcSet}
                sizes="(max-width: 640px) 92vw, 540px"
                alt="Guia Avançado do Eletricista PRO + 180 fichas visuais"
                width={763}
                height={775}
                fetchPriority="high"
                loading="eager"
                decoding="sync"
                className="w-full h-auto mx-auto object-contain drop-shadow-[0_18px_26px_rgba(11,15,20,0.22)]"
              />
            </div>
          </div>

          <div className="w-full max-w-[740px] mx-auto">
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
              ref={heroCtaRef}
              type="button"
              onClick={() => scrollToSection('oferta')}
              className="w-full sm:w-auto sm:min-w-[420px] inline-flex items-center justify-center gap-2 sm:gap-3 py-4 px-5 sm:py-5 sm:px-9 rounded-[14px] bg-[#F5B800] hover:bg-[#E5A800] text-[#0B0F14] font-bold text-[15px] sm:text-[20px] leading-snug text-center btn-cta-pulse transition-all cursor-pointer touch-manipulation"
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
                      decoding="async"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                ))}
              </div>
              <p className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#0B0F14] leading-snug text-balance">
                <span
                  className="w-2.5 h-2.5 rounded-full bg-[#789650] inline-block shrink-0 online-dot-slow"
                  aria-hidden="true"
                />
                <span>{HERO_DATA.socialProof}</span>
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* BLOCO 02 — APRESENTAÇÃO DO MATERIAL */}
      <section ref={previasRef} className="bg-[#162D59] py-16 sm:py-20 overflow-hidden" id="previas">
        <div className="max-w-[1160px] mx-auto px-5">
          <div className="text-center max-w-[780px] mx-auto mb-10">
            <h2 className="text-[26px] sm:text-[40px] font-semibold leading-[1.1] !text-white text-balance">
              Veja por dentro o material que vai transformar sua forma de estudar elétrica.
            </h2>
            <p className="text-sm sm:text-base text-[#DBEAFE] mt-3">
              São 180 fichas visuais que organizam o conhecimento técnico em explicações claras, objetivas e ilustradas. Clique em qualquer ficha abaixo para ampliar.
            </p>
          </div>
        </div>

        <div
          className={`marquee-wrap marquee-mask overflow-hidden ${
            previasInView ? '' : 'anim-paused'
          }`}
        >
          <div className="marquee-track py-2">
            {[...LESSON_CAROUSEL_ITEMS, ...LESSON_CAROUSEL_ITEMS].map((lesson, idx) => {
              const isClone = idx >= LESSON_CAROUSEL_ITEMS.length;
              const shouldLoad =
                carouselStage === 2 || (carouselStage === 1 && !isClone && idx < 4);
              return (
                <button
                  key={`${lesson.id}-${idx}`}
                  type="button"
                  onClick={() => void handleOpenPreview(lesson)}
                  aria-label={isClone ? undefined : `${lesson.number}: ${lesson.title}`}
                  aria-hidden={isClone || undefined}
                  tabIndex={isClone ? -1 : 0}
                  className="group shrink-0 w-[240px] sm:w-[290px] bg-white rounded-[20px] shadow-[0_16px_36px_-14px_rgba(7,12,24,0.45)] border border-white/20 overflow-hidden transition-transform duration-200 hover:-translate-y-1.5 cursor-pointer touch-manipulation"
                >
                  <div className="aspect-[470/800] relative overflow-hidden bg-[#112447]">
                    {shouldLoad ? (
                      <SafeImage
                        src={lesson.thumbSrc}
                        srcSet={lesson.thumbSrcSet}
                        sizes="(max-width: 640px) 240px, 290px"
                        alt={isClone ? '' : `${lesson.number}: ${lesson.title}`}
                        width={470}
                        height={800}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover object-center"
                      />
                    ) : (
                      <div className="w-full h-full bg-[#112447]" aria-hidden="true" />
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <p className="text-center text-base sm:text-xl font-bold text-white mt-8 px-5">
          Menos informações espalhadas. <span className="text-[#FACC15]">Mais conhecimento organizado.</span>
        </p>
      </section>

      <Suspense fallback={<div className="min-h-[400px] bg-white" aria-hidden="true" />}>
        <LandingBelowFold
          onScrollToSection={scrollToSection}
          onOpenLegal={setLegalModal}
        />
      </Suspense>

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

        {showSocialPopup && <PurchaseNotificationPopup />}
      </Suspense>
    </div>
  );
}
