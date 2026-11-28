import React from 'react';
import { motion } from 'framer-motion';
import { accesRapides } from '../data/mock';

const icons: Record<string, React.ReactNode> = {
  catalogue: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" />
    </svg>
  ),
  appareils: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="6" y="2" width="12" height="20" rx="2" />
      <path d="M10 18h4" />
    </svg>
  ),
  garanties: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M12 3l8 4v5c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V7l8-4z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  ),
  accessoires: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="9" cy="20" r="1.5" />
      <circle cx="18" cy="20" r="1.5" />
      <path d="M3 4h2l2.5 11h10l2-7H7" />
    </svg>
  ),
  sav: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z" />
    </svg>
  ),
  academie: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M2 8l10-5 10 5-10 5L2 8z" />
      <path d="M6 10.5V16c0 1.5 2.5 3 6 3s6-1.5 6-3v-5.5" />
    </svg>
  ),
};

export default function QuickActions() {
  return (
    <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
      {accesRapides.map((a, i) => (
        <motion.button
          key={a.id}
          type="button"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 + i * 0.06, duration: 0.45 }}
          whileHover={{ y: -6, scale: 1.04 }}
          whileTap={{ scale: 0.95 }}
          className="group flex flex-col items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.04] p-3 backdrop-blur-sm transition-shadow hover:shadow-[0_12px_40px_rgba(0,201,255,0.15)]"
        >
          <span
            className="flex h-11 w-11 items-center justify-center rounded-xl transition-transform group-hover:rotate-6"
            style={{
              background: `${a.couleur}22`,
              color: a.couleur,
              boxShadow: `0 0 20px ${a.couleur}33`,
            }}
          >
            {icons[a.id]}
          </span>
          <span className="text-[11px] font-medium text-white/75 sm:text-xs">{a.label}</span>
        </motion.button>
      ))}
    </div>
  );
}
