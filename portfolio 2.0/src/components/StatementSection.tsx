import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';

const MAIN_STATEMENT =
  'I believe the finest digital experiences are built through clean code, not just visuals. Every interface is crafted to load instantaneously, move at sixty frames, and deliver seamless user impact.';

const SUB_STATEMENT =
  'Frontend architecture and UI/UX craft, from design systems to 60 FPS motion.';

const MAIN_WORDS = MAIN_STATEMENT.split(' ');
const SUB_WORDS = SUB_STATEMENT.split(' ');

export function StatementSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.25 });
  const prefersReduced = useReducedMotion();

  const shouldAnimate = isInView || Boolean(prefersReduced);

  return (
    <section
      id="statement"
      ref={sectionRef}
      aria-label="Design philosophy"
      className="relative w-full min-h-[78vh] lg:min-h-[86vh] bg-[#080808] text-white flex flex-col items-center justify-center px-6 sm:px-10 lg:px-12 py-20 sm:py-28"
    >
      <div className="mx-auto flex w-full max-w-[740px] flex-col items-center text-center">
        {/* Main 5-line Editorial Statement with Orvante Sequential Word Illumination */}
        <p className="font-sans text-[1.35rem] sm:text-[1.85rem] lg:text-[2.2rem] xl:text-[2.45rem] font-normal tracking-[-0.025em] leading-[1.22]">
          {MAIN_WORDS.map((word, idx) => {
            const delay = prefersReduced ? 0 : 0.12 + idx * 0.065;
            return (
              <motion.span
                key={`${word}-${idx}`}
                initial={{ color: prefersReduced ? '#FFFFFF' : '#6A6A6A' }}
                animate={{ color: shouldAnimate ? '#FFFFFF' : '#6A6A6A' }}
                transition={{
                  duration: prefersReduced ? 0 : 0.45,
                  delay,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="inline-block mr-[0.25em]"
              >
                {word}
              </motion.span>
            );
          })}
        </p>

        {/* Small 2-line Subtitle */}
        <p className="mt-12 sm:mt-16 lg:mt-20 max-w-[310px] text-[10.5px] sm:text-[11.5px] font-normal leading-[1.55] tracking-[-0.005em]">
          {SUB_WORDS.map((word, idx) => {
            const delay = prefersReduced ? 0 : 0.35 + idx * 0.11;
            return (
              <motion.span
                key={`${word}-${idx}`}
                initial={{ color: prefersReduced ? '#F5F5F5' : '#6A6A6A' }}
                animate={{ color: shouldAnimate ? '#F5F5F5' : '#6A6A6A' }}
                transition={{
                  duration: prefersReduced ? 0 : 0.45,
                  delay,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="inline-block mr-[0.26em]"
              >
                {word}
              </motion.span>
            );
          })}
        </p>
      </div>
    </section>
  );
}
