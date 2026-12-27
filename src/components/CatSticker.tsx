import { useState } from 'react';
import { CAT_ASSETS } from '../data/portfolioData';

export type CatStickerName = keyof typeof CAT_ASSETS;

interface CatStickerProps {
  name: CatStickerName;
  alt: string;
  className?: string;
}

export function PixelCatMini({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      className={`pixel-art shrink-0 ${className}`}
      aria-hidden="true"
      shapeRendering="crispEdges"
    >
      {/* Ears */}
      <rect x="2" y="1" width="2" height="3" fill="#0F172A" />
      <rect x="12" y="1" width="2" height="3" fill="#0F172A" />
      <rect x="3" y="2" width="1" height="2" fill="#0284C7" />
      <rect x="12" y="2" width="1" height="2" fill="#0284C7" />
      {/* Head */}
      <rect x="2" y="4" width="12" height="8" fill="#0F172A" />
      <rect x="3" y="5" width="10" height="6" fill="#E2E8F0" />
      {/* Sunglasses */}
      <rect x="4" y="6" width="3" height="2" fill="#0F172A" />
      <rect x="9" y="6" width="3" height="2" fill="#0F172A" />
      <rect x="7" y="6" width="2" height="1" fill="#0F172A" />
      <rect x="4" y="6" width="1" height="1" fill="#059669" />
      <rect x="9" y="6" width="1" height="1" fill="#059669" />
      {/* Nose & smile */}
      <rect x="7" y="8" width="2" height="1" fill="#0F172A" />
      <rect x="6" y="9" width="1" height="1" fill="#0F172A" />
      <rect x="9" y="9" width="1" height="1" fill="#0F172A" />
      {/* Scarf */}
      <rect x="3" y="12" width="10" height="2" fill="#0284C7" />
      <rect x="10" y="14" width="2" height="1" fill="#059669" />
    </svg>
  );
}

export function CatSticker({ name, alt, className = 'w-20 h-20' }: CatStickerProps) {
  const [failed, setFailed] = useState(false);
  const isPixel = name === 'pixelCoding' || name === 'pixelWave';

  if (failed) {
    return (
      <div
        className={`flex items-center justify-center rounded-xl bg-[#F1F5F9] border border-[#E2E8F0] ${className}`}
        aria-label={alt}
        role="img"
      >
        <PixelCatMini className="w-3/5 h-3/5" />
      </div>
    );
  }

  return (
    <img
      src={CAT_ASSETS[name]}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`select-none ${
        isPixel
          ? 'object-contain mix-blend-multiply pixel-art'
          : 'object-cover rounded-xl border border-[#DCE3EC] shadow-[0_6px_18px_-8px_rgba(15,23,42,0.18)] ring-1 ring-[#0F172A]/5'
      } ${className}`}
    />
  );
}
