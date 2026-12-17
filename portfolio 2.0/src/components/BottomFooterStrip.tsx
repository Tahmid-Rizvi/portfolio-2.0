import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';

interface BottomFooterStripProps {
  onScrollAction: () => void;
}

export function BottomFooterStrip({ onScrollAction }: BottomFooterStripProps) {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-30 shrink-0 w-full bg-[#080808] text-white px-5 sm:px-8 lg:px-10 xl:px-12 py-2 sm:py-2.5 2xl:py-3.5"
    >
      <div className="flex items-center justify-between gap-4 text-[10px] sm:text-[11px] font-medium tracking-[0.12em] uppercase">
        <div className="flex items-center gap-2">
          <span className="text-white/90">{PORTFOLIO_DATA.locationShort}</span>
        </div>

        <button
          type="button"
          onClick={onScrollAction}
          className="group inline-flex items-center gap-2 text-white/90 hover:text-white transition-colors cursor-pointer"
        >
          <span>Scroll Down</span>
          <span className="flex h-4 w-4 items-center justify-center rounded-full bg-white text-[#080808] transition-transform duration-200 group-hover:translate-y-0.5">
            <motion.span
              animate={{ y: [-0.5, 1.5, -0.5] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              className="flex items-center justify-center"
            >
              <ArrowDown className="h-2.5 w-2.5" strokeWidth={2.5} />
            </motion.span>
          </span>
        </button>

        <div className="hidden sm:block text-white/55">
          {PORTFOLIO_DATA.secondaryTitle}
        </div>
      </div>
    </motion.footer>
  );
}
