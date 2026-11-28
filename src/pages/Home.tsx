import { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import BottomNav from '../components/BottomNav';
import QuickActions from '../components/QuickActions';
import DeviceCard from '../components/DeviceCard';
import ActivityChart from '../components/ActivityChart';
import NewsSection from '../components/NewsSection';
import { user, appareils, commandes } from '../data/mock';

function AnimatedCounter({ value, suffix = '' }: { value: number; suffix?: string }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    let frame = 0;
    const total = 40;
    const id = window.setInterval(() => {
      frame += 1;
      setN(Math.round((value * frame) / total));
      if (frame >= total) window.clearInterval(id);
    }, 24);
    return () => window.clearInterval(id);
  }, [value]);
  return (
    <span>
      {n}
      {suffix}
    </span>
  );
}

export default function Home() {
  const [tab, setTab] = useState('accueil');
  const [heroLoaded, setHeroLoaded] = useState(false);
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 400], [0, 120]);
  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0.35]);

  useEffect(() => {
    setHeroLoaded(true);
  }, []);

  return (
    <div className="min-h-screen overflow-x-hidden pb-24 md:pb-0" style={{ background: '#0A1628' }}>
      <Header />

      <main>
        <section className="relative overflow-hidden">
          <motion.div style={{ y: heroY, opacity: heroOpacity }} className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1484154218962-a197022b5858?w=1400&q=80"
              alt="Cuisine premium Aurea"
              className="h-full w-full object-cover"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(10,22,40,0.55) 0%, rgba(10,22,40,0.75) 45%, #0A1628 100%)',
              }}
            />
          </motion.div>

          <div
            className="pointer-events-none absolute -left-24 top-20 h-72 w-72 rounded-full opacity-40 blur-3xl"
            style={{ background: '#007BFF' }}
          />
          <div
            className="pointer-events-none absolute right-0 top-40 h-64 w-64 rounded-full opacity-30 blur-3xl"
            style={{ background: '#40E0D0' }}
          />

          <div className="relative mx-auto max-w-6xl px-4 pb-10 pt-10 sm:px-6 sm:pb-16 sm:pt-16">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={heroLoaded ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.p
                className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-[#40E0D0]"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                Tableau de bord · PWA premium
              </motion.p>

              <h1
                className="max-w-2xl text-4xl font-bold leading-[1.1] text-white sm:text-5xl md:text-6xl"
                style={{ fontFamily: "'Syne', sans-serif" }}
              >
                Bonjour,{' '}
                <span
                  className="bg-clip-text text-transparent"
                  style={{ backgroundImage: 'linear-gradient(90deg, #00C9FF, #92FE9D)' }}
                >
                  {user.prenom}
                </span>
              </h1>

              <motion.p
                className="mt-4 max-w-lg text-base text-white/60 sm:text-lg"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                Vos appareils, garanties et assistance réunis dans une expérience fluide, sécurisée et multilingue.
              </motion.p>

              <div className="mt-8 flex flex-wrap gap-3">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="rounded-full px-6 py-3 text-sm font-bold text-[#0A1628]"
                  style={{ background: 'linear-gradient(90deg, #00C9FF, #92FE9D)' }}
                >
                  Enregistrer un appareil
                </motion.button>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur-md"
                >
                  Contacter le SAV
                </motion.button>
              </div>
            </motion.div>

            <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
              {[
                { label: 'Appareils', value: appareils.length, suffix: '' },
                { label: 'Garanties actives', value: 3, suffix: '' },
                { label: 'Commandes', value: 2, suffix: '' },
                { label: 'Tutoriels', value: 24, suffix: '+' },
              ].map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + i * 0.08 }}
                  whileHover={{ y: -4 }}
                  className="rounded-2xl border border-white/10 bg-white/[0.06] p-4 backdrop-blur-md"
                >
                  <p
                    className="text-2xl font-bold text-white sm:text-3xl"
                    style={{ fontFamily: "'Syne', sans-serif" }}
                  >
                    <AnimatedCounter value={s.value} suffix={s.suffix} />
                  </p>
                  <p className="mt-1 text-[11px] text-white/45 sm:text-xs">{s.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="relative mx-auto max-w-6xl px-4 py-8 sm:px-6" id="accueil">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mb-4 text-lg font-semibold text-white"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            Accès rapides
          </motion.h2>
          <QuickActions />
        </section>

        <section className="mx-auto max-w-6xl px-4 py-6 sm:px-6" id="mes-appareils">
          <div className="mb-4 flex items-end justify-between">
            <div>
              <h2
                className="text-xl font-bold text-white sm:text-2xl"
                style={{ fontFamily: "'Syne', sans-serif" }}
              >
                Mes appareils
              </h2>
              <p className="text-sm text-white/45">Suivi garanties & historique SAV</p>
            </div>
            <motion.button
              type="button"
              whileHover={{ x: 4 }}
              className="text-xs font-semibold text-[#40E0D0]"
            >
              Tout voir →
            </motion.button>
          </div>

          <div className="flex gap-4 overflow-x-auto pb-3 snap-x snap-mandatory">
            {appareils.map((d, i) => (
              <DeviceCard key={d.id} device={d} index={i} />
            ))}
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex min-w-[180px] flex-shrink-0 flex-col items-center justify-center gap-3 rounded-3xl border border-dashed border-[#40E0D0]/40 bg-[#40E0D0]/5 p-6 snap-center"
            >
              <span
                className="flex h-12 w-12 items-center justify-center rounded-full text-2xl font-light text-[#0A1628]"
                style={{ background: 'linear-gradient(135deg, #00C9FF, #92FE9D)' }}
              >
                +
              </span>
              <span className="text-center text-xs font-medium text-white/70">
                Scanner ou saisir un n° de série
              </span>
            </motion.button>
          </div>
        </section>

        <section className="mx-auto grid max-w-6xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-2" id="garanties">
          <ActivityChart />

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl border border-white/10 bg-white/[0.04] p-5"
          >
            <h3 className="mb-1 text-sm font-semibold text-white">Commandes accessoires</h3>
            <p className="mb-4 text-[11px] text-white/45">Paiement sécurisé Bancontact / Mollie</p>
            <div className="space-y-3">
              {commandes.map((c, i) => (
                <motion.div
                  key={c.id}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ x: 4 }}
                  className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-3"
                >
                  <div>
                    <p className="text-sm font-medium text-white">{c.produit}</p>
                    <p className="text-[10px] text-white/40">
                      {c.id} · {c.statut}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-[#40E0D0]">{c.prix}</p>
                    {c.statut.includes('attente') && (
                      <span className="text-[10px] text-[#FF6600]">Payer →</span>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="mt-4 w-full rounded-2xl border border-[#00C9FF]/30 py-3 text-sm font-semibold text-[#00C9FF] transition-colors hover:bg-[#00C9FF]/10"
            >
              Parcourir les accessoires
            </motion.button>
          </motion.div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
          <NewsSection />
        </section>

        <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-[2rem] border border-white/10 p-6 sm:p-10"
            style={{ background: 'linear-gradient(135deg, rgba(0,123,255,0.25), rgba(123,31,162,0.3))' }}
          >
            <div
              className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full opacity-50 blur-3xl"
              style={{ background: '#40E0D0' }}
            />
            <div className="relative grid gap-6 md:grid-cols-2 md:items-center">
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#92FE9D]">
                  Reprise d’ancien appareil
                </p>
                <h2
                  className="text-2xl font-bold text-white sm:text-3xl"
                  style={{ fontFamily: "'Syne', sans-serif" }}
                >
                  Donnez une seconde vie à votre électroménager
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-white/60">
                  Déposez une demande avec photos et état. Notre équipe traite chaque dossier depuis le back-office.
                </p>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="mt-5 rounded-full px-6 py-3 text-sm font-bold text-[#0A1628]"
                  style={{ background: 'linear-gradient(90deg, #00C9FF, #92FE9D)' }}
                >
                  Démarrer une reprise
                </motion.button>
              </div>
              <div className="relative h-48 overflow-hidden rounded-2xl sm:h-56">
                <img
                  src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=900&q=80"
                  alt="Cuisine moderne reprise"
                  className="h-full w-full object-cover"
                />
                <div
                  className="absolute inset-0"
                  style={{ background: 'linear-gradient(90deg, rgba(10,22,40,0.5), transparent)' }}
                />
              </div>
            </div>
          </motion.div>
        </section>

        <AnimatePresence mode="wait">
          {tab !== 'accueil' && (
            <motion.div
              key={tab}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 flex items-end justify-center bg-black/50 p-4 backdrop-blur-sm md:items-center"
              onClick={() => setTab('accueil')}
            >
              <motion.div
                initial={{ y: 80, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 80, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-md rounded-3xl border border-white/10 p-6"
                style={{ background: '#0F2137' }}
              >
                <p className="text-xs uppercase tracking-widest text-[#40E0D0]">Navigation</p>
                <h3 className="mt-2 text-xl font-bold text-white" style={{ fontFamily: "'Syne', sans-serif" }}>
                  {tab === 'catalogue' && 'Catalogue produits'}
                  {tab === 'appareils' && 'Mes appareils'}
                  {tab === 'sav' && 'Assistance & SAV'}
                  {tab === 'compte' && 'Mon compte'}
                </h3>
                <p className="mt-2 text-sm text-white/50">
                  Démo visuelle — section accessible depuis l’accueil. Expérience PWA complète à venir.
                </p>
                <button
                  type="button"
                  onClick={() => setTab('accueil')}
                  className="mt-5 w-full rounded-2xl py-3 text-sm font-bold text-[#0A1628]"
                  style={{ background: 'linear-gradient(90deg, #00C9FF, #92FE9D)' }}
                >
                  Retour à l’accueil
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer />
      <BottomNav active={tab} onChange={setTab} />
    </div>
  );
}
