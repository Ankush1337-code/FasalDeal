import React, { useId } from 'react';

interface BrandMarkProps {
  className?: string;
}

export const BrandMark: React.FC<BrandMarkProps> = ({ className = 'h-8 w-8' }) => {
  const uid = useId().replace(/:/g, '');
  const bgId = `fd-mark-bg-${uid}`;
  const leafLeftId = `fd-mark-leaf-l-${uid}`;
  const leafRightId = `fd-mark-leaf-r-${uid}`;

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id={bgId} x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#111A14" />
          <stop offset="100%" stopColor="#070A08" />
        </linearGradient>
        <linearGradient id={leafLeftId} x1="12" y1="28" x2="29" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#4ADE80" />
          <stop offset="100%" stopColor="#16A34A" />
        </linearGradient>
        <linearGradient id={leafRightId} x1="52" y1="28" x2="35" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#22C55E" />
          <stop offset="100%" stopColor="#15803D" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="62" height="62" rx="15" fill={`url(#${bgId})`} />
      <rect
        x="2.5"
        y="2.5"
        width="59"
        height="59"
        rx="13.5"
        stroke="#22C55E"
        strokeOpacity="0.38"
        strokeWidth="1.5"
      />
      <path
        d="M29.5 53.5 C15 51.5 9 41 12 28 C19.5 33 25 42 29.5 51 Z"
        fill={`url(#${leafLeftId})`}
      />
      <path
        d="M34.5 53.5 C49 51.5 55 41 52 28 C44.5 33 39 42 34.5 51 Z"
        fill={`url(#${leafRightId})`}
      />
      <path
        d="M32 54 V20"
        stroke="#ECFDF5"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <ellipse cx="32" cy="12.5" rx="3" ry="5.5" fill="#F4F7F5" />
      <ellipse
        cx="24.8"
        cy="19.5"
        rx="2.9"
        ry="5.5"
        transform="rotate(-38 24.8 19.5)"
        fill="#F4F7F5"
      />
      <ellipse
        cx="39.2"
        cy="19.5"
        rx="2.9"
        ry="5.5"
        transform="rotate(38 39.2 19.5)"
        fill="#DCFCE7"
      />
      <ellipse
        cx="24.3"
        cy="28"
        rx="3"
        ry="5.7"
        transform="rotate(-40 24.3 28)"
        fill="#F4F7F5"
      />
      <ellipse
        cx="39.7"
        cy="28"
        rx="3"
        ry="5.7"
        transform="rotate(40 39.7 28)"
        fill="#DCFCE7"
      />
      <ellipse
        cx="25"
        cy="36.5"
        rx="2.9"
        ry="5.4"
        transform="rotate(-42 25 36.5)"
        fill="#DCFCE7"
      />
      <ellipse
        cx="39"
        cy="36.5"
        rx="2.9"
        ry="5.4"
        transform="rotate(42 39 36.5)"
        fill="#BBF7D0"
      />
    </svg>
  );
};

interface BrandLogoProps {
  markClassName?: string;
  textClassName?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  markClassName = 'h-8 w-8',
  textClassName = 'text-xl sm:text-2xl',
}) => (
  <span className="inline-flex items-center gap-2.5">
    <BrandMark className={`${markClassName} shrink-0`} />
    <span className={`font-display font-bold tracking-tight text-[#F4F7F5] ${textClassName}`}>
      Fasal<span className="text-[#22C55E]">Deal</span>
    </span>
  </span>
);
