import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import cardPortrait from '../assets/card-portrait.jpg';
import { PORTFOLIO_DATA } from '../data/portfolio';

interface HeroLeftColumnProps {
  onOpenContact: () => void;
  onOpenExpertise: () => void;
  highlightSection: 'about' | 'works' | null;
}

const COMPACT_SKILLS = ['React', 'GSAP', 'Figma', 'JavaScript', 'HTML5', 'CSS3'] as const;
const EXPO_OUT = [0.16, 1, 0.3, 1] as const;

function CountUpNumber({
  target,
  padZero = false,
  delayMs = 550,
}: {
  target: number;
  padZero?: boolean;
  delayMs?: number;
}) {
  const prefersReduced = useReducedMotion();
  const [value, setValue] = useState(prefersReduced ? target : 0);

  useEffect(() => {
    if (prefersReduced) return;
    let rafId = 0;
    const timeoutId = window.setTimeout(() => {
      const duration = 1150;
      const start = performance.now();
      const step = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        setValue(Math.round(eased * target));
        if (t < 1) rafId = window.requestAnimationFrame(step);
      };
      rafId = window.requestAnimationFrame(step);
    }, delayMs);

    return () => {
      window.clearTimeout(timeoutId);
      window.cancelAnimationFrame(rafId);
    };
  }, [target, delayMs, prefersReduced]);

  const displayValue = prefersReduced ? target : value;
  const formatted = padZero ? String(displayValue).padStart(2, '0') : String(displayValue);
  return <>{formatted}+</>;
}

export function HeroLeftColumn({
  onOpenContact,
  onOpenExpertise,
  highlightSection,
}: HeroLeftColumnProps) {
  return (
    <div className="relative z-20 flex flex-col justify-between h-full">
      {/* Upper Editorial Headline & Intro */}
      <div className="pt-1 lg:pt-1.5 2xl:pt-4">
        <div className="inline-flex items-start gap-2 sm:gap-2.5">
          <h1 className="font-display text-[2.3rem] sm:text-[2.85rem] lg:text-[clamp(2.25rem,5.5vh,3.95rem)] font-bold tracking-[-0.045em] leading-[0.9] text-[#080808] uppercase select-none">
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: '108%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.75, delay: 0.06, ease: EXPO_OUT }}
                className="block"
              >
                Creative
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: '108%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.75, delay: 0.14, ease: EXPO_OUT }}
                className="block"
              >
                Engineer
              </motion.span>
            </span>
          </h1>
          <motion.span
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.28, ease: EXPO_OUT }}
            className="mt-1 text-[10px] sm:text-[11px] font-medium tracking-tight text-[#444444]"
          >
            (&lsquo;19)
          </motion.span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.34, ease: EXPO_OUT }}
          className={`mt-3 lg:mt-[1.8vh] transition-all duration-300 ${
            highlightSection === 'about'
              ? 'ring-1 ring-[#080808]/25 bg-white/50 rounded-lg p-2.5 -m-2.5'
              : ''
          }`}
        >
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#080808]" aria-hidden="true" />
            <span className="text-[10px] font-medium tracking-[0.06em] text-[#333333] uppercase">
              (About)
            </span>
          </div>

          <p className="mt-1.5 lg:mt-[1vh] max-w-[245px] text-[11px] 2xl:text-[12px] leading-[1.4] text-[#3D3D3D]">
            {PORTFOLIO_DATA.shortIntroduction}
          </p>

          <motion.button
            type="button"
            onClick={onOpenContact}
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
            className="group mt-2.5 lg:mt-[1.8vh] inline-flex items-center gap-2.5 rounded-[6px] bg-[#080808] px-3.5 py-2 text-[11px] font-medium text-white transition-colors duration-200 hover:bg-[#1e1e1e] cursor-pointer shadow-[0_6px_18px_rgba(0,0,0,0.12)]"
          >
            <span>{PORTFOLIO_DATA.secondaryCta}</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 text-white/90 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={2}
            />
          </motion.button>
        </motion.div>
      </div>

      {/* Bottom-Left Dual Compact Black Cards */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.48, ease: EXPO_OUT }}
        className={`mt-5 lg:mt-2 w-fit rounded-[11px] bg-[#F2F2F2]/85 backdrop-blur-sm border border-black/[0.08] p-[5px] flex flex-row gap-[5px] shadow-[0_12px_32px_rgba(0,0,0,0.07)] transition-all duration-300 ${
          highlightSection === 'works' ? 'ring-2 ring-[#080808]' : ''
        }`}
      >
        {/* Card One: 04+ Years of Mastery */}
        <div className="w-[138px] sm:w-[146px] 2xl:w-[164px] rounded-[8px] bg-[#080808] text-white p-2.5 2xl:p-3.5 flex flex-col justify-between">
          <div>
            <div className="font-display text-[21px] 2xl:text-[26px] font-bold tracking-tight leading-none tabular-nums">
              <CountUpNumber target={4} padZero delayMs={520} />
            </div>
            <div className="mt-1 text-[8.5px] 2xl:text-[9.5px] text-white/65 leading-tight">
              {PORTFOLIO_DATA.achievements.yearsTitle}
            </div>

            <div className="mt-2 2xl:mt-3 grid grid-cols-2 gap-x-1.5 gap-y-1">
              {COMPACT_SKILLS.map((skill) => (
                <div
                  key={skill}
                  className="flex items-center gap-1 text-[8.5px] 2xl:text-[9px] text-white/80 font-medium truncate"
                >
                  <span
                    className="h-1.5 w-1.5 shrink-0 rounded-full border border-white/60"
                    aria-hidden="true"
                  />
                  <span className="truncate">{skill}</span>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenExpertise}
            className="group mt-2 2xl:mt-3 w-full inline-flex items-center justify-center gap-1.5 rounded-[5px] bg-white px-2 py-1.5 text-[9px] font-semibold text-[#080808] transition-colors duration-200 hover:bg-white/90 cursor-pointer"
          >
            <span>{PORTFOLIO_DATA.primaryCta}</span>
            <ArrowUpRight
              className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={2.2}
            />
          </button>
        </div>

        {/* Card Two: Secondary Portrait & 35+ Projects Shipped */}
        <div className="group relative w-[122px] sm:w-[128px] 2xl:w-[144px] rounded-[8px] bg-[#080808] text-white overflow-hidden flex flex-col justify-between p-2.5">
          <img
            src={cardPortrait}
            alt="Tahmid Tanvir Rizvi wearing a black cap and hooded jacket"
            className="absolute inset-0 h-full w-full object-cover object-[50%_18%] scale-[1.06] grayscale contrast-[1.08] transition-transform duration-700 ease-out group-hover:scale-[1.11]"
            loading="eager"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/45"
            aria-hidden="true"
          />

          <div className="relative z-10 flex items-center justify-between text-[7.5px] uppercase tracking-[0.08em] text-white/75 font-medium">
            <span>UI/UX</span>
            <span>Dhaka</span>
          </div>

          <div className="relative z-10 mt-auto pt-6 lg:pt-[4.5vh] text-right">
            <div className="font-display text-[19px] 2xl:text-[23px] font-bold tracking-tight leading-none tabular-nums">
              <CountUpNumber target={35} delayMs={560} />
            </div>
            <div className="mt-0.5 text-[8px] 2xl:text-[8.5px] text-white/80 leading-tight">
              {PORTFOLIO_DATA.achievements.projectsTitle}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
