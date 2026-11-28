import { motion } from 'framer-motion';
import { statsMensuelles } from '../data/mock';

export default function ActivityChart() {
  const max = Math.max(...statsMensuelles.flatMap((s) => [s.sav, s.commandes]), 1);
  const h = 120;
  const w = 280;
  const pad = 20;
  const gap = (w - pad * 2) / statsMensuelles.length;

  const pathCommandes = statsMensuelles
    .map((s, i) => {
      const x = pad + i * gap + gap / 2;
      const y = h - pad - (s.commandes / max) * (h - pad * 2);
      return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
    })
    .join(' ');

  const pathSav = statsMensuelles
    .map((s, i) => {
      const x = pad + i * gap + gap / 2;
      const y = h - pad - (s.sav / max) * (h - pad * 2);
      return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
    })
    .join(' ');

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-5"
    >
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-white">Activité récente</h3>
          <p className="text-[11px] text-white/45">SAV & commandes accessoires</p>
        </div>
        <div className="flex gap-3 text-[10px]">
          <span className="flex items-center gap-1.5 text-white/60">
            <span className="h-2 w-2 rounded-full" style={{ background: '#00C9FF' }} />
            Commandes
          </span>
          <span className="flex items-center gap-1.5 text-white/60">
            <span className="h-2 w-2 rounded-full" style={{ background: '#7B1FA2' }} />
            SAV
          </span>
        </div>
      </div>

      <div className="w-full overflow-x-auto">
        <svg viewBox={`0 0 ${w} ${h}`} className="mx-auto h-36 w-full max-w-md">
          {[0, 1, 2, 3].map((i) => (
            <line
              key={i}
              x1={pad}
              x2={w - pad}
              y1={pad + i * ((h - pad * 2) / 3)}
              y2={pad + i * ((h - pad * 2) / 3)}
              stroke="rgba(255,255,255,0.06)"
            />
          ))}
          <motion.path
            d={pathCommandes}
            fill="none"
            stroke="#00C9FF"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, ease: 'easeInOut' }}
          />
          <motion.path
            d={pathSav}
            fill="none"
            stroke="#7B1FA2"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, delay: 0.2, ease: 'easeInOut' }}
          />
          {statsMensuelles.map((s, i) => {
            const x = pad + i * gap + gap / 2;
            const yC = h - pad - (s.commandes / max) * (h - pad * 2);
            const yS = h - pad - (s.sav / max) * (h - pad * 2);
            return (
              <g key={s.mois}>
                <motion.circle
                  cx={x}
                  cy={yC}
                  r="4"
                  fill="#00C9FF"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.8 + i * 0.08 }}
                />
                <motion.circle
                  cx={x}
                  cy={yS}
                  r="4"
                  fill="#7B1FA2"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 1 + i * 0.08 }}
                />
                <text x={x} y={h - 4} textAnchor="middle" fill="rgba(255,255,255,0.4)" fontSize="9">
                  {s.mois}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </motion.div>
  );
}
