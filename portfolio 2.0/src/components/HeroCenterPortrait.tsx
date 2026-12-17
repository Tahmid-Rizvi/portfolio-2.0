import { useEffect } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import heroPortrait from '../assets/hero-portrait.png';
import { PORTFOLIO_DATA } from '../data/portfolio';

interface HeroCenterPortraitProps {
  onOpenMenu: () => void;
}

const FEATURED_DISCIPLINES = ['React', 'Figma', 'GSAP'] as const;
const EXPO_OUT = [0.16, 1, 0.3, 1] as const;

export function HeroCenterPortrait({ onOpenMenu }: HeroCenterPortraitProps) {
  const prefersReduced = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const parallaxX = useSpring(rawX, { stiffness: 120, damping: 24 });
  const parallaxY = useSpring(rawY, { stiffness: 120, damping: 24 });

  useEffect(() => {
    if (prefersReduced) return;
    const handleMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * -10;
      const ny = (e.clientY / window.innerHeight - 0.5) * -6;
      rawX.set(nx);
      rawY.set(ny);
    };
    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, [prefersReduced, rawX, rawY]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 1.03, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 0.05, ease: EXPO_OUT }}
      className="pointer-events-none relative mx-auto mt-6 flex w-full items-end justify-center lg:absolute lg:inset-x-0 lg:bottom-0 lg:top-0 lg:mt-0 lg:z-10"
    >
      {/* Portrait Container */}
      <div className="relative flex h-[400px] sm:h-[480px] lg:h-[96%] w-full max-w-[960px] items-end justify-center">
        <motion.img
          src={heroPortrait}
          alt="Tahmid Tanvir Rizvi wearing a black jacket in rear three-quarter profile"
          style={prefersReduced ? undefined : { x: parallaxX, y: parallaxY }}
          className="h-full w-auto max-w-none select-none object-contain object-bottom grayscale contrast-[1.06] will-change-transform"
          draggable={false}
        />

        {/* Center Dark Frosted Brand Bar across the Jacket */}
        <motion.div
          initial={{ opacity: 0, y: 14, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.46, ease: EXPO_OUT }}
          className="pointer-events-auto absolute bottom-[36%] left-1/2 -translate-x-1/2 flex w-[250px] sm:w-[300px] xl:w-[340px] items-center justify-between rounded-[6px] bg-[#0B0B0B]/88 px-4 py-2.5 sm:px-5 sm:py-3 xl:px-6 xl:py-3.5 backdrop-blur-md border border-white/[0.08] shadow-[0_18px_40px_rgba(0,0,0,0.28)]"
        >
          <div className="flex items-center gap-3.5">
            {/* Minimal Geometric Monogram */}
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="text-white shrink-0"
            >
              <path
                d="M12 3L21 20H15.5L12 13L8.5 20H3L12 3Z"
                fill="currentColor"
              />
            </svg>
            <span className="font-display text-[12px] sm:text-[14px] font-medium tracking-[0.22em] text-white uppercase whitespace-nowrap">
              {PORTFOLIO_DATA.brandMarkName}
            </span>
          </div>

          <button
            type="button"
            onClick={onOpenMenu}
            aria-label="Open portfolio overview"
            className="group flex flex-col justify-center gap-[5px] p-1.5 -mr-1.5 cursor-pointer"
          >
            <span className="block h-[1.5px] w-6 bg-white/85 transition-all duration-200 group-hover:w-7 group-hover:bg-white" />
            <span className="block h-[1.5px] w-6 bg-white/85 transition-all duration-200 group-hover:w-5 group-hover:bg-white" />
          </button>
        </motion.div>

        {/* Bottom-of-Portrait Three Discipline Labels */}
        <div className="pointer-events-auto absolute bottom-3.5 sm:bottom-5 left-1/2 -translate-x-1/2 flex w-[230px] sm:w-[310px] xl:w-[380px] items-center justify-between px-2">
          {FEATURED_DISCIPLINES.map((item, idx) => (
            <motion.span
              key={item}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.56 + idx * 0.08, ease: EXPO_OUT }}
              className="font-display text-[11px] sm:text-[13px] font-medium tracking-[0.04em] text-white/90"
            >
              {item}
            </motion.span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
