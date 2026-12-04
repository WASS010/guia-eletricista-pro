import React, { useEffect, useMemo, useRef, useState } from 'react';
import { X } from 'lucide-react';

interface BuyerNotification {
  name: string;
  city: string;
  product: string;
  timeAgo: string;
}

const BUYER_PROFILES: ReadonlyArray<{ name: string; city: string }> = [
  { name: 'Marcos Vinícius', city: 'São Paulo, SP' },
  { name: 'Rafael Oliveira', city: 'Belo Horizonte, MG' },
  { name: 'Eduardo Santos', city: 'Curitiba, PR' },
  { name: 'Thiago Almeida', city: 'Goiânia, GO' },
  { name: 'Lucas Ferreira', city: 'Campinas, SP' },
  { name: 'Bruno Costa', city: 'Salvador, BA' },
  { name: 'Rodrigo Pereira', city: 'Porto Alegre, RS' },
  { name: 'Gustavo Ribeiro', city: 'Fortaleza, CE' },
  { name: 'Anderson Lima', city: 'Recife, PE' },
  { name: 'Felipe Martins', city: 'Florianópolis, SC' },
  { name: 'Leandro Souza', city: 'Manaus, AM' },
  { name: 'Diego Barbosa', city: 'Brasília, DF' },
  { name: 'Gabriel Rocha', city: 'Ribeirão Preto, SP' },
  { name: 'Fábio Carvalho', city: 'Vitória, ES' },
  { name: 'Henrique Gomes', city: 'Belém, PA' },
  { name: 'André Nascimento', city: 'Natal, RN' },
  { name: 'Marcelo Teixeira', city: 'Joinville, SC' },
  { name: 'Daniel Cardoso', city: 'Londrina, PR' },
  { name: 'Vinícius Araújo', city: 'Sorocaba, SP' },
  { name: 'Caio Mendes', city: 'São Luís, MA' },
  { name: 'Igor Batista', city: 'Maceió, AL' },
  { name: 'Fernando Lopes', city: 'Uberlândia, MG' },
  { name: 'Renato Dias', city: 'João Pessoa, PB' },
  { name: 'Murilo Moreira', city: 'Campo Grande, MS' },
  { name: 'Matheus Correia', city: 'Cuiabá, MT' },
  { name: 'Juliano Monteiro', city: 'Niterói, RJ' },
  { name: 'Alexandre Vieira', city: 'São José dos Campos, SP' },
  { name: 'Everton Nunes', city: 'Teresina, PI' },
  { name: 'Cristiano Duarte', city: 'Aracaju, SE' },
  { name: 'Paulo Henrique', city: 'Contagem, MG' },
  { name: 'Sérgio Azevedo', city: 'Caxias do Sul, RS' },
  { name: 'Kleber Ramos', city: 'Maringá, PR' },
  { name: 'Wellington Castro', city: 'Santos, SP' },
  { name: 'Douglas Freitas', city: 'Juiz de Fora, MG' },
  { name: 'Robson Cavalcante', city: 'Osasco, SP' },
  { name: 'Tiago Santana', city: 'Feira de Santana, BA' },
];

const PURCHASED_PRODUCTS: ReadonlyArray<string> = [
  'Guia Avançado do Eletricista PRO',
  'Pacote Completo Eletricista PRO',
  'Guia Eletricista PRO + 4 Bônus',
];

const TIME_LABELS: ReadonlyArray<string> = [
  'Agora mesmo',
  'Há alguns segundos',
  'Há 1 minuto',
];

function shuffleBuyers(list: ReadonlyArray<{ name: string; city: string }>): BuyerNotification[] {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.map((person, idx) => ({
    name: person.name,
    city: person.city,
    product: PURCHASED_PRODUCTS[idx % PURCHASED_PRODUCTS.length],
    timeAgo: TIME_LABELS[idx % TIME_LABELS.length],
  }));
}

function playGentlePurchaseChime(audioCtx: AudioContext | null) {
  if (!audioCtx || audioCtx.state !== 'running') return;
  try {
    const now = audioCtx.currentTime;

    const notes = [
      { freq: 587.33, start: 0, duration: 0.34, peak: 0.055 }, // D5 suave
      { freq: 880.0, start: 0.11, duration: 0.48, peak: 0.065 }, // A5 suave
    ];

    for (const note of notes) {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(note.freq, now + note.start);

      gain.gain.setValueAtTime(0.0001, now + note.start);
      gain.gain.linearRampToValueAtTime(note.peak, now + note.start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + note.start + note.duration);

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start(now + note.start);
      osc.stop(now + note.start + note.duration + 0.02);
    }
  } catch {
    // Silencia falhas de áudio caso o navegador bloqueie reprodução automática
  }
}

export function PurchaseNotificationPopup() {
  const queue = useMemo(() => shuffleBuyers(BUYER_PROFILES), []);
  const [currentIndex, setCurrentIndex] = useState<number>(-1);
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  const audioCtxRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    const unlockAudio = () => {
      try {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext })
            .webkitAudioContext;
        if (!AudioCtx) return;

        if (!audioCtxRef.current) {
          audioCtxRef.current = new AudioCtx();
        }
        if (audioCtxRef.current.state === 'suspended') {
          void audioCtxRef.current.resume();
        }
      } catch {
        // Ignora se Web Audio API não estiver disponível
      }
    };

    window.addEventListener('pointerdown', unlockAudio, { passive: true });
    window.addEventListener('touchstart', unlockAudio, { passive: true });
    window.addEventListener('keydown', unlockAudio, { passive: true });

    return () => {
      window.removeEventListener('pointerdown', unlockAudio);
      window.removeEventListener('touchstart', unlockAudio);
      window.removeEventListener('keydown', unlockAudio);
    };
  }, []);

  useEffect(() => {
    if (dismissed) return;

    const INTERVALS_MS = [7000, 6000, 9000] as const;
    let lastInterval: number | null = null;
    let visibleTimer: number | undefined;
    let pauseTimer: number | undefined;
    let cancelled = false;

    const getNextPauseMs = () => {
      const options =
        lastInterval === null
          ? [...INTERVALS_MS]
          : INTERVALS_MS.filter((ms) => ms !== lastInterval);
      const chosen = options[Math.floor(Math.random() * options.length)];
      lastInterval = chosen;
      return chosen;
    };

    const showAndScheduleNext = (idx: number) => {
      if (cancelled || idx >= queue.length) return;

      setCurrentIndex(idx);
      setVisible(true);
      playGentlePurchaseChime(audioCtxRef.current);

      visibleTimer = window.setTimeout(() => {
        if (cancelled) return;
        setVisible(false);

        if (idx + 1 >= queue.length) return;

        const pauseMs = getNextPauseMs(); // varia entre 7s, 6s e 9s entre cada notificação
        pauseTimer = window.setTimeout(() => {
          showAndScheduleNext(idx + 1);
        }, pauseMs);
      }, 3600);
    };

    const initialDelay = 3000 + Math.floor(Math.random() * 1001);
    const initialTimer = window.setTimeout(() => {
      showAndScheduleNext(0);
    }, initialDelay);

    return () => {
      cancelled = true;
      window.clearTimeout(initialTimer);
      if (visibleTimer) window.clearTimeout(visibleTimer);
      if (pauseTimer) window.clearTimeout(pauseTimer);
    };
  }, [dismissed, queue]);

  if (dismissed || currentIndex < 0 || currentIndex >= queue.length) {
    return null;
  }

  const current = queue[currentIndex];

  return (
    <aside
      aria-live="polite"
      aria-label="Notificação de compra recente"
      className={`fixed bottom-3 left-3 sm:bottom-5 sm:left-5 z-[950] max-w-[calc(100vw-24px)] transition-all duration-300 ease-out ${
        visible
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
    >
      <div className="relative w-fit max-w-[270px] bg-[#09111E]/65 backdrop-blur-lg rounded-xl border border-white/30 ring-1 ring-[#0B0F14]/25 shadow-[0_10px_26px_-6px_rgba(7,12,24,0.5)] px-2.5 py-2 pr-7 flex items-center gap-2 text-white">
        <button
          type="button"
          onClick={() => {
            setVisible(false);
            setDismissed(true);
          }}
          aria-label="Fechar notificações de compra"
          className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full text-white/80 hover:text-white hover:bg-white/15 grid place-items-center transition-colors cursor-pointer"
        >
          <X className="w-3 h-3" />
        </button>

        <div className="w-7 h-7 rounded-lg bg-white/15 border border-white/25 grid place-items-center shrink-0">
          <span className="text-[14px] leading-none" aria-hidden="true">
            🛒
          </span>
        </div>

        <div className="min-w-0 flex-1 text-left">
          <p className="text-[11px] font-bold text-white leading-tight truncate drop-shadow-[0_1px_2px_rgba(0,0,0,0.65)]">
            {current.name}{' '}
            <span className="font-normal text-white/85">· {current.city}</span>
          </p>
          <p className="text-[10.5px] text-white/95 leading-tight truncate mt-0.5 drop-shadow-[0_1px_2px_rgba(0,0,0,0.65)]">
            Comprou{' '}
            <strong className="font-semibold text-[#FACC15]">{current.product}</strong>
          </p>
          <p className="inline-flex items-center gap-1 text-[9.5px] font-semibold text-[#B5CC8E] leading-none mt-0.5 drop-shadow-[0_1px_2px_rgba(0,0,0,0.65)]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#8EAD60] inline-block online-dot-slow" />
            <span>{current.timeAgo}</span>
          </p>
        </div>
      </div>
    </aside>
  );
}
