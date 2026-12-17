import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, X } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';

export type DrawerMode = 'contact' | 'expertise' | null;

interface EditorialDrawerProps {
  mode: DrawerMode;
  onClose: () => void;
  onSwitchMode: (mode: Exclude<DrawerMode, null>) => void;
}

export function EditorialDrawer({ mode, onClose, onSwitchMode }: EditorialDrawerProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!mode) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mode, onClose]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_DATA.contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${PORTFOLIO_DATA.contact.email}`;
    }
  };

  return (
    <AnimatePresence>
      {mode && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/45 backdrop-blur-[3px] p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={mode === 'contact' ? 'Contact information' : 'Expertise and skills'}
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[560px] rounded-[12px] bg-[#0B0B0B] text-white border border-white/10 p-5 sm:p-7 shadow-[0_28px_80px_rgba(0,0,0,0.45)]"
          >
            {/* Header & Mode Switch */}
            <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
              <div className="inline-flex items-center rounded-[7px] bg-white/[0.06] p-1">
                <button
                  type="button"
                  onClick={() => onSwitchMode('expertise')}
                  className={`px-3 py-1.5 rounded-[5px] text-[11px] font-medium transition-colors cursor-pointer ${
                    mode === 'expertise'
                      ? 'bg-white text-[#080808]'
                      : 'text-white/70 hover:text-white'
                  }`}
                >
                  Expertise &amp; Stack
                </button>
                <button
                  type="button"
                  onClick={() => onSwitchMode('contact')}
                  className={`px-3 py-1.5 rounded-[5px] text-[11px] font-medium transition-colors cursor-pointer ${
                    mode === 'contact'
                      ? 'bg-white text-[#080808]'
                      : 'text-white/70 hover:text-white'
                  }`}
                >
                  Contact
                </button>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close overlay"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/[0.08] text-white/80 hover:bg-white hover:text-[#080808] transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {mode === 'expertise' ? (
              <div className="mt-5 space-y-5">
                <div className="flex items-baseline justify-between gap-4">
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.12em] text-white/50">
                      {PORTFOLIO_DATA.fullName}
                    </div>
                    <h3 className="mt-1 font-display text-xl font-semibold tracking-tight">
                      {PORTFOLIO_DATA.professionalTitle}
                    </h3>
                  </div>
                  <span className="text-[11px] text-white/60 shrink-0">
                    {PORTFOLIO_DATA.location}
                  </span>
                </div>

                {/* Expertise Grid */}
                <div>
                  <div className="text-[10px] uppercase tracking-[0.12em] text-white/45 mb-2.5">
                    Core Expertise
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {PORTFOLIO_DATA.expertise.map((item) => (
                      <div
                        key={item.title}
                        className="rounded-[7px] border border-white/10 bg-white/[0.03] px-3 py-2.5"
                      >
                        <div className="text-xs font-medium text-white">{item.title}</div>
                        <div className="text-[11px] text-white/55 mt-0.5">{item.detail}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Skills */}
                <div>
                  <div className="text-[10px] uppercase tracking-[0.12em] text-white/45 mb-2.5">
                    Skills &amp; Technologies
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {PORTFOLIO_DATA.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-[11px] text-white/85"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="mt-5 space-y-4">
                <div>
                  <div className="text-[10px] uppercase tracking-[0.12em] text-white/50">
                    {PORTFOLIO_DATA.availability}
                  </div>
                  <h3 className="mt-1 font-display text-xl font-semibold tracking-tight">
                    {PORTFOLIO_DATA.fullName}
                  </h3>
                  <p className="mt-1 text-xs text-white/65">{PORTFOLIO_DATA.location}</p>
                </div>

                <div className="space-y-2 pt-1">
                  {/* Email */}
                  <div className="flex items-center justify-between gap-2 rounded-[8px] border border-white/10 bg-white/[0.03] px-3.5 py-3">
                    <a
                      href={`mailto:${PORTFOLIO_DATA.contact.email}`}
                      className="text-xs sm:text-[13px] font-medium text-white hover:underline truncate"
                    >
                      {PORTFOLIO_DATA.contact.email}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1.5 rounded-[5px] bg-white/10 px-2.5 py-1 text-[10px] font-medium text-white hover:bg-white hover:text-[#080808] transition-colors shrink-0 cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3 w-3" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* WhatsApp */}
                  <a
                    href={PORTFOLIO_DATA.contact.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between rounded-[8px] border border-white/10 bg-white/[0.03] px-3.5 py-3 hover:border-white/25 transition-colors"
                  >
                    <div>
                      <div className="text-[10px] uppercase tracking-[0.1em] text-white/50">
                        WhatsApp
                      </div>
                      <div className="text-xs sm:text-[13px] font-medium text-white mt-0.5 tabular-nums">
                        {PORTFOLIO_DATA.contact.whatsappDisplay}
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-white/60 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </a>

                  {/* Instagram */}
                  <a
                    href={PORTFOLIO_DATA.contact.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between rounded-[8px] border border-white/10 bg-white/[0.03] px-3.5 py-3 hover:border-white/25 transition-colors"
                  >
                    <div>
                      <div className="text-[10px] uppercase tracking-[0.1em] text-white/50">
                        Instagram
                      </div>
                      <div className="text-xs sm:text-[13px] font-medium text-white mt-0.5">
                        {PORTFOLIO_DATA.contact.instagramHandle}
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-white/60 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </a>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
