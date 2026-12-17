import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { Code2 } from 'lucide-react';
import avatar1 from '../assets/avatar-1.jpg';
import avatar2 from '../assets/avatar-2.jpg';
import avatar3 from '../assets/avatar-3.jpg';
import avatar4 from '../assets/avatar-4.jpg';
import avatar5 from '../assets/avatar-5.jpg';
import avatar6 from '../assets/avatar-6.jpg';
import avatar7 from '../assets/avatar-7.jpg';
import avatar8 from '../assets/avatar-8.jpg';
import craftPortrait from '../assets/craft-portrait.jpg';
import { PORTFOLIO_DATA } from '../data/portfolio';

const AVATARS = [
  avatar1,
  avatar2,
  avatar3,
  avatar4,
  avatar5,
  avatar6,
  avatar7,
  avatar8,
];

const EXPO_OUT = [0.16, 1, 0.3, 1] as const;

function ScrollCountUp({
  target,
  padZero = false,
  active,
  delayMs = 200,
}: {
  target: number;
  padZero?: boolean;
  active: boolean;
  delayMs?: number;
}) {
  const prefersReduced = useReducedMotion();
  const [value, setValue] = useState(prefersReduced ? target : 0);

  useEffect(() => {
    if (!active || prefersReduced) return;
    let rafId = 0;
    const timeoutId = window.setTimeout(() => {
      const duration = 1350;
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
  }, [active, delayMs, prefersReduced, target]);

  const display = prefersReduced ? target : value;
  return <>{padZero ? String(display).padStart(2, '0') : display}+</>;
}

function LaurelAwardBadge() {
  return (
    <div
      className="inline-flex items-center gap-1.5 text-white/90 select-none"
      aria-hidden="true"
    >
      {/* Left Laurel Branch */}
      <svg width="16" height="36" viewBox="0 0 18 40" fill="none">
        <path
          d="M14 37C7 31 4 23 5 14C6 8 9 4 13 2"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <ellipse cx="6.5" cy="30" rx="3.2" ry="1.6" transform="rotate(-35 6.5 30)" fill="currentColor" />
        <ellipse cx="4.5" cy="23" rx="3.3" ry="1.6" transform="rotate(-18 4.5 23)" fill="currentColor" />
        <ellipse cx="4.8" cy="16" rx="3.2" ry="1.5" transform="rotate(5 4.8 16)" fill="currentColor" />
        <ellipse cx="7" cy="9.5" rx="3" ry="1.4" transform="rotate(25 7 9.5)" fill="currentColor" />
        <ellipse cx="10.5" cy="4.8" rx="2.4" ry="1.2" transform="rotate(42 10.5 4.8)" fill="currentColor" />
      </svg>

      <div className="text-center text-[6px] leading-[1.25] tracking-[0.06em] uppercase text-white/80 font-medium">
        <div>60 FPS</div>
        <div>CLEAN CODE</div>
        <div>UI/UX CRAFT</div>
      </div>

      {/* Right Laurel Branch */}
      <svg width="16" height="36" viewBox="0 0 18 40" fill="none">
        <path
          d="M4 37C11 31 14 23 13 14C12 8 9 4 5 2"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <ellipse cx="11.5" cy="30" rx="3.2" ry="1.6" transform="rotate(35 11.5 30)" fill="currentColor" />
        <ellipse cx="13.5" cy="23" rx="3.3" ry="1.6" transform="rotate(18 13.5 23)" fill="currentColor" />
        <ellipse cx="13.2" cy="16" rx="3.2" ry="1.5" transform="rotate(-5 13.2 16)" fill="currentColor" />
        <ellipse cx="11" cy="9.5" rx="3" ry="1.4" transform="rotate(-25 11 9.5)" fill="currentColor" />
        <ellipse cx="7.5" cy="4.8" rx="2.4" ry="1.2" transform="rotate(-42 7.5 4.8)" fill="currentColor" />
      </svg>
    </div>
  );
}

export function ShowcaseSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.22 });
  const prefersReduced = useReducedMotion();
  const active = isInView || Boolean(prefersReduced);

  return (
    <section
      id="showcase"
      ref={sectionRef}
      aria-label="Experience and impact showcase"
      className="relative w-full bg-[#080808] text-white px-5 sm:px-8 lg:px-10 pb-16 sm:pb-24 pt-6 sm:pt-10"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
        transition={{ duration: 0.75, ease: EXPO_OUT }}
        className="mx-auto w-full max-w-[1340px] rounded-[8px] border border-white/15 bg-[#080808] py-5 sm:py-6 pl-6 sm:pl-9 pr-5 sm:pr-6"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-5 items-center">
          {/* Left Typography + Floating Frosted Dark Glass Badges */}
          <div className="lg:col-span-4 flex flex-col justify-between py-1">
            <div className="relative w-fit pr-8 sm:pr-10">
              <h2 className="font-sans text-[2rem] sm:text-[2.35rem] lg:text-[2.3rem] xl:text-[2.65rem] font-normal tracking-[-0.035em] leading-[1.03] text-white">
                <span className="block overflow-hidden">
                  <motion.span
                    initial={{ y: '105%' }}
                    animate={active ? { y: '0%' } : { y: '105%' }}
                    transition={{ duration: 0.65, delay: 0.08, ease: EXPO_OUT }}
                    className="block"
                  >
                    Crafted for
                  </motion.span>
                </span>
                <span className="block overflow-hidden">
                  <motion.span
                    initial={{ y: '105%' }}
                    animate={active ? { y: '0%' } : { y: '105%' }}
                    transition={{ duration: 0.65, delay: 0.14, ease: EXPO_OUT }}
                    className="block"
                  >
                    Seamless &amp;
                  </motion.span>
                </span>
                <span className="block overflow-hidden">
                  <motion.span
                    initial={{ y: '105%' }}
                    animate={active ? { y: '0%' } : { y: '105%' }}
                    transition={{ duration: 0.65, delay: 0.2, ease: EXPO_OUT }}
                    className="block"
                  >
                    High-Impact
                  </motion.span>
                </span>
                <span className="block overflow-hidden">
                  <motion.span
                    initial={{ y: '105%' }}
                    animate={active ? { y: '0%' } : { y: '105%' }}
                    transition={{ duration: 0.65, delay: 0.26, ease: EXPO_OUT }}
                    className="block"
                  >
                    Experiences
                  </motion.span>
                </span>
              </h2>

              {/* Top-Right Floating Dark Frosted Glass Asterisk Square */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8, rotate: -35 }}
                animate={
                  active
                    ? { opacity: 1, scale: 1, rotate: 0 }
                    : { opacity: 0, scale: 0.8, rotate: -35 }
                }
                transition={{ duration: 0.65, delay: 0.28, ease: EXPO_OUT }}
                className="absolute -top-1 right-0 flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-[7px] bg-gradient-to-br from-white/[0.18] via-white/[0.08] to-white/[0.03] backdrop-blur-md border border-white/15 shadow-[0_14px_34px_rgba(0,0,0,0.65)] select-none"
                aria-hidden="true"
              >
                <span className="text-white text-xl leading-none font-light">&#10035;</span>
              </motion.div>

              {/* Bottom-Left Overlapping Dark Frosted Glass Code Square */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8, y: 8 }}
                animate={
                  active
                    ? { opacity: 1, scale: 1, y: 0 }
                    : { opacity: 0, scale: 0.8, y: 8 }
                }
                transition={{ duration: 0.65, delay: 0.34, ease: EXPO_OUT }}
                className="absolute -bottom-2.5 left-10 sm:left-12 flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-[7px] bg-gradient-to-br from-white/[0.2] via-white/[0.1] to-white/[0.04] backdrop-blur-md border border-white/15 shadow-[0_16px_38px_rgba(0,0,0,0.75)] select-none"
                aria-hidden="true"
              >
                <Code2 className="h-5 w-5 text-white" strokeWidth={2} />
              </motion.div>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.6, delay: 0.38, ease: EXPO_OUT }}
              className="mt-6 lg:mt-8 max-w-[255px] text-[10.5px] sm:text-[11px] leading-[1.45] text-white/60"
            >
              {PORTFOLIO_DATA.shortIntroduction}
            </motion.p>
          </div>

          {/* Right Bento Grid matching Orvante Proportions (compact square cards) */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.18fr_1.18fr_0.74fr] gap-3 items-stretch">
            {/* Card 1: Light Grey Card (#E5E5E5) with 8 Avatars + 35+ (left) & Label (right) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.7, delay: 0.18, ease: EXPO_OUT }}
              className="rounded-[4px] bg-[#E5E5E5] text-[#080808] p-4 sm:p-5 flex flex-col justify-between lg:h-[250px] xl:h-[275px]"
            >
              <div className="grid grid-cols-4 gap-2 sm:gap-2.5 px-1 pt-0.5">
                {AVATARS.map((src, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={
                      active ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }
                    }
                    transition={{
                      duration: 0.45,
                      delay: 0.25 + idx * 0.055,
                      ease: EXPO_OUT,
                    }}
                    className="aspect-square overflow-hidden rounded-full bg-[#D8D8D8]"
                  >
                    <img
                      src={src}
                      alt={`Collaborator portrait ${idx + 1}`}
                      className="h-full w-full object-cover grayscale contrast-[1.06] scale-[1.08]"
                      loading="lazy"
                    />
                  </motion.div>
                ))}
              </div>

              <div className="mt-8 lg:mt-auto pt-3 flex items-end justify-between gap-2">
                <div className="font-display text-[2rem] sm:text-[2.2rem] font-normal tracking-[-0.03em] leading-none text-[#080808] tabular-nums">
                  <ScrollCountUp target={35} active={active} delayMs={220} />
                </div>
                <div className="text-right text-[9.5px] leading-[1.25] font-medium text-[#555555]">
                  <div>Projects</div>
                  <div>Shipped</div>
                </div>
              </div>
            </motion.div>

            {/* Card 2: Dark Charcoal Card (#202020) with 04+ & Laurel Wreath Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.7, delay: 0.26, ease: EXPO_OUT }}
              className="rounded-[4px] bg-[#202020] text-white p-4 sm:p-5 flex flex-col justify-between lg:h-[250px] xl:h-[275px]"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="font-display text-[2rem] sm:text-[2.2rem] font-normal tracking-[-0.03em] leading-none tabular-nums">
                    <ScrollCountUp target={4} padZero active={active} delayMs={280} />
                  </div>
                  <div className="mt-1.5 text-[9.5px] font-medium text-white/55">
                    {PORTFOLIO_DATA.achievements.yearsTitle}
                  </div>
                </div>

                <LaurelAwardBadge />
              </div>

              <div className="mt-8 lg:mt-auto pt-3">
                <p className="text-[10.5px] leading-[1.45] text-white/65 max-w-[205px]">
                  {PORTFOLIO_DATA.achievements.yearsSubtitle} — {PORTFOLIO_DATA.achievements.projectsSubtitle}.
                </p>
              </div>
            </motion.div>

            {/* Card 3: Narrower Vertical Portrait Card preserving original steel-blue tone */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.75, delay: 0.34, ease: EXPO_OUT }}
              className="group sm:col-span-2 lg:col-span-1 relative overflow-hidden rounded-[4px] bg-[#141414] min-h-[240px] lg:h-[250px] xl:h-[275px]"
            >
              <motion.img
                src={craftPortrait}
                alt="Editorial side-profile portrait"
                initial={{ scale: 1.08 }}
                animate={active ? { scale: 1 } : { scale: 1.08 }}
                transition={{ duration: 1.05, delay: 0.3, ease: EXPO_OUT }}
                className="absolute inset-0 h-full w-full object-cover object-[42%_center] transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                loading="lazy"
              />
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
