import React, { useState } from 'react';
import { CropListing } from '../../types';

interface CropVisualProps {
  imageUrl?: string;
  illustrationKey: CropListing['illustrationKey'];
  alt: string;
  className?: string;
}

const BotanicalIllustration: React.FC<{
  illustrationKey: CropListing['illustrationKey'];
}> = ({ illustrationKey }) => {
  switch (illustrationKey) {
    case 'chickpea':
      return (
        <svg viewBox="0 0 240 180" className="w-28 h-28 text-[#22C55E]" fill="none" aria-hidden="true">
          <circle cx="120" cy="90" r="64" fill="#17241B" stroke="#22C55E" strokeOpacity="0.35" strokeWidth="1.5" />
          <path d="M90 105c0-18 14-34 30-34s30 14 30 32c0 16-14 27-30 27s-30-11-30-25Z" fill="#D9B97A" fillOpacity="0.9" />
          <path d="M120 71c-4 10-4 28 2 44" stroke="#8C6E3B" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="80" cy="112" r="18" fill="#C9A665" fillOpacity="0.85" />
          <circle cx="158" cy="114" r="16" fill="#E3C88E" fillOpacity="0.85" />
          <path d="M68 62c12-6 26-2 32 8-12 5-25 2-32-8Z" fill="#22C55E" fillOpacity="0.75" />
        </svg>
      );
    case 'soybean':
      return (
        <svg viewBox="0 0 240 180" className="w-28 h-28" fill="none" aria-hidden="true">
          <circle cx="120" cy="90" r="64" fill="#17241B" stroke="#22C55E" strokeOpacity="0.35" strokeWidth="1.5" />
          <path d="M72 110c18-28 58-42 96-34-10 34-48 56-96 34Z" fill="#22C55E" fillOpacity="0.28" stroke="#22C55E" strokeWidth="2" />
          <circle cx="98" cy="98" r="13" fill="#E6C973" />
          <circle cx="125" cy="90" r="13" fill="#DFBE62" />
          <circle cx="150" cy="85" r="11" fill="#E6C973" />
        </svg>
      );
    case 'wheat':
    case 'rice':
    case 'mustard':
    case 'onion':
    default:
      return (
        <svg viewBox="0 0 240 180" className="w-24 h-24 text-[#22C55E]" fill="none" aria-hidden="true">
          <circle cx="120" cy="90" r="58" fill="#17241B" stroke="#22C55E" strokeOpacity="0.35" strokeWidth="1.5" />
          <path d="M120 132V52" stroke="#22C55E" strokeWidth="3" strokeLinecap="round" />
          <path d="M120 105c-18-4-28-16-26-30 16 2 26 14 26 30Z" fill="#22C55E" fillOpacity="0.75" />
          <path d="M120 88c18-4 28-16 26-30-16 2-26 14-26 30Z" fill="#4ADE80" fillOpacity="0.75" />
        </svg>
      );
  }
};

export const CropVisual: React.FC<CropVisualProps> = ({
  imageUrl,
  illustrationKey,
  alt,
  className = '',
}) => {
  const [failed, setFailed] = useState(false);

  if (imageUrl && !failed) {
    return (
      <div className={`relative overflow-hidden bg-[#121714] ${className}`}>
        <img
          src={imageUrl}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#121915] via-[#0D120F] to-[#17221B] ${className}`}
    >
      <BotanicalIllustration illustrationKey={illustrationKey} />
    </div>
  );
};
