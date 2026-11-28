import { motion } from 'framer-motion';
import { actualites, tutoriels } from '../data/mock';

export default function NewsSection() {
  return (
    <div className="space-y-8">
      <section id="actualites">
        <div className="mb-4 flex items-end justify-between">
          <div>
            <h2
              className="text-xl font-bold text-white sm:text-2xl"
              style={{ fontFamily: "'Syne', sans-serif" }}
            >
              Actualités
            </h2>
            <p className="text-sm text-white/45">Restez informé de vos appareils</p>
          </div>
        </div>

        <div className="flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory scrollbar-hide">
          {actualites.map((a, i) => (
            <motion.article
              key={a.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="min-w-[260px] max-w-[300px] flex-shrink-0 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] snap-center sm:min-w-[280px]"
            >
              <div className="relative h-36 overflow-hidden">
                <motion.img
                  src={a.image}
                  alt={a.titre}
                  className="h-full w-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                />
                <div
                  className="absolute inset-0"
                  style={{ background: 'linear-gradient(180deg, transparent, rgba(10,22,40,0.85))' }}
                />
                <span className="absolute bottom-3 left-3 rounded-full bg-black/40 px-2 py-0.5 text-[10px] text-[#40E0D0] backdrop-blur-sm">
                  {a.date}
                </span>
              </div>
              <div className="p-4">
                <h3 className="text-sm font-semibold text-white">{a.titre}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-white/50">{a.extrait}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="académie">
        <div className="mb-4">
          <h2
            className="text-xl font-bold text-white sm:text-2xl"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            Académie
          </h2>
          <p className="text-sm text-white/45">Tutoriels vidéo & guides PDF</p>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          {tutoriels.map((t, i) => (
            <motion.button
              key={t.id}
              type="button"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group relative overflow-hidden rounded-2xl border border-white/10 text-left"
            >
              <img src={t.image} alt={t.titre} className="h-32 w-full object-cover sm:h-36" />
              <div
                className="absolute inset-0 flex flex-col justify-end p-3"
                style={{ background: 'linear-gradient(180deg, transparent 20%, rgba(10,22,40,0.92))' }}
              >
                <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-full bg-white/15 backdrop-blur-md transition-transform group-hover:scale-110">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="#40E0D0">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
                <p className="text-sm font-semibold text-white">{t.titre}</p>
                <p className="text-[10px] text-[#40E0D0]">{t.duree}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </section>
    </div>
  );
}
