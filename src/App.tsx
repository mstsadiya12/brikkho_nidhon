import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUp, Check } from 'lucide-react';
import {
  CauseCategory,
  CITIZEN_CHECKLIST,
  DOSSIER_ITEMS,
  DossierItem,
  IMAGES,
  Lang,
  LEGAL_CITATIONS,
  UI_COPY,
} from './data/content';
import { EditorialImage } from './components/EditorialImage';
import { DossierModal } from './components/DossierModal';
import { ImpactCalculator } from './components/ImpactCalculator';
import { AwarenessSection } from './components/AwarenessSection';
import { PledgeSection } from './components/PledgeSection';

const CHECKLIST_STORAGE_KEY = 'brikhonidon_checklist_v1';
const LANG_STORAGE_KEY = 'brikhonidon_lang_v1';

export default function App() {
  const [lang, setLang] = useState<Lang>(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === 'en' || saved === 'bn') return saved;
    } catch {
      // Ignore
    }
    return 'bn';
  });

  const [activeCategory, setActiveCategory] = useState<CauseCategory>('all');
  const [selectedDossier, setSelectedDossier] = useState<DossierItem | null>(null);
  const [suggestedSaplings, setSuggestedSaplings] = useState<number | null>(null);
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  const [checkedActions, setCheckedActions] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(CHECKLIST_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore
    }
    return ['native-planting'];
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore
    }
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(checkedActions));
    } catch {
      // Ignore
    }
  }, [checkedActions]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(1, Math.max(0, scrollTop / docHeight)));
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleChecklistItem = (id: string) => {
    setCheckedActions((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleJumpToPledge = (saplings: number) => {
    setSuggestedSaplings(saplings);
    scrollToSection('pledge');
  };

  const filteredItems =
    activeCategory === 'all'
      ? DOSSIER_ITEMS
      : DOSSIER_ITEMS.filter((item) => item.category === activeCategory);

  const leadItem =
    activeCategory === 'all'
      ? filteredItems.find((i) => i.tier === 'lead')
      : undefined;
  const secondaryItems =
    activeCategory === 'all'
      ? filteredItems.filter((i) => i.tier === 'secondary')
      : filteredItems.filter((i) => i.image);
  const archiveItems =
    activeCategory === 'all'
      ? filteredItems.filter((i) => i.tier === 'archive')
      : filteredItems.filter((i) => !i.image);

  const filterKeys: CauseCategory[] = [
    'all',
    'logging',
    'urbanization',
    'agriculture',
    'climate',
  ];

  return (
    <div className="min-h-screen bg-[#FBF9F5] text-[#1C1917] flex flex-col">
      {/* Reading Progress Hairline */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[2px] z-50 pointer-events-none bg-transparent"
      >
        <div
          className="h-full bg-[#14532D] origin-left transition-transform duration-150"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      {/* Top Navigation Bar — Strict 3-Zone Contract */}
      <header className="sticky top-0 z-40 bg-[#FBF9F5]/95 backdrop-blur-sm border-b border-[#D6CEBE]">
        <div className="max-w-6xl mx-auto px-6 py-3.5 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#top"
            className="font-editorial text-xl sm:text-2xl font-bold tracking-tight text-[#1C1917] whitespace-nowrap shrink-0"
          >
            {UI_COPY.brand[lang]}
          </a>

          {/* Zone 2: 4 single-line text links */}
          <nav
            aria-label={lang === 'bn' ? 'প্রধান মেনু' : 'Primary navigation'}
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#57534E]"
          >
            <a
              href="#causes"
              className="hover:text-[#1C1917] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {UI_COPY.nav.causes[lang]}
            </a>
            <a
              href="#calculator"
              className="hover:text-[#1C1917] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {UI_COPY.nav.calculator[lang]}
            </a>
            <a
              href="#awareness"
              className="hover:text-[#1C1917] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {UI_COPY.nav.awareness[lang]}
            </a>
            <a
              href="#solutions"
              className="hover:text-[#1C1917] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {UI_COPY.nav.solutions[lang]}
            </a>
            <a
              href="#pledge"
              className="hover:text-[#1C1917] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {UI_COPY.nav.pledge[lang]}
            </a>
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => scrollToSection('pledge')}
              className="px-4 py-2 text-xs sm:text-sm font-medium text-[#FBF9F5] bg-[#14532D] hover:bg-[#166534] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
            >
              {UI_COPY.headerCta[lang]}
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Hero Marquee Split */}
        <section className="pt-12 pb-16 sm:pt-16 sm:pb-20">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              {/* Hero Left Copy */}
              <div className="lg:col-span-6 flex flex-col justify-between gap-8">
                <div className="space-y-6">
                  <p className="text-xs font-medium tracking-widest text-[#9A3412] uppercase">
                    {UI_COPY.hero.kicker[lang]}
                  </p>
                  <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[3.35rem] font-semibold text-[#1C1917] leading-[1.14] [text-wrap:balance]">
                    {UI_COPY.hero.headline[lang]}
                  </h1>
                  <p className="text-base sm:text-lg text-[#44403C] leading-relaxed max-w-xl">
                    {UI_COPY.hero.deck[lang]}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-5 pt-2">
                  <button
                    type="button"
                    onClick={() => scrollToSection('pledge')}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#14532D] text-[#FBF9F5] text-sm font-medium hover:bg-[#166534] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
                  >
                    <span>{UI_COPY.hero.primaryCta[lang]}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToSection('causes')}
                    className="inline-flex items-center gap-1.5 py-2.5 px-1 text-sm font-medium text-[#1C1917] border-b border-[#1C1917] hover:text-[#14532D] hover:border-[#14532D] transition-colors whitespace-nowrap shrink-0"
                  >
                    {UI_COPY.hero.secondaryCta[lang]}
                  </button>
                </div>
              </div>

              {/* Hero Right Documentary Plate */}
              <div className="lg:col-span-6 flex flex-col">
                <div className="flex-1 min-h-[280px] lg:min-h-[420px] overflow-hidden border border-[#D6CEBE] bg-[#EBE6DF]">
                  <EditorialImage
                    src={IMAGES.heroForestContrast}
                    alt={UI_COPY.hero.heroCaption[lang]}
                    fallbackTitle={UI_COPY.hero.headline[lang]}
                    className="w-full h-full lg:h-full object-cover"
                  />
                </div>
                <p className="mt-2.5 text-xs italic text-[#57534E]">
                  {UI_COPY.hero.heroCaption[lang]}
                </p>
              </div>
            </div>

            {/* Full-Width 4-Column Operational & Metric Ribbon */}
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#D6CEBE] bg-[#F4F0E8] divide-y sm:divide-y-0 sm:divide-x divide-[#D6CEBE]">
              <div className="p-5 sm:p-6">
                <div className="font-data text-2xl font-semibold text-[#1C1917] tabular-nums">
                  {UI_COPY.ribbon.stat1Value[lang]}
                </div>
                <div className="text-xs text-[#57534E] mt-1">
                  {UI_COPY.ribbon.stat1Label[lang]}
                </div>
              </div>

              <div className="p-5 sm:p-6">
                <div className="font-data text-2xl font-semibold text-[#9A3412] tabular-nums">
                  {UI_COPY.ribbon.stat2Value[lang]}
                </div>
                <div className="text-xs text-[#57534E] mt-1">
                  {UI_COPY.ribbon.stat2Label[lang]}
                </div>
              </div>

              <div className="p-5 sm:p-6">
                <div className="font-data text-2xl font-semibold text-[#14532D] tabular-nums">
                  {UI_COPY.ribbon.stat3Value[lang]}
                </div>
                <div className="text-xs text-[#57534E] mt-1">
                  {UI_COPY.ribbon.stat3Label[lang]}
                </div>
              </div>

              {/* 4th Cell: Bilingual Toggle Control */}
              <div className="p-5 sm:p-6 flex flex-col justify-between gap-2">
                <span className="text-xs text-[#57534E]">
                  {UI_COPY.ribbon.langLabel[lang]}
                </span>
                <div
                  role="group"
                  aria-label={UI_COPY.ribbon.langLabel[lang]}
                  className="inline-flex p-1 bg-[#EBE6DF] border border-[#D6CEBE] w-fit"
                >
                  <button
                    type="button"
                    onClick={() => setLang('bn')}
                    className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      lang === 'bn'
                        ? 'bg-[#1C1917] text-[#FBF9F5]'
                        : 'text-[#57534E] hover:text-[#1C1917]'
                    }`}
                  >
                    বাংলা
                  </button>
                  <button
                    type="button"
                    onClick={() => setLang('en')}
                    className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      lang === 'en'
                        ? 'bg-[#1C1917] text-[#FBF9F5]'
                        : 'text-[#57534E] hover:text-[#1C1917]'
                    }`}
                  >
                    English
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 01: Causes & Regional Case Dossiers (3-Tier Editorial Salience) */}
        <section id="causes" className="scroll-mt-20 py-20 border-t border-[#D6CEBE]">
          <div className="max-w-6xl mx-auto px-6">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
              <div className="max-w-2xl">
                <p className="text-xs font-medium tracking-wider text-[#14532D] mb-3">
                  {UI_COPY.causesSection.index[lang]}
                </p>
                <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#1C1917] leading-tight [text-wrap:balance]">
                  {UI_COPY.causesSection.title[lang]}
                </h2>
                <p className="mt-4 text-base text-[#57534E] leading-relaxed">
                  {UI_COPY.causesSection.subtitle[lang]}
                </p>
              </div>

              {/* Interactive Segmented Filter Tabs */}
              <div className="flex flex-wrap gap-1.5 p-1 bg-[#EBE6DF] border border-[#D6CEBE] w-fit">
                {filterKeys.map((cat) => {
                  const active = activeCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setActiveCategory(cat)}
                      className={`px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-[#FBF9F5] text-[#1C1917] shadow-xs'
                          : 'text-[#57534E] hover:text-[#1C1917]'
                      }`}
                    >
                      {UI_COPY.causesSection.filters[cat][lang]}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-12">
              {/* Tier 1: Lead Documentary Feature */}
              {leadItem && (
                <article
                  onClick={() => setSelectedDossier(leadItem)}
                  className="group cursor-pointer grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch border border-[#D6CEBE] bg-[#F4F0E8] p-6 sm:p-8 hover:border-[#1C1917] transition-colors"
                >
                  <div className="lg:col-span-6 overflow-hidden border border-[#D6CEBE] bg-[#EBE6DF] min-h-[240px]">
                    <EditorialImage
                      src={leadItem.image || ''}
                      alt={leadItem.title[lang]}
                      fallbackTitle={leadItem.title[lang]}
                      className="w-full h-full lg:h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                    />
                  </div>

                  <div className="lg:col-span-6 flex flex-col justify-between gap-6">
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E]">
                        <span className="font-data text-[#9A3412] font-medium">
                          {leadItem.accessionCode}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{leadItem.region[lang]}</span>
                        <span aria-hidden="true">·</span>
                        <span>{leadItem.readTime[lang]}</span>
                      </div>

                      <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#1C1917] leading-snug group-hover:text-[#14532D] transition-colors [text-wrap:balance]">
                        {leadItem.title[lang]}
                      </h3>

                      <p className="text-[15px] text-[#44403C] leading-relaxed">
                        {leadItem.summary[lang]}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-[#D6CEBE]">
                      <span className="font-data text-xs text-[#9A3412] font-medium">
                        {leadItem.annualLossRate[lang]}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#14532D]">
                        <span>{UI_COPY.causesSection.openDossier[lang]}</span>
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </article>
              )}

              {/* Tier 2: Secondary Documentary Cards */}
              {secondaryItems.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {secondaryItems.map((item) => (
                    <article
                      key={item.id}
                      onClick={() => setSelectedDossier(item)}
                      className="group cursor-pointer flex flex-col justify-between border border-[#D6CEBE] bg-[#FBF9F5] hover:border-[#1C1917] transition-colors"
                    >
                      <div>
                        {item.image && (
                          <div className="aspect-[4/3] overflow-hidden border-b border-[#D6CEBE] bg-[#EBE6DF]">
                            <EditorialImage
                              src={item.image}
                              alt={item.title[lang]}
                              fallbackTitle={item.title[lang]}
                              className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                            />
                          </div>
                        )}
                        <div className="p-6 sm:p-8 space-y-3">
                          <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E]">
                            <span className="font-data text-[#9A3412] font-medium">
                              {item.accessionCode}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{item.region[lang]}</span>
                            <span aria-hidden="true">·</span>
                            <span>{item.readTime[lang]}</span>
                          </div>
                          <h3 className="font-editorial text-2xl font-semibold text-[#1C1917] leading-snug group-hover:text-[#14532D] transition-colors">
                            {item.title[lang]}
                          </h3>
                          <p className="text-sm text-[#44403C] leading-relaxed">
                            {item.summary[lang]}
                          </p>
                        </div>
                      </div>

                      <div className="px-6 sm:px-8 py-4 border-t border-[#EBE6DF] flex items-center justify-between">
                        <span className="font-data text-xs text-[#57534E]">
                          {item.annualLossRate[lang]}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#14532D]">
                          <span>{UI_COPY.causesSection.openDossier[lang]}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </article>
                  ))}
                </div>
              )}

              {/* Tier 3: Compact Archival Records List */}
              {archiveItems.length > 0 && (
                <div className="border-t border-b border-[#D6CEBE] divide-y divide-[#D6CEBE]">
                  {archiveItems.map((item) => (
                    <article
                      key={item.id}
                      onClick={() => setSelectedDossier(item)}
                      className="group cursor-pointer py-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-[#F4F0E8]/60 px-2 sm:px-4 transition-colors"
                    >
                      <div className="space-y-1.5 max-w-2xl">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E]">
                          <span className="font-data text-[#9A3412] font-medium">
                            {item.accessionCode}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{UI_COPY.causesSection.filters[item.category][lang]}</span>
                          <span aria-hidden="true">·</span>
                          <span>{item.region[lang]}</span>
                          <span aria-hidden="true">·</span>
                          <span>{item.readTime[lang]}</span>
                        </div>
                        <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-[#1C1917] group-hover:text-[#14532D] transition-colors">
                          {item.title[lang]}
                        </h3>
                        <p className="text-sm text-[#57534E]">{item.summary[lang]}</p>
                      </div>

                      <div className="flex items-center gap-4 shrink-0">
                        <span className="font-data text-xs text-[#57534E]">
                          {item.annualLossRate[lang]}
                        </span>
                        <span className="inline-flex items-center gap-1 text-sm font-medium text-[#14532D]">
                          <span>{UI_COPY.causesSection.openDossier[lang]}</span>
                          <ArrowRight className="w-4 h-4" />
                        </span>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Section 02: Interactive Ecological Deficit Simulator */}
        <ImpactCalculator lang={lang} onJumpToPledge={handleJumpToPledge} />

        {/* Section 03: Public Awareness — Myths vs Facts, Quiz & Slogans */}
        <AwarenessSection
          lang={lang}
          onJumpToPledge={() => scrollToSection('pledge')}
        />

        {/* Section 04: Solutions, Legal Citations & Action Checklist (Asymmetric 70/30 Canvas) */}
        <section id="solutions" className="scroll-mt-20 py-20 border-t border-[#D6CEBE]">
          <div className="max-w-6xl mx-auto px-6">
            <div className="max-w-3xl mb-12">
              <p className="text-xs font-medium tracking-wider text-[#14532D] mb-3">
                {UI_COPY.solutionsSection.index[lang]}
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#1C1917] leading-tight [text-wrap:balance]">
                {UI_COPY.solutionsSection.title[lang]}
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              {/* 70% Main Editorial Narrative */}
              <div className="lg:col-span-7 space-y-10">
                <figure>
                  <div className="aspect-[16/9] overflow-hidden border border-[#D6CEBE] bg-[#EBE6DF]">
                    <EditorialImage
                      src={IMAGES.solutionReforestation}
                      alt={UI_COPY.solutionsSection.caption[lang]}
                      fallbackTitle={UI_COPY.solutionsSection.title[lang]}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <figcaption className="mt-2.5 text-xs italic text-[#57534E]">
                    {UI_COPY.solutionsSection.caption[lang]}
                  </figcaption>
                </figure>

                {/* Centered Pull Quote with Hairline Dividers (No Thick Left Accent Bar) */}
                <blockquote className="py-8 border-t border-b border-[#D6CEBE] text-center px-4">
                  <p className="font-editorial italic text-2xl sm:text-[1.7rem] text-[#1C1917] leading-snug">
                    {UI_COPY.solutionsSection.leadQuote[lang]}
                  </p>
                </blockquote>

                <div className="space-y-6 max-w-prose">
                  <p className="text-base leading-[1.8] text-[#292524] first-letter:text-5xl first-letter:font-editorial first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-[#14532D]">
                    {UI_COPY.solutionsSection.editorialPara1[lang]}
                  </p>
                  <p className="text-base leading-[1.8] text-[#292524]">
                    {UI_COPY.solutionsSection.editorialPara2[lang]}
                  </p>
                </div>
              </div>

              {/* 30% Margin Notes: Legal Statutes + Interactive Citizen Checklist */}
              <aside className="lg:col-span-5 space-y-10">
                {/* Legal Statutes Margin Block */}
                <div className="border border-[#D6CEBE] bg-[#F4F0E8] p-6 space-y-5">
                  <h3 className="font-editorial text-xl font-semibold text-[#1C1917] pb-3 border-b border-[#D6CEBE]">
                    {UI_COPY.solutionsSection.legalHeading[lang]}
                  </h3>
                  <div className="divide-y divide-[#D6CEBE]">
                    {LEGAL_CITATIONS.map((law) => (
                      <div key={law.code} className="py-4 first:pt-1 last:pb-1 space-y-1.5">
                        <div className="font-data text-xs text-[#9A3412] font-medium">
                          {law.code}
                        </div>
                        <h4 className="text-sm font-semibold text-[#1C1917]">
                          {law.title[lang]}
                        </h4>
                        <p className="text-xs text-[#57534E] leading-relaxed">
                          {law.detail[lang]}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Interactive Citizen Action Checklist */}
                <div className="border border-[#D6CEBE] bg-[#FBF9F5] p-6 space-y-4">
                  <div className="flex items-baseline justify-between gap-2 pb-3 border-b border-[#D6CEBE]">
                    <h3 className="font-editorial text-xl font-semibold text-[#1C1917]">
                      {UI_COPY.solutionsSection.checklistHeading[lang]}
                    </h3>
                    <span className="font-data text-xs text-[#14532D] font-medium tabular-nums">
                      {checkedActions.length} / {CITIZEN_CHECKLIST.length}
                    </span>
                  </div>

                  <div className="divide-y divide-[#EBE6DF]">
                    {CITIZEN_CHECKLIST.map((item) => {
                      const isChecked = checkedActions.includes(item.id);
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => toggleChecklistItem(item.id)}
                          aria-pressed={isChecked}
                          className="w-full text-left py-4 first:pt-2 last:pb-1 flex items-start gap-3.5 group"
                        >
                          <span
                            className={`mt-0.5 w-5 h-5 flex items-center justify-center border shrink-0 transition-colors ${
                              isChecked
                                ? 'bg-[#14532D] border-[#14532D] text-[#FBF9F5]'
                                : 'bg-[#FBF9F5] border-[#A8A29E] group-hover:border-[#1C1917]'
                            }`}
                          >
                            {isChecked && <Check className="w-3.5 h-3.5" strokeWidth={2.5} />}
                          </span>
                          <span className="space-y-1">
                            <span
                              className={`block text-sm font-medium transition-colors ${
                                isChecked ? 'text-[#14532D]' : 'text-[#1C1917]'
                              }`}
                            >
                              {item.title[lang]}
                            </span>
                            <span className="block text-xs text-[#57534E] leading-relaxed">
                              {item.detail[lang]}
                            </span>
                            <span className="block font-data text-[11px] text-[#78716C]">
                              {item.impactNote[lang]}
                            </span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* Section 04: Citizen Green Pledge & Certificate */}
        <PledgeSection lang={lang} suggestedSaplings={suggestedSaplings} />
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[#D6CEBE] bg-[#FBF9F5] py-10">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-xl">
            <div className="font-editorial text-lg font-semibold text-[#1C1917]">
              {UI_COPY.brand[lang]}
            </div>
            <p className="text-xs text-[#57534E] leading-relaxed">
              {UI_COPY.footer.colophon[lang]}
            </p>
          </div>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-[#1C1917] border border-[#D6CEBE] hover:border-[#1C1917] transition-colors whitespace-nowrap shrink-0"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            <span>{UI_COPY.footer.backToTop[lang]}</span>
          </button>
        </div>
      </footer>

      {/* Dossier Detail Modal */}
      <DossierModal
        item={selectedDossier}
        lang={lang}
        onClose={() => setSelectedDossier(null)}
      />
    </div>
  );
}
