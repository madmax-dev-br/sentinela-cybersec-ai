import React from 'react';

/** Barra decorativa: quem usa sempre mostra o mesmo número em texto. */
export const ProgressBar: React.FC<{ value: number; max: number }> = ({ value, max }) => (
  <span aria-hidden="true" className="block h-1.5 rounded-full bg-track overflow-hidden">
    <span
      className={`block h-full rounded-full transition-[width] duration-300 ${value >= max ? 'bg-ok' : 'bg-link'}`}
      style={{ width: `${max ? (value / max) * 100 : 0}%` }}
    />
  </span>
);
