import React, { useEffect } from 'react';
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Lock,
  Sparkles,
  Tag,
  X,
  Zap,
} from 'lucide-react';
import { IMAGES, LessonPreview } from '../data/lessonsData';
import { SafeImage } from './VisualAssets';

interface LessonPreviewModalProps {
  lesson: LessonPreview | null;
  onClose: () => void;
  onGoToOffer: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  currentIndex?: number;
  totalCount?: number;
}

export function LessonPreviewModal({
  lesson,
  onClose,
  onGoToOffer,
  onPrev,
  onNext,
  currentIndex = 0,
  totalCount = 12,
}: LessonPreviewModalProps) {
  useEffect(() => {
    if (!lesson) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && onPrev) onPrev();
      if (e.key === 'ArrowRight' && onNext) onNext();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lesson, onClose, onPrev, onNext]);

  if (!lesson) return null;

  const positionLabel = `${String(currentIndex + 1).padStart(2, '0')}/${String(
    totalCount
  ).padStart(2, '0')}`;

  return (
    <div
      className="fixed inset-0 z-[1100] flex items-center justify-center p-3 sm:p-4 bg-[#0B0F14]/85 backdrop-blur-sm overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="lesson-modal-title"
    >
      <div
        className="relative w-full max-w-3xl bg-white rounded-[24px] border-2 border-[#1E40AF]/45 shadow-2xl overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar prévia da ficha"
          className="absolute top-3 right-3 sm:top-4 sm:right-4 z-10 w-11 h-11 rounded-full bg-[#0B0F14]/10 hover:bg-[#0B0F14] text-[#0B0F14] hover:text-white grid place-items-center transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid md:grid-cols-[1fr_1.05fr] items-stretch">
          <div className="bg-[#EEF3FA] p-4 sm:p-6 flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-[#1E40AF]/25">
            <div className="w-full max-w-[270px] sm:max-w-[300px] aspect-[470/800] rounded-2xl overflow-hidden shadow-lg border border-[#0B0F14]/10 bg-white">
              <SafeImage
                src={lesson.image}
                alt={`${lesson.number}: ${lesson.title}`}
                fallbackTitle={`${lesson.number} — ${lesson.title}`}
                width={469}
                height={800}
                loading="eager"
                className="w-full h-full object-contain object-center"
              />
            </div>

            {onPrev && onNext && (
              <div className="mt-3 flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={onPrev}
                  aria-label="Ficha anterior"
                  className="w-11 h-11 rounded-full bg-white text-[#0B0F14] hover:bg-[#FACC15] border border-[#1E40AF]/25 shadow-sm grid place-items-center transition-colors cursor-pointer touch-manipulation"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <span className="text-sm font-bold text-[#162D59] tabular-nums min-w-[4ch] text-center">
                  {positionLabel}
                </span>
                <button
                  type="button"
                  onClick={onNext}
                  aria-label="Próxima ficha"
                  className="w-11 h-11 rounded-full bg-white text-[#0B0F14] hover:bg-[#FACC15] border border-[#1E40AF]/25 shadow-sm grid place-items-center transition-colors cursor-pointer touch-manipulation"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            )}

            <p className="mt-2.5 text-xs font-medium text-[#475569] text-center">
              Formato folha A4 · Alta definição para celular, tablet ou impressão
            </p>
          </div>

          <div className="p-5 sm:p-7 flex flex-col justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1E40AF] pr-10">
                <span>{lesson.number}</span>
                <span aria-hidden="true">·</span>
                <span>{lesson.reference}</span>
              </div>
              <h3
                id="lesson-modal-title"
                className="text-xl sm:text-2xl font-bold text-[#0B0F14] mt-1 leading-tight"
              >
                {lesson.title}
              </h3>

              <div className="mt-4 space-y-3 text-sm sm:text-base text-[#0B0F14]">
                <div className="p-3.5 rounded-xl bg-[#EEF3FA] border border-[#1E40AF]/25">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#162D59] mb-1">
                    Situação técnica
                  </p>
                  <p className="text-sm leading-relaxed">{lesson.situation}</p>
                </div>

                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#0B0F14] mb-0.5">
                    Conceito central
                  </p>
                  <p className="text-sm text-[#475569] leading-relaxed">{lesson.principle}</p>
                </div>

                <div className="grid sm:grid-cols-2 gap-3">
                  <div className="p-3 rounded-xl bg-[#EEF3FA]/80 border border-[#1E40AF]/25">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#162D59] mb-1">
                      Compreensão visual
                    </p>
                    <p className="text-xs sm:text-[13px] leading-relaxed text-[#0B0F14]">
                      {lesson.jesusStep}
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-[#FACC15]/15 border border-[#F5B800]/50">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#0B0F14] mb-1">
                      Ponto de atenção
                    </p>
                    <p className="text-xs sm:text-[13px] leading-relaxed text-[#0B0F14]">
                      {lesson.commonMistake}
                    </p>
                  </div>
                </div>

                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#0B0F14] mb-0.5">
                    Revisão prática na ficha
                  </p>
                  <p className="text-sm text-[#0B0F14] font-medium leading-relaxed">
                    {lesson.dailyAction}
                  </p>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                onClose();
                onGoToOffer();
              }}
              className="w-full min-h-[54px] inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-[#F5B800] hover:bg-[#E5A800] text-[#0B0F14] font-bold text-[15px] sm:text-base leading-snug text-center shadow-[0_10px_24px_-8px_rgba(245,184,0,0.45)] transition-all cursor-pointer touch-manipulation"
            >
              <span>QUERO ACESSAR AS 180 FICHAS</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface UpgradeModalProps {
  open: boolean;
  onClose: () => void;
  onAcceptDiscount: () => void;
  onKeepOriginal: () => void;
}

export function UpgradeModal({
  open,
  onClose,
  onAcceptDiscount,
  onKeepOriginal,
}: UpgradeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[1200] grid place-items-center p-4 sm:p-6 bg-[#0B0F14]/80 backdrop-blur-md overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="upgrade-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[720px] my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="hidden sm:block bg-[#DC2626] border border-white/25 rounded-[18px] px-5 py-3.5 text-center shadow-lg text-white">
          <strong className="block text-lg sm:text-xl font-bold text-white">
            Espere! Antes de sair, desbloqueie uma condição especial
          </strong>
          <span className="text-sm text-white/95">
            Leve o Pacote Completo Eletricista PRO com{' '}
            <b className="text-white underline decoration-white/60 underline-offset-2">
              29% de desconto imediato no checkout
            </b>
            .
          </span>
        </div>

        <div className="relative mt-0 sm:mt-3 bg-white rounded-[24px] sm:rounded-[28px] border-2 border-[#F5B800] shadow-2xl p-5 sm:p-8 overflow-hidden">
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar oferta especial"
            className="absolute top-3.5 right-3.5 sm:top-4 sm:right-4 z-10 w-9 h-9 rounded-full bg-[#0B0F14]/10 hover:bg-[#0B0F14]/20 text-[#0B0F14] grid place-items-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex flex-wrap items-center justify-between gap-2 pr-10 mb-2.5 sm:mb-3">
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#1E40AF]">
              Condição exclusiva de permanência
            </span>
            <span className="bg-[#627D3F] text-white text-[11px] sm:text-xs font-bold uppercase tracking-wider px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full shadow-sm whitespace-nowrap">
              Cupom PRO29 aplicado
            </span>
          </div>

          <h3
            id="upgrade-modal-title"
            className="text-xl sm:text-3xl font-bold text-[#0B0F14] leading-tight mb-1.5 sm:mb-2"
          >
            Pacote Completo Eletricista PRO + 4 Bônus
          </h3>
          <p className="text-[13px] sm:text-base text-[#475569] leading-snug mb-4 sm:mb-5">
            Garanta as 180 fichas visuais e os 4 materiais complementares com 29% de desconto adicional nesta sessão.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-[1.2fr_0.85fr] gap-4 sm:gap-5 items-center">
            <div>
              <ul className="space-y-2 sm:space-y-2.5 text-[13px] sm:text-sm font-semibold text-[#0B0F14]">
                {[
                  'Guia Avançado do Eletricista PRO (180 Fichas Visuais)',
                  'Bônus #01: Guia de Simbologia Elétrica',
                  'Bônus #02: Manual Visual de Componentes Elétricos',
                  'Bônus #03: Guia de Segurança e Erros Comuns',
                  'Bônus #04: Caderno de Revisão do Eletricista PRO',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-0.5 w-5 h-5 rounded-full bg-[#688246] text-white grid place-items-center shrink-0">
                      <Check className="w-3 h-3" strokeWidth={3} />
                    </span>
                    <span className="leading-snug">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-3 sm:mt-3.5 px-3 py-2 sm:py-2.5 rounded-xl bg-[#EEF3FA] border border-[#1E40AF]/30 text-[#162D59] text-[11.5px] sm:text-xs font-bold text-center">
                Material digital para celular/PC/impressão + Garantia de 7 dias
              </div>
            </div>

            <div className="relative overflow-hidden bg-[#0B0F14] text-white rounded-2xl p-4 sm:p-5 text-center shadow-lg border border-[#FACC15]/40">
              <img
                src={IMAGES.heroMockupMobile}
                alt=""
                aria-hidden="true"
                width={480}
                height={488}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover scale-110 blur-[4px] opacity-40 pointer-events-none select-none"
              />
              <div
                className="absolute inset-0 bg-[#0B0F14]/55 pointer-events-none"
                aria-hidden="true"
              />
              <div className="relative z-[1]">
                <small className="block text-white/90 font-semibold text-xs mb-1">
                  De <s>R$ 97,00</s> / R$ 27,90 por apenas:
                </small>
                <span className="block text-[#FACC15] font-extrabold text-4xl sm:text-5xl leading-none tabular-nums my-1.5 sm:my-2 drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]">
                  R$19,90
                </span>
                <span className="block text-white/90 text-xs mt-1.5 sm:mt-2">
                  Pagamento único · Sem mensalidades
                </span>
              </div>
            </div>
          </div>

          <div className="grid gap-2.5 mt-4 sm:mt-6">
            <button
              type="button"
              onClick={onAcceptDiscount}
              className="w-full py-4 px-4 sm:py-5 sm:px-8 rounded-[16px] bg-[#F5B800] hover:bg-[#E5A800] text-[#0B0F14] font-bold text-[13.5px] sm:text-xl leading-tight text-center shadow-[0_6px_0_0_#B47B00,0_14px_28px_-8px_rgba(180,123,0,0.5)] active:translate-y-[3px] active:shadow-[0_3px_0_0_#B47B00,0_8px_16px_-6px_rgba(180,123,0,0.45)] transition-all flex items-center justify-center gap-2 sm:gap-2.5 cursor-pointer touch-manipulation"
            >
              <span>RESGATAR 29% OFF E GARANTIR MEU GUIA PRO</span>
              <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" />
            </button>
            <button
              type="button"
              onClick={onKeepOriginal}
              className="w-full py-3 px-4 rounded-xl border border-[#0B0F14]/20 bg-[#EEF3FA]/70 hover:bg-[#EEF3FA] text-[#475569] hover:text-[#0B0F14] font-semibold text-xs sm:text-sm transition-colors cursor-pointer"
            >
              Continuar vendo a página sem desconto
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface CouponPopupModalProps {
  open: boolean;
  onClose: () => void;
  onApplyCoupon: () => void;
}

export function CouponPopupModal({
  open,
  onClose,
  onApplyCoupon,
}: CouponPopupModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[1300] grid place-items-center p-4 bg-[#0B0F14]/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="coupon-popup-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[460px] bg-white rounded-[24px] overflow-hidden shadow-2xl border border-[#1E40AF]/35"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-gradient-to-r from-[#0B0F14] to-[#162D59] px-6 py-5 text-white text-center relative">
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar cupom"
            className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 text-white grid place-items-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
          <div className="w-12 h-12 rounded-2xl bg-white/15 mx-auto mb-3 grid place-items-center">
            <Tag className="w-6 h-6 text-[#FACC15]" />
          </div>
          <h3 id="coupon-popup-title" className="text-2xl font-bold !text-white">
            Cupom exclusivo!
          </h3>
          <p className="text-sm text-white/90 mt-1">
            Não feche essa tela. Você ganhou 29% OFF para garantir seu Guia Eletricista PRO agora.
          </p>
        </div>

        <div className="p-6 text-center space-y-4">
          <div className="p-4 rounded-2xl bg-[#EEF3FA] border-2 border-dashed border-[#1E40AF]">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#162D59]">
              Código do cupom liberado
            </p>
            <p className="text-2xl font-extrabold text-[#0B0F14] tracking-widest mt-1 tabular-nums">
              PRO29
            </p>
            <p className="text-sm text-[#475569] mt-1">
              De <s>R$ 27,90</s> por apenas{' '}
              <strong className="text-[#1E40AF] text-base">R$ 19,90</strong>
            </p>
          </div>

          <button
            type="button"
            onClick={onApplyCoupon}
            className="w-full py-3.5 px-4 sm:px-5 rounded-xl bg-[#F5B800] hover:bg-[#E5A800] text-[#0B0F14] font-bold text-[14px] sm:text-base leading-snug text-center shadow-[0_10px_20px_-5px_rgba(245,184,0,0.45)] transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <Sparkles className="w-4 h-4 shrink-0" />
            <span>APLICAR CUPOM DE 29% AGORA</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="text-xs font-medium text-[#475569] hover:text-[#0B0F14] underline cursor-pointer"
          >
            Continuar sem o cupom
          </button>
        </div>
      </div>
    </div>
  );
}

interface LegalModalProps {
  type: 'terms' | 'privacy' | null;
  onClose: () => void;
}

export function LegalModal({ type, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!type) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [type, onClose]);

  if (!type) return null;

  const isTerms = type === 'terms';

  return (
    <div
      className="fixed inset-0 z-[1300] grid place-items-center p-4 bg-[#0B0F14]/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-white rounded-2xl border border-[#1E40AF]/35 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 bg-[#0B0F14] text-white">
          <div className="flex items-center gap-2.5">
            {isTerms ? (
              <Zap className="w-5 h-5 text-[#FACC15]" />
            ) : (
              <Lock className="w-5 h-5 text-[#60A5FA]" />
            )}
            <h3 id="legal-modal-title" className="text-lg font-semibold !text-white">
              {isTerms ? 'Termos de Uso' : 'Política de Privacidade'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar janela"
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 grid place-items-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 max-h-[68vh] overflow-y-auto space-y-4 text-sm text-[#0B0F14] leading-relaxed">
          {isTerms ? (
            <>
              <p>
                <strong>1. Material Educacional Complementar:</strong> O Guia Avançado do
                Eletricista PRO é um material digital didático complementar destinado ao estudo
                de conceitos e sistemas elétricos residenciais e industriais. Não substitui
                formação profissional, habilitação, supervisão adequada ou normas técnicas de
                segurança vigentes.
              </p>
              <p>
                <strong>2. Licença de Uso Pessoal:</strong> Ao adquirir o pacote digital, o
                usuário recebe licença pessoal e intransferível para leitura em dispositivos
                eletrônicos e impressão de suas fichas para estudo próprio.
              </p>
              <p>
                <strong>3. Garantia de 7 Dias:</strong> O comprador tem o prazo de 7 (sete)
                dias corridos a partir da confirmação da compra para solicitar reembolso caso o
                material não corresponda às expectativas, entrando em contato pelo e-mail
                suporte@eletricistapro.com.br.
              </p>
            </>
          ) : (
            <>
              <p>
                <strong>1. Coleta de Dados:</strong> Coletamos apenas os dados estritamente
                necessários para processamento do pagamento e envio das instruções de acesso ao
                material digital.
              </p>
              <p>
                <strong>2. Segurança e Criptografia:</strong> As informações financeiras são
                processadas em ambiente criptografado SSL 256-bit e nunca são armazenadas em
                texto aberto em nossos servidores.
              </p>
              <p>
                <strong>3. Contato e LGPD:</strong> Em conformidade com a Lei Geral de Proteção
                de Dados (Lei nº 13.709/2018), você pode solicitar atualização ou exclusão dos
                seus dados cadastrais pelo e-mail suporte@eletricistapro.com.br.
              </p>
            </>
          )}
        </div>

        <div className="px-6 py-4 bg-[#EEF3FA] border-t border-[#1E40AF]/25 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-[#0B0F14] text-white text-sm font-semibold hover:bg-[#1E293B] transition-colors cursor-pointer"
          >
            Entendi
          </button>
        </div>
      </div>
    </div>
  );
}
