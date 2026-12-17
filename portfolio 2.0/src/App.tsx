import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { BottomFooterStrip } from './components/BottomFooterStrip';
import { EditorialDrawer, type DrawerMode } from './components/EditorialDrawer';
import { HeroCenterPortrait } from './components/HeroCenterPortrait';
import { HeroLeftColumn } from './components/HeroLeftColumn';
import { HeroRightColumn } from './components/HeroRightColumn';
import { ShowcaseSection } from './components/ShowcaseSection';
import { StatementSection } from './components/StatementSection';
import { TopBar, type NavTab } from './components/TopBar';

export function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('Home');
  const [drawerMode, setDrawerMode] = useState<DrawerMode>(null);
  const [highlightSection, setHighlightSection] = useState<'about' | 'works' | null>(null);

  const handleSelectTab = (tab: NavTab) => {
    setActiveTab(tab);
    if (tab === 'Home') {
      setHighlightSection(null);
      setDrawerMode(null);
      return;
    }
    if (tab === 'About') {
      setHighlightSection('about');
      return;
    }
    if (tab === 'Works') {
      setHighlightSection('works');
      return;
    }
    if (tab === 'Blog') {
      setHighlightSection(null);
      setDrawerMode('expertise');
    }
  };

  const scrollToStatement = () => {
    document.getElementById('statement')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="w-full overflow-x-hidden bg-[#080808]">
        <div className="relative flex min-h-dvh lg:h-dvh lg:overflow-hidden w-full flex-col justify-between bg-[#E6E6E6] text-[#080808]">
          {/* Main Hero Composition */}
          <main className="relative flex flex-1 flex-col justify-between overflow-hidden grayscale min-h-0">
            {/* Desktop: Central Portrait spans from near top edge down to footer strip */}
            <div className="hidden lg:block">
              <HeroCenterPortrait onOpenMenu={() => setDrawerMode('expertise')} />
            </div>

            <TopBar
              activeTab={activeTab}
              onSelectTab={handleSelectTab}
              onOpenContact={() => setDrawerMode('contact')}
            />

            <div className="relative flex-1 min-h-0 px-5 sm:px-8 lg:px-10 xl:px-12 pb-3.5 lg:pb-4 2xl:pb-7 pt-1.5 sm:pt-2">
              <div className="relative z-20 grid h-full min-h-0 grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-4 items-stretch">
                {/* Left Editorial Column */}
                <div className="lg:col-span-4 flex flex-col min-h-0">
                  <HeroLeftColumn
                    onOpenContact={() => setDrawerMode('contact')}
                    onOpenExpertise={() => setDrawerMode('expertise')}
                    highlightSection={highlightSection}
                  />
                </div>

                {/* Mobile & Tablet Portrait Placement (no overlap, full prominence) */}
                <div className="block lg:hidden -mx-5 sm:-mx-9 overflow-hidden">
                  <HeroCenterPortrait onOpenMenu={() => setDrawerMode('expertise')} />
                </div>

                {/* Center Spacer on Desktop */}
                <div className="hidden lg:block lg:col-span-4 pointer-events-none" />

                {/* Right Floating Info Column */}
                <div className="lg:col-span-4 flex flex-col min-h-0">
                  <HeroRightColumn onOpenExpertise={() => setDrawerMode('expertise')} />
                </div>
              </div>
            </div>
          </main>

          {/* Full-Width Black Footer Strip */}
          <BottomFooterStrip onScrollAction={scrollToStatement} />
        </div>

        {/* Section 02: Scroll-Revealed Editorial Statement */}
        <StatementSection />

        {/* Section 03: Orvante Bento Impact & Portrait Showcase */}
        <ShowcaseSection />

        {/* Interactive Monochromatic Info Sheet (strictly using provided details) */}
        <EditorialDrawer
          mode={drawerMode}
          onClose={() => {
            setDrawerMode(null);
            if (activeTab === 'Blog') setActiveTab('Home');
          }}
          onSwitchMode={(next) => setDrawerMode(next)}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
