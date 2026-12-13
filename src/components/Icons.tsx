import React from 'react';

interface IconProps {
  size?: number;
  className?: string;
}

// 严格遵守 Design OPS 图标规范：统一 viewBox="0 0 20 20"、线宽 1.7、零箭头字符或路径
export const IconSpark: React.FC<IconProps> = ({ size = 16, className }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
    <path
      d="M10 2.5L11.8 8.2L17.5 10L11.8 11.8L10 17.5L8.2 11.8L2.5 10L8.2 8.2L10 2.5Z"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinejoin="round"
    />
  </svg>
);

export const IconDice: React.FC<IconProps> = ({ size = 16, className }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
    <rect x="3" y="3" width="14" height="14" rx="3.2" stroke="currentColor" strokeWidth="1.65" />
    <circle cx="7.2" cy="7.2" r="1.15" fill="currentColor" />
    <circle cx="12.8" cy="7.2" r="1.15" fill="currentColor" />
    <circle cx="10" cy="10" r="1.15" fill="currentColor" />
    <circle cx="7.2" cy="12.8" r="1.15" fill="currentColor" />
    <circle cx="12.8" cy="12.8" r="1.15" fill="currentColor" />
  </svg>
);

export const IconLock: React.FC<IconProps & { locked: boolean }> = ({ size = 15, locked, className }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
    <rect x="4.2" y="9" width="11.6" height="8.2" rx="2.2" stroke="currentColor" strokeWidth="1.65" />
    {locked ? (
      <path d="M6.8 9V6.5a3.2 3.2 0 0 1 6.4 0V9" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" />
    ) : (
      <path d="M6.8 9V6.5a3.2 3.2 0 0 1 5.8-1.8" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" />
    )}
    <circle cx="10" cy="13.1" r="1.1" fill="currentColor" />
  </svg>
);

export const IconCopy: React.FC<IconProps> = ({ size = 15, className }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
    <rect x="7" y="6.5" width="9.5" height="10.5" rx="2" stroke="currentColor" strokeWidth="1.65" />
    <path
      d="M4.5 13.5H4a1.5 1.5 0 0 1-1.5-1.5V4.5A1.5 1.5 0 0 1 4 3h7.5A1.5 1.5 0 0 1 13 4.5V5"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
    />
  </svg>
);

export const IconStar: React.FC<IconProps & { filled?: boolean }> = ({ size = 16, filled, className }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill={filled ? 'currentColor' : 'none'} className={className} aria-hidden="true">
    <path
      d="M10 2.6l2.25 4.65 5.1.72-3.7 3.58.88 5.08L10 14.22l-4.53 2.41.88-5.08-3.7-3.58 5.1-.72L10 2.6z"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
  </svg>
);

export const IconFlip: React.FC<IconProps> = ({ size = 15, className }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
    <rect x="3" y="4" width="6.2" height="12" rx="1.6" stroke="currentColor" strokeWidth="1.6" />
    <rect x="10.8" y="4" width="6.2" height="12" rx="1.6" stroke="currentColor" strokeWidth="1.6" strokeDasharray="2.2 1.8" />
  </svg>
);

export const IconClose: React.FC<IconProps> = ({ size = 16, className }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
    <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

export const IconSliders: React.FC<IconProps> = ({ size = 16, className }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
    <path d="M3.5 6h13M3.5 14h13" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" />
    <circle cx="7.5" cy="6" r="2.2" fill="var(--surface)" stroke="currentColor" strokeWidth="1.65" />
    <circle cx="12.5" cy="14" r="2.2" fill="var(--surface)" stroke="currentColor" strokeWidth="1.65" />
  </svg>
);

export const IconGrid: React.FC<IconProps> = ({ size = 15, className }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
    <rect x="3" y="3" width="6" height="7.5" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
    <rect x="11" y="3" width="6" height="5" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
    <rect x="3" y="12.5" width="6" height="4.5" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
    <rect x="11" y="10" width="6" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
  </svg>
);

export const IconStack: React.FC<IconProps> = ({ size = 15, className }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
    <rect x="4.5" y="3" width="11" height="12.5" rx="2" stroke="currentColor" strokeWidth="1.6" />
    <path d="M6.8 17.5h6.4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

export const IconTheme: React.FC<IconProps & { dark: boolean }> = ({ size = 16, dark, className }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
    {dark ? (
      <circle cx="10" cy="10" r="4" stroke="currentColor" strokeWidth="1.65" />
    ) : (
      <path
        d="M15.6 12.6A6 6 0 0 1 7.4 4.4a6.2 6.2 0 1 0 8.2 8.2z"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinejoin="round"
      />
    )}
  </svg>
);

export const IconCheck: React.FC<IconProps> = ({ size = 15, className }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
    <path d="M4.5 10.5l3.6 3.6 7.4-7.8" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const IconLayers: React.FC<IconProps> = ({ size = 15, className }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
    <rect x="3" y="4" width="6.2" height="5.2" rx="1.2" stroke="currentColor" strokeWidth="1.55" />
    <rect x="10.8" y="4" width="6.2" height="5.2" rx="1.2" stroke="currentColor" strokeWidth="1.55" />
    <rect x="3" y="10.8" width="6.2" height="5.2" rx="1.2" stroke="currentColor" strokeWidth="1.55" />
    <rect x="10.8" y="10.8" width="6.2" height="5.2" rx="1.2" stroke="currentColor" strokeWidth="1.55" />
  </svg>
);
