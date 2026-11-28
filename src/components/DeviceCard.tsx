import { motion } from 'framer-motion';

type Device = {
  id: number;
  nom: string;
  modele: string;
  serie: string;
  achat: string;
  garantieFin: string;
  statut: string;
  garantiePct: number;
  image: string;
};

type Props = {
  device: Device;
  index: number;
};

export default function DeviceCard({ device, index }: Props) {
  const r = 36;
  const c = 2 * Math.PI * r;
  const offset = c - (device.garantiePct / 100) * c;
  const isSav = device.statut.includes('SAV');

  return (
    <motion.article
      initial={{ opacity: 0, x: 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ delay: index * 0.1, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      className="min-w-[260px] max-w-[300px] flex-shrink-0 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] snap-center"
    >
      <div className="relative h-40 overflow-hidden">
        <motion.img
          src={device.image}
          alt={device.nom}
          className="h-full w-full object-cover"
          whileHover={{ scale: 1.08 }}
          transition={{ duration: 0.6 }}
        />
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(180deg, transparent 30%, #0A1628 100%)' }}
        />
        <span
          className="absolute left-3 top-3 rounded-full px-2.5 py-1 text-[10px] font-semibold"
          style={{
            background: isSav ? 'rgba(255,82,82,0.9)' : 'rgba(64,224,208,0.9)',
            color: isSav ? '#fff' : '#0A1628',
          }}
        >
          {device.statut}
        </span>
      </div>

      <div className="flex items-start gap-3 p-4">
        <div className="relative flex-shrink-0">
          <svg width="84" height="84" viewBox="0 0 84 84">
            <circle cx="42" cy="42" r={r} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="6" />
            <motion.circle
              cx="42"
              cy="42"
              r={r}
              fill="none"
              stroke={`url(#gradGarantie-${device.id})`}
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={c}
              initial={{ strokeDashoffset: c }}
              whileInView={{ strokeDashoffset: offset }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: 0.2 + index * 0.1, ease: 'easeOut' }}
              transform="rotate(-90 42 42)"
            />
            <defs>
              <linearGradient id={`gradGarantie-${device.id}`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#00C9FF" />
                <stop offset="100%" stopColor="#92FE9D" />
              </linearGradient>
            </defs>
            <text x="42" y="46" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="700">
              {device.garantiePct}%
            </text>
          </svg>
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="truncate text-sm font-semibold text-white">{device.nom}</h3>
          <p className="mt-0.5 text-[11px] text-white/45">{device.modele}</p>
          <p className="mt-2 truncate font-mono text-[10px] text-[#40E0D0]/70">{device.serie}</p>
          <p className="mt-2 text-[10px] text-white/40">
            Garantie jusqu’au {device.garantieFin}
          </p>
        </div>
      </div>
    </motion.article>
  );
}
