import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { user, notifications } from '../data/mock';

const langs = ['FR', 'NL', 'EN'];

export default function Header() {
  const [openNotif, setOpenNotif] = useState(false);
  const [lang, setLang] = useState(user.langue);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 z-50 backdrop-blur-xl"
      style={{
        background: 'rgba(10, 22, 40, 0.85)',
        borderBottom: '1px solid rgba(64, 224, 208, 0.15)',
      }}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          <motion.div
            whileHover={{ rotate: 8, scale: 1.05 }}
            className="flex h-10 w-10 items-center justify-center rounded-2xl"
            style={{
              background: 'linear-gradient(135deg, #00C9FF, #92FE9D)',
              boxShadow: '0 0 24px rgba(0, 201, 255, 0.35)',
            }}
          >
            <span className="text-lg font-black text-[#0A1628]">A</span>
          </motion.div>
          <div>
            <p
              className="text-lg font-bold tracking-tight text-white sm:text-xl"
              style={{ fontFamily: "'Syne', sans-serif" }}
            >
              Aurea
            </p>
            <p className="hidden text-[10px] uppercase tracking-[0.2em] text-[#40E0D0]/sm:block">
              Espace client premium
            </p>
          </div>
        </div>

        <nav className="hidden items-center gap-1 md:flex">
          {['Accueil', 'Catalogue', 'Mes appareils', 'Académie'].map((item) => (
            <motion.a
              key={item}
              href={`#${item.toLowerCase().replace(/\s/g, '-')}`}
              whileHover={{ y: -2 }}
              className="relative px-3 py-2 text-sm text-white/70 transition-colors hover:text-white"
            >
              {item}
              <motion.span
                className="absolute bottom-0 left-3 right-3 h-[2px] origin-left rounded-full"
                style={{ background: 'linear-gradient(90deg, #00C9FF, #92FE9D)' }}
                initial={{ scaleX: 0 }}
                whileHover={{ scaleX: 1 }}
              />
            </motion.a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden items-center rounded-full border border-white/10 bg-white/5 p-0.5 sm:flex">
            {langs.map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLang(l)}
                className="rounded-full px-2.5 py-1 text-[11px] font-semibold transition-all"
                style={{
                  background: lang === l ? 'linear-gradient(90deg, #00C9FF, #40E0D0)' : 'transparent',
                  color: lang === l ? '#0A1628' : 'rgba(255,255,255,0.55)',
                }}
              >
                {l}
              </button>
            ))}
          </div>

          <div className="relative">
            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={() => setOpenNotif((v) => !v)}
              className="relative flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white"
              aria-label="Notifications"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
              </svg>
              {user.notifications > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full text-[9px] font-bold text-white"
                  style={{ background: '#FF5252' }}
                >
                  {user.notifications}
                </motion.span>
              )}
            </motion.button>

            <AnimatePresence>
              {openNotif && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.96 }}
                  className="absolute right-0 mt-3 w-72 overflow-hidden rounded-2xl border border-white/10 shadow-2xl sm:w-80"
                  style={{ background: '#0F2137' }}
                >
                  <div className="border-b border-white/10 px-4 py-3">
                    <p className="text-sm font-semibold text-white">Notifications</p>
                  </div>
                  {notifications.map((n) => (
                    <div
                      key={n.id}
                      className="border-b border-white/5 px-4 py-3 transition-colors hover:bg-white/5"
                    >
                      <p className="text-xs leading-relaxed text-white/85">{n.texte}</p>
                      <p className="mt-1 text-[10px] text-[#40E0D0]">{n.heure}</p>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            onClick={() => setMenuOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white md:hidden"
            aria-label="Menu"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {menuOpen ? (
                <path d="M18 6L6 18M6 6l12 12" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </motion.button>

          <div
            className="hidden h-10 w-10 items-center justify-center rounded-full text-sm font-bold text-[#0A1628] sm:flex"
            style={{ background: 'linear-gradient(135deg, #40E0D0, #007BFF)' }}
          >
            {user.prenom[0]}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-white/10 md:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-3">
              {['Accueil', 'Catalogue', 'Mes appareils', 'Garanties', 'Académie', 'Compte'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase().replace(/\s/g, '-')}`}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-sm text-white/80 hover:bg-white/5 hover:text-white"
                >
                  {item}
                </a>
              ))}
              <div className="mt-2 flex gap-2 px-1 pb-1">
                {langs.map((l) => (
                  <button
                    key={l}
                    type="button"
                    onClick={() => setLang(l)}
                    className="rounded-full px-3 py-1 text-[11px] font-semibold"
                    style={{
                      background: lang === l ? 'linear-gradient(90deg, #00C9FF, #40E0D0)' : 'rgba(255,255,255,0.08)',
                      color: lang === l ? '#0A1628' : 'rgba(255,255,255,0.55)',
                    }}
                  >
                    {l}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
