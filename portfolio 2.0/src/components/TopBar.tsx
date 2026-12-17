import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export type NavTab = 'Home' | 'About' | 'Works' | 'Blog';

interface TopBarProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  onOpenContact: () => void;
}

const NAV_ITEMS: NavTab[] = ['Home', 'About', 'Works', 'Blog'];

function formatDateTime(now: Date) {
  const dayName = now.toLocaleDateString('en-US', { weekday: 'long' });
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const dayNum = now.getDate();
  const monthName = now.toLocaleDateString('en-US', { month: 'long' });
  const year = now.getFullYear();

  return {
    dayName,
    dateLine: `${hours}:${minutes} - ${dayNum} ${monthName} ${year}`,
  };
}

export function TopBar({ activeTab, onSelectTab, onOpenContact }: TopBarProps) {
  const [clock, setClock] = useState(() => formatDateTime(new Date()));

  useEffect(() => {
    const id = window.setInterval(() => {
      setClock(formatDateTime(new Date()));
    }, 15000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-30 flex items-center justify-between gap-3 pt-3.5 sm:pt-4 lg:pt-4 2xl:pt-6 px-5 sm:px-8 lg:px-10 xl:px-12"
    >
      {/* Top-Left Floating Navigation */}
      <nav
        aria-label="Primary navigation"
        className="inline-flex items-center gap-0.5 rounded-[8px] bg-white p-1 shadow-[0_4px_20px_rgba(0,0,0,0.04)] border border-black/[0.04]"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeTab === item;
          return (
            <button
              key={item}
              type="button"
              onClick={() => onSelectTab(item)}
              className={`relative px-3 sm:px-4 py-1.5 sm:py-[7px] text-[11px] sm:text-xs font-medium rounded-[6px] transition-colors duration-200 cursor-pointer ${
                isActive ? 'text-white' : 'text-[#222222] hover:text-[#080808]'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="activeNavPill"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  className="absolute inset-0 rounded-[6px] bg-[#080808]"
                  aria-hidden="true"
                />
              )}
              <span className="relative z-10">{item}</span>
            </button>
          );
        })}
      </nav>

      {/* Top-Right Date & Contact CTA */}
      <div className="flex items-center gap-4 sm:gap-6">
        <div className="hidden md:flex flex-col text-left leading-[1.35] text-[11px] tabular-nums">
          <span className="font-medium text-[#111111]">{clock.dayName}</span>
          <span className="text-[#555555]">{clock.dateLine}</span>
        </div>

        <button
          type="button"
          onClick={onOpenContact}
          className="group inline-flex items-center gap-2.5 rounded-[7px] bg-[#080808] px-4 py-2.5 text-[11px] sm:text-xs font-medium text-white transition-all duration-200 hover:bg-[#1c1c1c] cursor-pointer shadow-[0_6px_18px_rgba(0,0,0,0.12)]"
        >
          <span>Contact Me</span>
          <ArrowUpRight
            className="h-3.5 w-3.5 text-white/90 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            strokeWidth={2}
          />
        </button>
      </div>
    </motion.header>
  );
}
