import { motion } from 'framer-motion';

const tabs = [
  {
    id: 'accueil',
    label: 'Accueil',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M3 10.5 12 3l9 7.5V21a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1v-10.5z" />
      </svg>
    ),
  },
  {
    id: 'catalogue',
    label: 'Catalogue',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
      </svg>
    ),
  },
  {
    id: 'appareils',
    label: 'Appareils',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="6" y="2" width="12" height="20" rx="2" />
        <path d="M10 18h4" />
      </svg>
    ),
  },
  {
    id: 'sav',
    label: 'SAV',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z" />
      </svg>
    ),
  },
  {
    id: 'compte',
    label: 'Compte',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21c1.5-4 5-6 8-6s6.5 2 8 6" />
      </svg>
    ),
  },
];

type Props = {
  active: string;
  onChange: (id: string) => void;
};

export default function BottomNav({ active, onChange }: Props) {
  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 border-t border-white/10 px-2 pb-[env(safe-area-inset-bottom)] md:hidden"
      style={{ background: 'rgba(10, 22, 40, 0.94)', backdropFilter: 'blur(16px)' }}
    >
      <div className="mx-auto flex max-w-lg items-center justify-between py-2">
        {tabs.map((tab) => {
          const isActive = active === tab.id;
          return (
            <motion.button
              key={tab.id}
              type="button"
              onClick={() => onChange(tab.id)}
              whileTap={{ scale: 0.9 }}
              className="relative flex flex-1 flex-col items-center gap-0.5 py-1"
            >
              {isActive && (
                <motion.span
                  layoutId="tabGlow"
                  className="absolute -top-2 h-1 w-8 rounded-full"
                  style={{ background: 'linear-gradient(90deg, #00C9FF, #92FE9D)' }}
                />
              )}
              <span style={{ color: isActive ? '#40E0D0' : 'rgba(255,255,255,0.4)' }}>{tab.icon}</span>
              <span
                className="text-[10px] font-medium"
                style={{ color: isActive ? '#40E0D0' : 'rgba(255,255,255,0.4)' }}
              >
                {tab.label}
              </span>
            </motion.button>
          );
        })}
      </div>
    </nav>
  );
}
