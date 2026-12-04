import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  CreditCard,
  Download,
  Flame,
  Lock,
  QrCode,
  ShieldCheck,
  Sparkles,
  Tag,
} from 'lucide-react';
import { BONUSES, IMAGES, LESSON_PREVIEWS, OFFER_DATA, ORDER_BUMP_DATA } from '../data/lessonsData';
import { CouponPopupModal } from './Modals';
import { SafeImage } from './VisualAssets';

interface CheckoutPageProps {
  initialCoupon?: string | null;
  onBackToLanding: () => void;
}

type PaymentMethod = 'pix' | 'credit_card';
type CheckoutStage = 'form' | 'pix_waiting' | 'approved';

function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function maskPhone(val: string): string {
  const digits = val.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 2) return digits;
  if (digits.length <= 7) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

function maskCPF(val: string): string {
  const digits = val.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 3) return digits;
  if (digits.length <= 6) return `${digits.slice(0, 3)}.${digits.slice(3)}`;
  if (digits.length <= 9) return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6)}`;
  return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6, 9)}-${digits.slice(9)}`;
}

function maskCardNumber(val: string): string {
  const digits = val.replace(/\D/g, '').slice(0, 16);
  return digits.replace(/(.{4})/g, '$1 ').trim();
}

function maskExpiry(val: string): string {
  const digits = val.replace(/\D/g, '').slice(0, 4);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}

export function CheckoutPage({ initialCoupon = null, onBackToLanding }: CheckoutPageProps) {
  const [secondsLeft, setSecondsLeft] = useState(15 * 60);
  const [method, setMethod] = useState<PaymentMethod>('pix');
  const [orderBumpSelected, setOrderBumpSelected] = useState(false);
  const [showBumpDetails, setShowBumpDetails] = useState(false);

  const [couponOpen, setCouponOpen] = useState(Boolean(initialCoupon));
  const [couponInput, setCouponInput] = useState(initialCoupon || '');
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(initialCoupon);
  const [couponMessage, setCouponMessage] = useState<string | null>(
    initialCoupon ? 'Cupom de 29% OFF aplicado!' : null
  );

  const [couponPopupOpen, setCouponPopupOpen] = useState(false);
  const [hasShownExitCoupon, setHasShownExitCoupon] = useState(Boolean(initialCoupon));

  // Form fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [confirmEmail, setConfirmEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [cpf, setCpf] = useState('');

  // Card fields
  const [cardNumber, setCardNumber] = useState('');
  const [cardHolder, setCardHolder] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [installments, setInstallments] = useState(1);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [stage, setStage] = useState<CheckoutStage>('form');
  const [pixCopied, setPixCopied] = useState(false);
  const [pixSeconds, setPixSeconds] = useState(10 * 60);
  const [orderId] = useState(() => `GRN-${Math.floor(100000 + Math.random() * 899999)}`);

  // Countdown timer
  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (stage !== 'pix_waiting') return;
    const timer = setInterval(() => {
      setPixSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [stage]);

  // Exit intent coupon popup inside checkout (only after 10s dwell + mouse exit)
  useEffect(() => {
    if (hasShownExitCoupon || stage !== 'form') return;
    const enteredAt = Date.now();
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 4 && Date.now() - enteredAt > 10000) {
        setCouponPopupOpen(true);
        setHasShownExitCoupon(true);
      }
    };
    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, [hasShownExitCoupon, stage]);

  const basePrice = OFFER_DATA.priceNow;
  const bumpPrice = orderBumpSelected ? ORDER_BUMP_DATA.price : 0;
  const discountRate = appliedCoupon ? (basePrice - 19.9) / basePrice : 0;
  const discountAmount = Number(((basePrice + bumpPrice) * discountRate).toFixed(2));
  const totalAmount = Number((basePrice + bumpPrice - discountAmount).toFixed(2));

  const installmentOptions = useMemo(() => {
    return [1, 2, 3, 4, 5].map((count) => {
      const factor = count === 1 ? 1 : 1 + (count - 1) * 0.011;
      const perInstallment = (totalAmount * factor) / count;
      return {
        count,
        label:
          count === 1
            ? `1x de ${formatBRL(totalAmount)} (à vista)`
            : `${count}x de ${formatBRL(perInstallment)}`,
      };
    });
  }, [totalAmount]);

  const timerDisplay = useMemo(() => {
    const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
    const secs = String(secondsLeft % 60).padStart(2, '0');
    return `${mins}:${secs}`;
  }, [secondsLeft]);

  const pixTimerDisplay = useMemo(() => {
    const mins = String(Math.floor(pixSeconds / 60)).padStart(2, '0');
    const secs = String(pixSeconds % 60).padStart(2, '0');
    return `${mins}:${secs}`;
  }, [pixSeconds]);

  const pixCodeString = useMemo(() => {
    const cents = Math.round(totalAmount * 100)
      .toString()
      .padStart(4, '0');
    return `00020126580014BR.GOV.BCB.PIX0136suporte@eletricistapro.com.br5204000053039865406${totalAmount.toFixed(2)}5802BR5925ELETRICISTA PRO DIGITAL6009SAO PAULO62160512${orderId}${cents}6304A9F2`;
  }, [totalAmount, orderId]);

  const handleApplyCouponCode = (rawCode?: string) => {
    const code = (rawCode ?? couponInput).trim().toUpperCase();
    if (!code) {
      setCouponMessage('Digite um código de cupom válido (ex: PRO29).');
      return;
    }
    if (
      code === 'PRO29' ||
      code === 'PRO15' ||
      code === 'BOPEN15' ||
      code === 'DESCONTO15' ||
      code === 'DESCONTO29'
    ) {
      setAppliedCoupon(code);
      setCouponInput(code);
      setCouponMessage(`Cupom ${code} aplicado! Você ganhou 29% de desconto.`);
    } else {
      setCouponMessage('Cupom inválido. Tente usar o cupom PRO29.');
    }
  };

  const handleAttemptBack = () => {
    if (!hasShownExitCoupon && !appliedCoupon && stage === 'form') {
      setHasShownExitCoupon(true);
      setCouponPopupOpen(true);
      return;
    }
    onBackToLanding();
  };

  const validate = (): boolean => {
    const nextErrors: Record<string, string> = {};
    if (name.trim().length < 3) nextErrors.name = 'Informe seu nome completo.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Informe um e-mail válido para receber o acesso.';
    }
    if (confirmEmail.trim().toLowerCase() !== email.trim().toLowerCase()) {
      nextErrors.confirmEmail = 'Os e-mails informados não conferem.';
    }
    if (phone.replace(/\D/g, '').length < 10) {
      nextErrors.phone = 'Informe um WhatsApp válido com DDD.';
    }
    if (cpf.replace(/\D/g, '').length < 11) {
      nextErrors.cpf = 'Informe um CPF válido (11 dígitos).';
    }

    if (method === 'credit_card') {
      if (cardNumber.replace(/\D/g, '').length < 13) {
        nextErrors.cardNumber = 'Número do cartão incompleto.';
      }
      if (cardHolder.trim().length < 3) {
        nextErrors.cardHolder = 'Informe o nome impresso no cartão.';
      }
      if (cardExpiry.replace(/\D/g, '').length < 4) {
        nextErrors.cardExpiry = 'Validade inválida (MM/AA).';
      }
      if (cardCvv.replace(/\D/g, '').length < 3) {
        nextErrors.cardCvv = 'CVV inválido.';
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      if (method === 'pix') {
        setStage('pix_waiting');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        setStage('approved');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 900);
  };

  const copyPixCode = async () => {
    try {
      await navigator.clipboard.writeText(pixCodeString);
      setPixCopied(true);
      setTimeout(() => setPixCopied(false), 3000);
    } catch {
      setPixCopied(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#F0F2F5] text-[#14283F] flex flex-col">
      {/* Top urgency bar matching Greenn checkout */}
      <div className="bg-[#02233C] text-white px-4 py-2.5 text-center text-xs sm:text-sm font-medium border-b border-[#627D3F]/40">
        <div className="max-w-[1060px] mx-auto flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          <span className="font-semibold text-[#FAEDD6]">
            Oferta por tempo limitado! Aproveite agora
          </span>
          <span className="inline-flex items-center gap-1.5 bg-[#627D3F] text-white font-bold px-2.5 py-0.5 rounded-md tabular-nums">
            {timerDisplay}
          </span>
        </div>
      </div>

      {/* Checkout Header */}
      <header className="bg-white border-b border-slate-200 px-4 py-3.5">
        <div className="max-w-[1060px] mx-auto flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={handleAttemptBack}
            className="inline-flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm font-semibold text-[#02233C] hover:text-[#627D3F] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" />
            <span>Voltar para a página</span>
          </button>

          <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#4E6431]">
            <Lock className="w-4 h-4 shrink-0" />
            <span className="whitespace-nowrap">Ambiente 100% Seguro</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-[1060px] mx-auto px-4 py-6 sm:py-10">
        {stage === 'approved' ? (
          <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden">
            <div className="bg-gradient-to-br from-[#02233C] to-[#627D3F] p-8 text-center text-white">
              <div className="w-16 h-16 rounded-full bg-white/15 mx-auto mb-4 grid place-items-center">
                <CheckCircle2 className="w-10 h-10 text-white" />
              </div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#FAEDD6]">
                Pedido {orderId} confirmado
              </p>
              <h1 className="text-2xl sm:text-3xl font-bold !text-white mt-1">
                Compra aprovada com sucesso!
              </h1>
              <p className="text-sm text-white/90 mt-2 max-w-md mx-auto">
                Enviamos o link de acesso e o recibo para{' '}
                <strong className="underline">{email || 'seu e-mail cadastrado'}</strong>.
              </p>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div className="p-4 rounded-xl bg-[#F3F6EE] border border-[#627D3F]/30 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-[#4E6431] uppercase tracking-wider">
                    Valor total pago ({method === 'pix' ? 'Pix' : `${installments}x no Cartão`})
                  </p>
                  <p className="text-2xl font-extrabold text-[#02233C] tabular-nums">
                    {formatBRL(totalAmount)}
                  </p>
                </div>
                <span className="px-3 py-1 rounded-md bg-[#627D3F] text-white text-xs font-bold">
                  Acesso Liberado
                </span>
              </div>

              <div>
                <h2 className="text-base font-bold text-[#02233C] mb-3">
                  Seus materiais disponíveis para acesso imediato
                </h2>
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-3 p-3.5 rounded-xl border border-slate-200 bg-slate-50">
                    <div className="flex items-center gap-3 min-w-0">
                      <BookOpen className="w-5 h-5 text-[#627D3F] shrink-0" />
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-[#02233C] truncate">
                          Guia Avançado do Eletricista PRO (180 Fichas Visuais A4 + Versão Celular)
                        </p>
                        <p className="text-xs text-[#546478]">
                          18 instalações elétricas + 180 fichas ilustradas + 4 bônus inclusos
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        const blob = new Blob(
                          [
                            `GUIA AVANCADO DO ELETRICISTA PRO\nPedido: ${orderId}\nCliente: ${name}\n\nPrévias incluídas:\n` +
                              LESSON_PREVIEWS.map(
                                (l) => `- ${l.number}: ${l.title} (${l.reference})\n  Conceito: ${l.principle}\n  Revisão: ${l.dailyAction}`
                              ).join('\n\n'),
                          ],
                          { type: 'text/plain;charset=utf-8' }
                        );
                        const url = URL.createObjectURL(blob);
                        const a = document.createElement('a');
                        a.href = url;
                        a.download = 'guia-eletricista-pro-resumo.txt';
                        a.click();
                        URL.revokeObjectURL(url);
                      }}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#02233C] hover:bg-[#021529] text-white text-xs font-semibold shrink-0 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Baixar</span>
                    </button>
                  </div>

                  {BONUSES.map((b) => (
                    <div
                      key={b.num}
                      className="flex items-center justify-between gap-3 p-3 rounded-xl border border-slate-200"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-[#4E6431]">{b.num}</p>
                        <p className="text-sm font-semibold text-[#02233C] truncate">
                          {b.title}
                        </p>
                      </div>
                      <span className="text-xs font-semibold text-[#546478] shrink-0">
                        Incluído
                      </span>
                    </div>
                  ))}

                  {orderBumpSelected && (
                    <div className="flex items-center justify-between gap-3 p-3.5 rounded-xl border-2 border-[#627D3F]/40 bg-[#F3F6EE]">
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-[#4E6431]">
                          BÔNUS ADICIONADO NO CHECKOUT
                        </p>
                        <p className="text-sm font-bold text-[#02233C] truncate">
                          {ORDER_BUMP_DATA.title}
                        </p>
                      </div>
                      <span className="text-xs font-bold text-[#627D3F] shrink-0">
                        Liberado
                      </span>
                    </div>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={onBackToLanding}
                className="w-full py-3.5 px-6 rounded-xl bg-[#627D3F] hover:bg-[#4E6431] text-white font-bold text-sm transition-colors cursor-pointer"
              >
                Voltar à página inicial
              </button>
            </div>
          </div>
        ) : stage === 'pix_waiting' ? (
          <div className="max-w-xl mx-auto bg-white rounded-2xl shadow-lg border border-slate-200 p-6 sm:p-8 text-center space-y-6">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#4E6431] bg-[#F3F6EE] px-3 py-1 rounded-full">
                <QrCode className="w-3.5 h-3.5" />
                Pagamento via Pix gerado
              </span>
              <h1 className="text-2xl font-bold text-[#02233C] mt-3">
                Escaneie o QR Code ou copie o código Pix
              </h1>
              <p className="text-sm text-[#546478] mt-1">
                Valor a pagar:{' '}
                <strong className="text-[#02233C] tabular-nums">
                  {formatBRL(totalAmount)}
                </strong>{' '}
                · Expira em <strong className="tabular-nums">{pixTimerDisplay}</strong>
              </p>
            </div>

            {/* Clean Geometric Pix QR SVG */}
            <div className="w-52 h-52 mx-auto p-3 bg-white border-2 border-[#627D3F] rounded-2xl shadow-sm grid place-items-center">
              <svg viewBox="0 0 120 120" className="w-full h-full" aria-label="QR Code Pix">
                <rect width="120" height="120" fill="#ffffff" />
                {/* Corner markers */}
                <path d="M8 8h28v28H8zM14 14v16h16V14zM18 18h8v8h-8z" fill="#02233C" />
                <path d="M84 8h28v28H84zM90 14v16h16V14zM94 18h8v8h-8z" fill="#02233C" />
                <path d="M8 84h28v28H8zM14 90v16h16V90zM18 94h8v8h-8z" fill="#02233C" />
                {/* Data modules */}
                <path
                  d="M44 10h6v6h-6zM56 10h12v6H56zM44 22h12v6H44zM62 22h6v6h-6zM74 16h6v12h-6zM10 44h12v6H10zM28 44h6v12h-6zM40 40h18v6H40zM64 40h12v6H64zM84 44h10v6H84zM100 44h12v6h-12zM10 58h6v12h-6zM22 62h12v6H22zM44 52h10v16H44zM60 54h12v10H60zM78 56h14v6H78zM98 58h14v12H98zM14 74h18v6H14zM40 74h12v6H40zM58 70h10v14H58zM74 74h18v6H74zM98 76h8v10h-8zM44 88h14v6H44zM64 88h8v12h-8zM78 86h16v6H78zM100 92h12v6h-12zM44 102h12v10H44zM68 104h16v8H68zM90 102h20v10H90z"
                  fill="#02233C"
                />
                <circle cx="60" cy="60" r="8" fill="#627D3F" />
              </svg>
            </div>

            <div className="space-y-2 text-left">
              <label className="block text-xs font-bold uppercase tracking-wider text-[#546478]">
                Pix Copia e Cola
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  readOnly
                  value={pixCodeString}
                  className="flex-1 px-3 py-2.5 text-xs font-mono bg-slate-50 border border-slate-200 rounded-xl text-[#02233C] truncate"
                />
                <button
                  type="button"
                  onClick={copyPixCode}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#02233C] hover:bg-[#021529] text-white text-xs font-bold shrink-0 cursor-pointer"
                >
                  {pixCopied ? <Check className="w-4 h-4 text-[#627D3F]" /> : <Copy className="w-4 h-4" />}
                  <span>{pixCopied ? 'Copiado!' : 'Copiar'}</span>
                </button>
              </div>
            </div>

            <div className="pt-2 space-y-3">
              <button
                type="button"
                onClick={() => setStage('approved')}
                className="w-full py-3.5 px-4 sm:py-4 sm:px-6 rounded-xl bg-[#627D3F] hover:bg-[#4E6431] text-white font-bold text-[14px] sm:text-base leading-snug text-center shadow-lg transition-all cursor-pointer"
              >
                Já fiz o pagamento Pix — Liberar meu acesso
              </button>
              <button
                type="button"
                onClick={() => setStage('form')}
                className="text-xs font-semibold text-[#546478] hover:text-[#02233C] underline cursor-pointer"
              >
                Alterar forma de pagamento
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="grid lg:grid-cols-[1.45fr_0.95fr] gap-6 sm:gap-8 items-start"
          >
            {/* LEFT COLUMN: Customer + Payment + Order Bump */}
            <div className="space-y-6">
              {/* Step 1: Personal Info */}
              <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5 sm:p-7">
                <div className="flex items-center gap-3 pb-4 mb-5 border-b border-slate-100">
                  <span className="w-7 h-7 rounded-full bg-[#627D3F] text-white text-xs font-bold grid place-items-center shrink-0">
                    1
                  </span>
                  <div>
                    <h2 className="text-lg font-bold text-[#02233C]">Seus dados</h2>
                    <p className="text-xs text-[#546478]">
                      Você receberá o acesso imediato no e-mail informado abaixo.
                    </p>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label htmlFor="chk-name" className="block text-xs font-semibold text-[#02233C] mb-1.5">
                      Nome completo
                    </label>
                    <input
                      id="chk-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Digite seu nome completo"
                      className={`w-full px-3.5 py-2.5 rounded-xl border text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#627D3F]/30 focus:border-[#627D3F] ${
                        errors.name ? 'border-red-500' : 'border-slate-300'
                      }`}
                    />
                    {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name}</p>}
                  </div>

                  <div>
                    <label htmlFor="chk-email" className="block text-xs font-semibold text-[#02233C] mb-1.5">
                      E-mail
                    </label>
                    <input
                      id="chk-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="seuemail@exemplo.com"
                      className={`w-full px-3.5 py-2.5 rounded-xl border text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#627D3F]/30 focus:border-[#627D3F] ${
                        errors.email ? 'border-red-500' : 'border-slate-300'
                      }`}
                    />
                    {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email}</p>}
                  </div>

                  <div>
                    <label htmlFor="chk-email2" className="block text-xs font-semibold text-[#02233C] mb-1.5">
                      Confirmar e-mail
                    </label>
                    <input
                      id="chk-email2"
                      type="email"
                      value={confirmEmail}
                      onChange={(e) => setConfirmEmail(e.target.value)}
                      placeholder="Repita seu e-mail"
                      className={`w-full px-3.5 py-2.5 rounded-xl border text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#627D3F]/30 focus:border-[#627D3F] ${
                        errors.confirmEmail ? 'border-red-500' : 'border-slate-300'
                      }`}
                    />
                    {errors.confirmEmail && (
                      <p className="text-xs text-red-600 mt-1">{errors.confirmEmail}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="chk-phone" className="block text-xs font-semibold text-[#02233C] mb-1.5">
                      Celular (WhatsApp)
                    </label>
                    <input
                      id="chk-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(maskPhone(e.target.value))}
                      placeholder="(00) 00000-0000"
                      className={`w-full px-3.5 py-2.5 rounded-xl border text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#627D3F]/30 focus:border-[#627D3F] ${
                        errors.phone ? 'border-red-500' : 'border-slate-300'
                      }`}
                    />
                    {errors.phone && <p className="text-xs text-red-600 mt-1">{errors.phone}</p>}
                  </div>

                  <div>
                    <label htmlFor="chk-cpf" className="block text-xs font-semibold text-[#02233C] mb-1.5">
                      CPF
                    </label>
                    <input
                      id="chk-cpf"
                      type="text"
                      value={cpf}
                      onChange={(e) => setCpf(maskCPF(e.target.value))}
                      placeholder="000.000.000-00"
                      className={`w-full px-3.5 py-2.5 rounded-xl border text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#627D3F]/30 focus:border-[#627D3F] ${
                        errors.cpf ? 'border-red-500' : 'border-slate-300'
                      }`}
                    />
                    {errors.cpf && <p className="text-xs text-red-600 mt-1">{errors.cpf}</p>}
                  </div>
                </div>
              </section>

              {/* Step 2: Payment Method */}
              <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5 sm:p-7">
                <div className="flex items-center gap-3 pb-4 mb-5 border-b border-slate-100">
                  <span className="w-7 h-7 rounded-full bg-[#627D3F] text-white text-xs font-bold grid place-items-center shrink-0">
                    2
                  </span>
                  <div>
                    <h2 className="text-lg font-bold text-[#02233C]">Pagamento</h2>
                    <p className="text-xs text-[#546478]">
                      Escolha Pix para aprovação na hora ou Cartão em até 5x.
                    </p>
                  </div>
                </div>

                {/* Method tabs */}
                <div className="grid grid-cols-2 gap-3 mb-5">
                  <button
                    type="button"
                    onClick={() => setMethod('pix')}
                    className={`flex items-center justify-center gap-2 py-3 px-2.5 sm:py-3.5 sm:px-4 rounded-xl border-2 text-xs sm:text-sm font-bold text-center leading-tight transition-all cursor-pointer ${
                      method === 'pix'
                        ? 'border-[#627D3F] bg-[#F3F6EE] text-[#4E6431]'
                        : 'border-slate-200 bg-white text-[#546478] hover:border-slate-300'
                    }`}
                  >
                    <QrCode className="w-4 h-4 shrink-0" />
                    <span>Pix</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setMethod('credit_card')}
                    className={`flex items-center justify-center gap-2 py-3 px-2.5 sm:py-3.5 sm:px-4 rounded-xl border-2 text-xs sm:text-sm font-bold text-center leading-tight transition-all cursor-pointer ${
                      method === 'credit_card'
                        ? 'border-[#627D3F] bg-[#F3F6EE] text-[#4E6431]'
                        : 'border-slate-200 bg-white text-[#546478] hover:border-slate-300'
                    }`}
                  >
                    <CreditCard className="w-4 h-4 shrink-0" />
                    <span>Cartão de Crédito</span>
                  </button>
                </div>

                {method === 'pix' ? (
                  <div className="p-4 rounded-xl bg-[#F3F6EE] border border-[#627D3F]/30 space-y-2 text-sm text-[#14283F]">
                    <p className="font-bold text-[#4E6431] flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      Liberação imediata após o pagamento
                    </p>
                    <ul className="text-xs text-[#546478] space-y-1 pl-6 list-disc">
                      <li>Pague em segundos pelo aplicativo do seu banco via QR Code ou Copia e Cola.</li>
                      <li>Acesso enviado automaticamente para o seu e-mail em instantes.</li>
                    </ul>
                  </div>
                ) : (
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                      <label htmlFor="chk-card-num" className="block text-xs font-semibold text-[#02233C] mb-1.5">
                        Número do cartão
                      </label>
                      <input
                        id="chk-card-num"
                        type="text"
                        inputMode="numeric"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(maskCardNumber(e.target.value))}
                        placeholder="0000 0000 0000 0000"
                        className={`w-full px-3.5 py-2.5 rounded-xl border text-sm bg-white tabular-nums focus:outline-none focus:ring-2 focus:ring-[#627D3F]/30 focus:border-[#627D3F] ${
                          errors.cardNumber ? 'border-red-500' : 'border-slate-300'
                        }`}
                      />
                      {errors.cardNumber && (
                        <p className="text-xs text-red-600 mt-1">{errors.cardNumber}</p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="chk-card-holder" className="block text-xs font-semibold text-[#02233C] mb-1.5">
                        Nome impresso no cartão
                      </label>
                      <input
                        id="chk-card-holder"
                        type="text"
                        value={cardHolder}
                        onChange={(e) => setCardHolder(e.target.value.toUpperCase())}
                        placeholder="COMO ESTÁ NO CARTÃO"
                        className={`w-full px-3.5 py-2.5 rounded-xl border text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#627D3F]/30 focus:border-[#627D3F] ${
                          errors.cardHolder ? 'border-red-500' : 'border-slate-300'
                        }`}
                      />
                      {errors.cardHolder && (
                        <p className="text-xs text-red-600 mt-1">{errors.cardHolder}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="chk-card-exp" className="block text-xs font-semibold text-[#02233C] mb-1.5">
                        Validade (MM/AA)
                      </label>
                      <input
                        id="chk-card-exp"
                        type="text"
                        inputMode="numeric"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(maskExpiry(e.target.value))}
                        placeholder="MM/AA"
                        className={`w-full px-3.5 py-2.5 rounded-xl border text-sm bg-white tabular-nums focus:outline-none focus:ring-2 focus:ring-[#627D3F]/30 focus:border-[#627D3F] ${
                          errors.cardExpiry ? 'border-red-500' : 'border-slate-300'
                        }`}
                      />
                      {errors.cardExpiry && (
                        <p className="text-xs text-red-600 mt-1">{errors.cardExpiry}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="chk-card-cvv" className="block text-xs font-semibold text-[#02233C] mb-1.5">
                        Código de segurança (CVV)
                      </label>
                      <input
                        id="chk-card-cvv"
                        type="text"
                        inputMode="numeric"
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, '').slice(0, 4))}
                        placeholder="123"
                        className={`w-full px-3.5 py-2.5 rounded-xl border text-sm bg-white tabular-nums focus:outline-none focus:ring-2 focus:ring-[#627D3F]/30 focus:border-[#627D3F] ${
                          errors.cardCvv ? 'border-red-500' : 'border-slate-300'
                        }`}
                      />
                      {errors.cardCvv && (
                        <p className="text-xs text-red-600 mt-1">{errors.cardCvv}</p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="chk-installments" className="block text-xs font-semibold text-[#02233C] mb-1.5">
                        Parcelamento
                      </label>
                      <select
                        id="chk-installments"
                        value={installments}
                        onChange={(e) => setInstallments(Number(e.target.value))}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white font-semibold text-[#02233C] focus:outline-none focus:ring-2 focus:ring-[#627D3F]/30 focus:border-[#627D3F]"
                      >
                        {installmentOptions.map((opt) => (
                          <option key={opt.count} value={opt.count}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                )}
              </section>

              {/* ORDER BUMP CARD (Exact Greenn clone: 70 Conselhos de Salomão Ilustrados) */}
              <section className="rounded-2xl overflow-hidden shadow-sm">
                <div
                  onClick={() => setOrderBumpSelected((prev) => !prev)}
                  className="bg-[#627D3F] text-white px-5 py-3.5 flex items-center justify-between gap-3 cursor-pointer select-none"
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`w-5 h-5 rounded border-2 border-white grid place-items-center transition-colors shrink-0 ${
                        orderBumpSelected ? 'bg-white text-[#627D3F]' : 'bg-transparent'
                      }`}
                    >
                      {orderBumpSelected && <Check className="w-3.5 h-3.5" strokeWidth={3.5} />}
                    </span>
                    <span className="text-sm font-bold flex items-center gap-1.5">
                      <Flame className="w-4 h-4 text-[#FAEDD6] shrink-0" />
                      {ORDER_BUMP_DATA.headerText}
                    </span>
                  </div>
                  <span className="text-sm font-extrabold tabular-nums whitespace-nowrap">
                    + {ORDER_BUMP_DATA.priceFormatted}
                  </span>
                </div>

                <div className="bg-[#F7F9F4] border-2 border-dashed border-[#627D3F] border-t-0 rounded-b-2xl p-5 sm:p-6">
                  <div className="flex flex-col sm:flex-row gap-4 items-start">
                    <div className="w-20 h-24 rounded-lg bg-[#162D59] text-[#FACC15] p-2.5 flex flex-col justify-between shrink-0 shadow-md border border-[#60A5FA]/50">
                      <span className="text-[8px] font-bold uppercase tracking-wider text-[#FACC15]">
                        Bônus Extra
                      </span>
                      <span className="text-[10.5px] font-bold leading-tight text-white">
                        Tabelas & Dimensionamento
                      </span>
                      <span className="text-[8px] text-[#DBEAFE]">Consulta Rápida</span>
                    </div>

                    <div className="flex-1 min-w-0 space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-base font-bold text-[#02233C]">
                          {ORDER_BUMP_DATA.title}
                        </h3>
                        <span className="text-xs font-semibold text-[#546478]">
                          De <s>R$ 47,00</s> por{' '}
                          <strong className="text-[#4E6431] text-sm">
                            {ORDER_BUMP_DATA.priceFormatted}
                          </strong>
                        </span>
                      </div>

                      <p className="text-xs sm:text-sm text-[#546478] leading-relaxed">
                        {ORDER_BUMP_DATA.description}
                      </p>

                      {showBumpDetails && (
                        <p className="text-xs text-[#14283F] bg-white p-3 rounded-lg border border-[#627D3F]/25 leading-relaxed">
                          {ORDER_BUMP_DATA.extraDetails}
                        </p>
                      )}

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                        <label className="inline-flex items-center gap-2 text-xs font-bold text-[#4E6431] cursor-pointer">
                          <input
                            type="checkbox"
                            checked={orderBumpSelected}
                            onChange={(e) => setOrderBumpSelected(e.target.checked)}
                            className="w-4 h-4 accent-[#627D3F] rounded cursor-pointer"
                          />
                          <span>{ORDER_BUMP_DATA.checkboxLabel}</span>
                        </label>

                        <button
                          type="button"
                          onClick={() => setShowBumpDetails((prev) => !prev)}
                          className="text-xs font-semibold text-[#02233C] underline hover:text-[#627D3F] cursor-pointer"
                        >
                          {showBumpDetails ? 'Ocultar detalhes' : 'Ver detalhes'}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Coupon box */}
              <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5">
                <button
                  type="button"
                  onClick={() => setCouponOpen((prev) => !prev)}
                  className="w-full flex items-center justify-between text-xs sm:text-sm font-semibold text-[#02233C] cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2">
                    <Tag className="w-4 h-4 text-[#627D3F]" />
                    <span>Possui um cupom de desconto?</span>
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${couponOpen ? 'rotate-180' : ''}`}
                  />
                </button>

                {couponOpen && (
                  <div className="mt-3 pt-3 border-t border-slate-100 space-y-2">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={couponInput}
                        onChange={(e) => setCouponInput(e.target.value)}
                        placeholder="Ex: PRO29"
                        className="flex-1 px-3 py-2 rounded-xl border border-slate-300 text-sm uppercase focus:outline-none focus:border-[#627D3F]"
                      />
                      <button
                        type="button"
                        onClick={() => handleApplyCouponCode()}
                        className="px-4 py-2 rounded-xl bg-[#02233C] hover:bg-[#021529] text-white text-xs font-bold cursor-pointer whitespace-nowrap"
                      >
                        Aplicar
                      </button>
                    </div>
                    {couponMessage && (
                      <p
                        className={`text-xs font-semibold ${
                          appliedCoupon ? 'text-[#4E6431]' : 'text-[#8A5500]'
                        }`}
                      >
                        {couponMessage}
                      </p>
                    )}
                  </div>
                )}
              </div>

              {/* Submit button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 px-4 sm:px-6 rounded-xl bg-[#627D3F] hover:bg-[#4E6431] disabled:opacity-70 text-white font-extrabold text-[14px] sm:text-lg leading-snug text-center shadow-[0_12px_28px_-8px_rgba(98,125,63,0.48)] transition-all flex items-center justify-center gap-2 sm:gap-2.5 cursor-pointer"
              >
                {isSubmitting ? (
                  <span>Processando pedido seguro...</span>
                ) : (
                  <>
                    <Lock className="w-4 h-4 shrink-0" />
                    <span>
                      {method === 'pix'
                        ? `GERAR PIX DE ${formatBRL(totalAmount)}`
                        : `FINALIZAR COMPRA · ${formatBRL(totalAmount)}`}
                    </span>
                  </>
                )}
              </button>
            </div>

            {/* RIGHT COLUMN: Order Summary */}
            <aside className="lg:sticky lg:top-6 space-y-4">
              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5 sm:p-6 space-y-4">
                <h2 className="text-base font-bold text-[#02233C] pb-3 border-b border-slate-100">
                  Resumo da sua compra
                </h2>

                <div className="flex items-start gap-3.5">
                  <div className="w-16 h-16 rounded-xl overflow-hidden border border-slate-200 shrink-0 bg-[#EEF3FA] p-1">
                    <SafeImage
                      src={IMAGES.heroMockup}
                      alt="Guia Avançado do Eletricista PRO"
                      width={763}
                      height={775}
                      loading="eager"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-[#02233C] leading-snug">
                      Guia Avançado do Eletricista PRO
                    </p>
                    <p className="text-xs text-[#546478] mt-0.5">
                      180 Fichas Visuais + 4 Bônus Exclusivos
                    </p>
                  </div>
                  <span className="text-sm font-bold text-[#02233C] tabular-nums shrink-0">
                    {formatBRL(basePrice)}
                  </span>
                </div>

                {orderBumpSelected && (
                  <div className="flex items-start justify-between gap-3 pt-3 border-t border-slate-100 text-sm">
                    <div className="min-w-0">
                      <p className="font-semibold text-[#4E6431]">+ {ORDER_BUMP_DATA.title}</p>
                      <p className="text-xs text-[#546478]">Adicional exclusivo no checkout</p>
                    </div>
                    <span className="font-bold text-[#02233C] tabular-nums shrink-0">
                      {formatBRL(bumpPrice)}
                    </span>
                  </div>
                )}

                {appliedCoupon && (
                  <div className="flex items-center justify-between gap-3 pt-3 border-t border-slate-100 text-sm text-[#4E6431] font-semibold">
                    <span className="inline-flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      Cupom {appliedCoupon} (29% OFF)
                    </span>
                    <span className="tabular-nums">- {formatBRL(discountAmount)}</span>
                  </div>
                )}

                <div className="pt-4 border-t border-slate-200 flex items-baseline justify-between">
                  <span className="text-sm font-bold text-[#02233C]">Total</span>
                  <div className="text-right">
                    <span className="text-2xl font-extrabold text-[#627D3F] tabular-nums">
                      {formatBRL(totalAmount)}
                    </span>
                    <p className="text-xs text-[#546478] tabular-nums">
                      {method === 'credit_card'
                        ? installmentOptions.find((o) => o.count === installments)?.label
                        : 'Pagamento único via Pix'}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-3 text-xs text-[#546478]">
                <div className="flex items-center gap-2.5 text-[#02233C] font-semibold">
                  <ShieldCheck className="w-5 h-5 text-[#627D3F] shrink-0" />
                  <span>Garantia incondicional de 7 dias</span>
                </div>
                <p className="leading-relaxed">
                  Compra processada com criptografia de ponta a ponta. Material digital com acesso
                  imediato · Guia Avançado do Eletricista PRO.
                </p>
              </div>
            </aside>
          </form>
        )}
      </main>

      <CouponPopupModal
        open={couponPopupOpen}
        onClose={() => setCouponPopupOpen(false)}
        onApplyCoupon={() => {
          handleApplyCouponCode('PRO29');
          setCouponOpen(true);
          setCouponPopupOpen(false);
        }}
      />
    </div>
  );
}
