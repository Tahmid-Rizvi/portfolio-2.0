import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import heroPortrait from '../assets/hero-portrait.png';
import { PORTFOLIO_DATA } from '../data/portfolio';

interface HeroRightColumnProps {
  onOpenExpertise: () => void;
}

const EXPO_OUT = [0.16, 1, 0.3, 1] as const;

export function HeroRightColumn({ onOpenExpertise }: HeroRightColumnProps) {
  return (
    <div className="relative z-20 flex flex-col justify-between h-full items-stretch lg:items-end">
      {/* Upper-Right Availability Status Pill */}
      <motion.div
        initial={{ opacity: 0, x: 24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.65, delay: 0.48, ease: EXPO_OUT }}
        className="pt-1 sm:pt-2 lg:pt-4 flex justify-start lg:justify-end"
      >
        <div className="inline-flex items-center gap-2.5 rounded-full bg-[#F5F5F5] pl-1.5 pr-4 py-1.5 border border-black/[0.05] shadow-[0_6px_22px_rgba(0,0,0,0.04)]">
          <span
            className="relative flex h-6 w-6 items-center justify-center rounded-full bg-[#080808]"
            aria-hidden="true"
          >
            <motion.span
              animate={{ scale: [1, 1.18, 1], opacity: [0.85, 0.45, 0.85] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
              className="flex h-2.5 w-2.5 items-center justify-center rounded-full border border-white/85"
            >
              <span className="h-1 w-1 rounded-full bg-white" />
            </motion.span>
          </span>
          <span className="text-[11px] font-medium text-[#111111]">
            {PORTFOLIO_DATA.status}
          </span>
        </div>
      </motion.div>

      {/* Middle-Right Availability Message */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.65, delay: 0.56, ease: EXPO_OUT }}
        className="my-5 lg:my-0 text-left lg:text-right text-[11px] leading-[1.45] text-[#333333]"
      >
        <div>Available for</div>
        <div className="font-medium text-[#151515]">
          <span className="mr-1.5" aria-hidden="true">
            •
          </span>
          Full-time &amp; Freelance
        </div>
      </motion.div>

      {/* Lower-Right Featured Craft Preview */}
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.62, ease: EXPO_OUT }}
        className="w-full max-w-[205px] xl:max-w-[230px] 2xl:max-w-[260px]"
      >
        <div className="text-[10px] font-medium text-[#555555]">
          {PORTFOLIO_DATA.secondaryTitle}
        </div>
        <div className="mt-0.5 flex items-center justify-between gap-2">
          <h2 className="font-display text-[15px] 2xl:text-[17px] font-semibold tracking-[-0.02em] text-[#080808]">
            Design &amp; Motion
          </h2>
          <span className="rounded-full bg-[#080808] px-2.5 py-0.5 text-[9.5px] font-medium text-white tabular-nums">
            2026
          </span>
        </div>

        <motion.button
          type="button"
          onClick={onOpenExpertise}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.99 }}
          aria-label="Inspect skills and expertise"
          className="group relative mt-2 block w-full overflow-hidden rounded-[6px] bg-[#D8D8D8] aspect-[16/8.2] text-left cursor-pointer shadow-[0_12px_28px_rgba(0,0,0,0.12)]"
        >
          {/* Editorial Motion-Blurred Portrait + Folded White Ribbon Matching Reference */}
          <motion.svg
            viewBox="0 0 320 165"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            animate={{ scale: [1, 1.025, 1] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.05]"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="studioBg" x1="0" y1="0" x2="320" y2="165" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#CFCFCF" />
                <stop offset="52%" stopColor="#DFDFDF" />
                <stop offset="100%" stopColor="#EBEBEB" />
              </linearGradient>

              <filter id="editorialMotionBlur" x="-25%" y="-15%" width="150%" height="130%">
                <feGaussianBlur in="SourceGraphic" stdDeviation="9 1.6" />
              </filter>

              <filter id="softEdgeBlur" x="-15%" y="-15%" width="130%" height="130%">
                <feGaussianBlur in="SourceGraphic" stdDeviation="3.5" />
              </filter>

              <linearGradient id="foldTop" x1="0" y1="30" x2="115" y2="95" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#EAEAEA" />
                <stop offset="65%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="#DCDCDC" />
              </linearGradient>

              <linearGradient id="foldMain" x1="5" y1="78" x2="210" y2="170" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="55%" stopColor="#F2F2F2" />
                <stop offset="100%" stopColor="#C9C9C9" />
              </linearGradient>

              <linearGradient id="darkShadowSweep" x1="20" y1="60" x2="275" y2="165" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#050505" />
                <stop offset="65%" stopColor="#141414" />
                <stop offset="100%" stopColor="#1E1E1E" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Light Studio Backdrop */}
            <rect width="320" height="165" fill="url(#studioBg)" />

            {/* Dark Sweep Underlay */}
            <path
              d="M-10 86C48 64 118 46 185 52C232 56 268 106 312 168H-10V86Z"
              fill="url(#darkShadowSweep)"
              filter="url(#softEdgeBlur)"
            />

            {/* Motion-Blurred Editorial Coat & Profile Silhouette */}
            <g filter="url(#editorialMotionBlur)" opacity="0.96">
              <image
                href={heroPortrait}
                x="58"
                y="-18"
                width="225"
                height="190"
                preserveAspectRatio="xMidYMin slice"
                style={{ filter: 'grayscale(100%) contrast(1.45) brightness(0.72)' }}
              />
            </g>

            {/* Sharp Crisp Silhouette Accent Near Shoulder */}
            <g opacity="0.55">
              <image
                href={heroPortrait}
                x="72"
                y="-18"
                width="205"
                height="185"
                preserveAspectRatio="xMidYMin slice"
                style={{ filter: 'grayscale(100%) contrast(1.5) brightness(0.62)' }}
              />
            </g>

            {/* Deep Diagonal Shadow Underneath Folded White Ribbon */}
            <path
              d="M-5 88L95 72L218 168H-5V88Z"
              fill="#070707"
              fillOpacity="0.92"
            />

            {/* Crisp Folded Architectural White Paper / Ribbon */}
            <path
              d="M-8 32L86 64L16 86L-8 64Z"
              fill="url(#foldTop)"
            />
            <path
              d="M86 64L214 168H186L68 78L16 86L86 64Z"
              fill="url(#foldMain)"
            />
            {/* Crisp Crease Highlight */}
            <path
              d="M-8 34L86 64L16 86"
              stroke="#0D0D0D"
              strokeOpacity="0.22"
              strokeWidth="0.9"
            />

            {/* Bottom Metallic Progress Bar Rule */}
            <rect x="26" y="151" width="268" height="2" rx="1" fill="#0B0B0B" fillOpacity="0.45" />
            <rect x="26" y="151" width="128" height="2" rx="1" fill="#FFFFFF" fillOpacity="0.92" />
          </motion.svg>

          {/* Offset Soft Grey Circular Arrow Button Matching Reference Placement */}
          <span className="absolute right-[24%] top-[33%] flex h-10 w-10 items-center justify-center rounded-full bg-[#686868]/78 backdrop-blur-[3px] text-white shadow-[0_6px_16px_rgba(0,0,0,0.2)] transition-all duration-200 group-hover:scale-105 group-hover:bg-[#080808]">
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={2}
            />
          </span>
        </motion.button>
      </motion.div>
    </div>
  );
}
