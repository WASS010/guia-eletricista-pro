import React, { useState } from 'react';
import { Check, Zap } from 'lucide-react';
import type { BonusItem } from '../data/lessonsData';

export function CheckCircleBadge({
  size = 'md',
  color = 'blue',
}: {
  size?: 'sm' | 'md' | 'lg';
  color?: 'blue' | 'green';
}) {
  const dim =
    size === 'sm'
      ? 'w-[22px] h-[22px]'
      : size === 'lg'
        ? 'w-[34px] h-[34px]'
        : 'w-[26px] h-[26px]';
  const iconDim =
    size === 'sm' ? 'w-3 h-3' : size === 'lg' ? 'w-4 h-4' : 'w-3.5 h-3.5';
  const colorClasses =
    color === 'green'
      ? 'bg-[#688246] shadow-[0_4px_10px_-3px_rgba(104,130,70,0.45)]'
      : 'bg-[#1E40AF] shadow-[0_4px_10px_-3px_rgba(30,64,175,0.45)]';

  return (
    <span
      className={`shrink-0 rounded-full text-white grid place-items-center ${colorClasses} ${dim}`}
      aria-hidden="true"
    >
      <Check className={iconDim} strokeWidth={3.2} />
    </span>
  );
}

export function BonusGiftIcon() {
  return (
    <span
      className="shrink-0 w-6 h-6 rounded-full grid place-items-center bg-[#FACC15]/25 text-[#0B0F14]"
      aria-hidden="true"
    >
      <span className="text-[13px] leading-none">🎁</span>
    </span>
  );
}

interface SafeImageProps {
  src: string;
  alt: string;
  srcSet?: string;
  sizes?: string;
  className?: string;
  fallbackTitle?: string;
  fetchPriority?: 'high' | 'low' | 'auto';
  loading?: 'lazy' | 'eager';
  decoding?: 'async' | 'sync' | 'auto';
  width?: number;
  height?: number;
}

export function SafeImage({
  src,
  alt,
  srcSet,
  sizes,
  className = '',
  fallbackTitle = 'Guia Avançado do Eletricista PRO',
  fetchPriority,
  loading = 'lazy',
  decoding = 'async',
  width,
  height,
}: SafeImageProps) {
  const [errored, setErrored] = useState(false);

  if (errored) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-3 p-6 text-center bg-gradient-to-br from-[#FFFFFF] to-[#EEF3FA] border border-[#1E40AF]/30 text-[#0B0F14] ${className}`}
        role="img"
        aria-label={alt || fallbackTitle}
      >
        <Zap className="w-9 h-9 text-[#162D59]" strokeWidth={1.7} />
        <span className="text-sm font-semibold leading-snug max-w-[22ch]">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      srcSet={srcSet}
      sizes={sizes}
      alt={alt}
      width={width}
      height={height}
      referrerPolicy="no-referrer"
      loading={loading}
      decoding={decoding}
      fetchPriority={fetchPriority}
      onError={() => setErrored(true)}
      className={className}
    />
  );
}

export function BonusBookCover({
  bonus,
  className = '',
}: {
  bonus: BonusItem;
  className?: string;
}) {
  return (
    <div
      className={`relative bg-[#0B0F14] flex items-center justify-center overflow-hidden ${
        className || 'w-full aspect-[4/3] border-b border-[#1E40AF]/25 p-4'
      }`}
    >
      <div
        className="absolute inset-0 overflow-hidden pointer-events-none select-none"
        aria-hidden="true"
      >
        <img
          src={bonus.coverThumb || bonus.coverImage}
          alt=""
          width={300}
          height={328}
          className="w-full h-full object-cover scale-x-[-1.18] scale-y-[1.18] blur-[5px] opacity-75"
          loading="lazy"
          decoding="async"
        />
        <div className="absolute inset-0 bg-[#0B0F14]/30" />
      </div>

      <span className="hidden sm:inline-block absolute top-3 left-3 z-10 bg-[#0B0F14] text-[#FACC15] text-[12px] font-bold tracking-wider px-3 py-1 rounded-full shadow-md whitespace-nowrap">
        {bonus.num}
      </span>

      <div className="relative z-[1] h-full w-full flex items-center justify-center">
        <SafeImage
          src={bonus.coverThumb || bonus.coverImage}
          srcSet={bonus.coverSrcSet}
          sizes="(max-width: 640px) 84vw, 260px"
          alt={`${bonus.num}: ${bonus.title}`}
          fallbackTitle={bonus.title}
          width={480}
          height={525}
          loading="lazy"
          decoding="async"
          className="h-full w-auto max-w-[88%] object-contain drop-shadow-[0_14px_24px_rgba(7,12,24,0.6)]"
        />
      </div>
    </div>
  );
}

export function GuaranteeSealEmblem() {
  return (
    <div className="relative shrink-0 w-[148px] h-[148px] sm:w-[176px] sm:h-[176px] flex items-center justify-center select-none">
      <SafeImage
        src="/src/assets/images/selo_garantia_7_dias.webp"
        alt="Selo de garantia incondicional de 7 dias"
        fallbackTitle="Garantia de 7 Dias"
        width={280}
        height={280}
        loading="lazy"
        decoding="async"
        className="w-full h-full object-contain drop-shadow-[0_12px_22px_rgba(11,15,20,0.22)]"
      />
    </div>
  );
}
