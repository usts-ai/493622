import { motion } from 'framer-motion';

const socials = [
  {
    label: 'LinkedIn',
    path: 'M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4z',
  },
  {
    label: 'Instagram',
    path: 'M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm5 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm6.5-.9a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2z',
  },
  {
    label: 'YouTube',
    path: 'M22.5 6.4a2.8 2.8 0 0 0-2-2C18.7 4 12 4 12 4s-6.7 0-8.5.4a2.8 2.8 0 0 0-2 2A29 29 0 0 0 1 12a29 29 0 0 0 .5 5.6 2.8 2.8 0 0 0 2 2C5.3 20 12 20 12 20s6.7 0 8.5-.4a2.8 2.8 0 0 0 2-2A29 29 0 0 0 23 12a29 29 0 0 0-.5-5.6zM10 15.5v-7l6 3.5-6 3.5z',
  },
];

const liens = [
  { titre: 'Support', items: ['Assistance SAV', 'Suivi de dossier', 'Reprise appareil', 'FAQ'] },
  { titre: 'Espace client', items: ['Mes appareils', 'Garanties', 'Commandes', 'Mon compte'] },
  { titre: 'Légal', items: ['Mentions légales', 'Confidentialité RGPD', 'Cookies', 'CGU'] },
];

export default function Footer() {
  return (
    <footer
      className="relative mt-8 overflow-hidden border-t border-white/10"
      style={{ background: 'linear-gradient(180deg, #0A1628 0%, #06101C 100%)' }}
    >
      <div
        className="pointer-events-none absolute -left-20 top-0 h-64 w-64 rounded-full opacity-30 blur-3xl"
        style={{ background: '#007BFF' }}
      />
      <div
        className="pointer-events-none absolute -right-16 bottom-0 h-56 w-56 rounded-full opacity-25 blur-3xl"
        style={{ background: '#40E0D0' }}
      />

      <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="mb-4 flex items-center gap-2">
              <div
                className="flex h-9 w-9 items-center justify-center rounded-xl text-sm font-black text-[#0A1628]"
                style={{ background: 'linear-gradient(135deg, #00C9FF, #92FE9D)' }}
              >
                A
              </div>
              <span className="text-xl font-bold text-white" style={{ fontFamily: "'Syne', sans-serif" }}>
                Aurea
              </span>
            </div>
            <p className="mb-5 text-sm leading-relaxed text-white/55">
              Plateforme clients premium pour vos appareils haut de gamme. Catalogue, garanties, SAV et académie — tout en un.
            </p>
            <div className="flex gap-3">
              {socials.map((s) => (
                <motion.a
                  key={s.label}
                  href="#reseaux"
                  aria-label={s.label}
                  whileHover={{ y: -4, scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/70 transition-colors hover:border-[#40E0D0]/40 hover:text-[#40E0D0]"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d={s.path} />
                  </svg>
                </motion.a>
              ))}
            </div>
          </div>

          {liens.map((col) => (
            <div key={col.titre}>
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#40E0D0]">
                {col.titre}
              </p>
              <ul className="space-y-2.5">
                {col.items.map((item) => (
                  <li key={item}>
                    <motion.a
                      href={`#${item.toLowerCase().replace(/\s/g, '-')}`}
                      whileHover={{ x: 4 }}
                      className="inline-block text-sm text-white/55 transition-colors hover:text-white"
                    >
                      {item}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-xs text-white/40">© 2026 Aurea — Tous droits réservés · Conforme RGPD</p>
          <p className="text-xs text-white/40">FR · NL · EN · Paiements sécurisés Belgique</p>
        </div>
      </div>
    </footer>
  );
}
