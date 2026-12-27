import React from 'react';

/** Um farol: torre e facho. */
export const Logo: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
    <rect width="64" height="64" rx="14" fill="#14213d" />
    <path d="M28 21 L58 9 V33 Z" fill="#ffc53d" />
    <path d="M14 54 L19 30 H31 L36 54 Z" fill="#fff" />
    <rect x="17" y="15" width="16" height="12" rx="3" fill="#ffc53d" />
  </svg>
);
