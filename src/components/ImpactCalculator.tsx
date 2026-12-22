import { useState } from 'react';
import { BIOME_PROFILES, Lang, UI_COPY } from '../data/content';

interface ImpactCalculatorProps {
  lang: Lang;
  onJumpToPledge: (suggestedSaplings: number) => void;
}

const TREE_PRESETS = [10, 50, 100, 500, 1000];
const YEAR_OPTIONS = [1, 5, 10];

function formatNumber(val: number, lang: Lang, decimals = 0): string {
  return val.toLocaleString(lang === 'bn' ? 'bn-BD' : 'en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

export function ImpactCalculator({ lang, onJumpToPledge }: ImpactCalculatorProps) {
  const [treeCount, setTreeCount] = useState<number>(100);
  const [biomeId, setBiomeId] = useState<string>(BIOME_PROFILES[0].id);
  const [years, setYears] = useState<number>(5);

  const biome = BIOME_PROFILES.find((b) => b.id === biomeId) || BIOME_PROFILES[0];
  const copy = UI_COPY.calculatorSection;

  const co2MetricTons = (treeCount * biome.co2KgPerTreeYear * years) / 1000;
  const o2TotalKg = treeCount * biome.o2KgPerTreeYear * years;
  // An adult human consumes ~740 kg of O2 per year
  const peopleAffected = Math.max(1, Math.round((treeCount * biome.o2KgPerTreeYear) / 740));
  const replacementSaplings = treeCount * biome.replacementRatio;
  const microTempRise = (treeCount / 100) * biome.tempImpactPer100Trees;

  return (
    <section id="calculator" className="scroll-mt-20 py-20 border-t border-[#D6CEBE]">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Heading */}
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-medium tracking-wider text-[#14532D] mb-3">
            {copy.index[lang]}
          </p>
          <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#1C1917] leading-tight [text-wrap:balance]">
            {copy.title[lang]}
          </h2>
          <p className="mt-4 text-base text-[#57534E] leading-relaxed">
            {copy.subtitle[lang]}
          </p>
        </div>

        {/* Calculator Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Controls */}
          <div className="lg:col-span-5 bg-[#F4F0E8] border border-[#D6CEBE] p-6 sm:p-8 flex flex-col justify-between gap-8">
            <div className="space-y-8">
              {/* Tree Count Control */}
              <div>
                <div className="flex items-baseline justify-between gap-4 mb-3">
                  <label htmlFor="tree-count-slider" className="text-sm font-medium text-[#1C1917]">
                    {copy.treeCountLabel[lang]}
                  </label>
                  <span className="font-data text-2xl font-semibold text-[#9A3412] tabular-nums">
                    {formatNumber(treeCount, lang)}
                  </span>
                </div>
                <input
                  id="tree-count-slider"
                  type="range"
                  min={5}
                  max={1000}
                  step={5}
                  value={treeCount}
                  onChange={(e) => setTreeCount(Number(e.target.value))}
                  className="w-full h-2 bg-[#D6CEBE] rounded-lg appearance-none cursor-pointer accent-[#14532D]"
                />
                <div className="flex flex-wrap gap-2 mt-4">
                  {TREE_PRESETS.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setTreeCount(preset)}
                      className={`px-3 py-1.5 text-xs font-data transition-colors rounded-md border whitespace-nowrap shrink-0 ${
                        treeCount === preset
                          ? 'bg-[#1C1917] text-[#FBF9F5] border-[#1C1917]'
                          : 'bg-[#FBF9F5] text-[#44403C] border-[#D6CEBE] hover:border-[#1C1917]'
                      }`}
                    >
                      {formatNumber(preset, lang)}
                    </button>
                  ))}
                </div>
              </div>

              {/* Biome Profile Selector */}
              <div>
                <span className="block text-sm font-medium text-[#1C1917] mb-3">
                  {copy.biomeLabel[lang]}
                </span>
                <div className="space-y-2">
                  {BIOME_PROFILES.map((item) => {
                    const active = item.id === biome.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setBiomeId(item.id)}
                        className={`w-full text-left px-4 py-3 border transition-colors flex items-center justify-between gap-3 ${
                          active
                            ? 'bg-[#FBF9F5] border-[#14532D] text-[#1C1917]'
                            : 'bg-transparent border-[#D6CEBE] text-[#57534E] hover:bg-[#FBF9F5]/60'
                        }`}
                      >
                        <div>
                          <div className="text-sm font-medium text-[#1C1917]">
                            {item.name[lang]}
                          </div>
                          <div className="text-xs text-[#57534E] mt-0.5">
                            {item.region[lang]}
                          </div>
                        </div>
                        <span className="font-data text-xs text-[#14532D] whitespace-nowrap shrink-0">
                          {item.co2KgPerTreeYear} kg/yr
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Time Horizon */}
              <div>
                <span className="block text-sm font-medium text-[#1C1917] mb-3">
                  {copy.yearsLabel[lang]}
                </span>
                <div className="grid grid-cols-3 gap-2 p-1 bg-[#EBE6DF] border border-[#D6CEBE]">
                  {YEAR_OPTIONS.map((yr) => (
                    <button
                      key={yr}
                      type="button"
                      onClick={() => setYears(yr)}
                      className={`py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        years === yr
                          ? 'bg-[#FBF9F5] text-[#1C1917] shadow-xs'
                          : 'text-[#57534E] hover:text-[#1C1917]'
                      }`}
                    >
                      {formatNumber(yr, lang)} {lang === 'bn' ? 'বছর' : yr === 1 ? 'Year' : 'Years'}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Output Metrics */}
          <div className="lg:col-span-7 bg-[#FBF9F5] border border-[#D6CEBE] p-6 sm:p-8 flex flex-col justify-between gap-8">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#D6CEBE]">
                <span className="text-xs font-medium text-[#57534E]">
                  {biome.name[lang]} · {formatNumber(years, lang)}{' '}
                  {lang === 'bn' ? 'বছরের প্রক্ষেপণ' : 'Year Projection'}
                </span>
                <span className="text-xs font-medium text-[#9A3412]">
                  {biome.erosionRiskLevel[lang]}
                </span>
              </div>

              {/* 2x2 Tabular Data Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:gap-px bg-[#D6CEBE] border-b border-[#D6CEBE]">
                <div className="bg-[#FBF9F5] p-6">
                  <p className="text-xs text-[#57534E] mb-2">{copy.metrics.co2[lang]}</p>
                  <p className="font-data text-3xl sm:text-4xl font-semibold text-[#9A3412] tabular-nums">
                    {formatNumber(co2MetricTons, lang, 1)}
                  </p>
                  <p className="text-xs text-[#57534E] mt-2">
                    {copy.metrics.tonUnit[lang]}
                  </p>
                </div>

                <div className="bg-[#FBF9F5] p-6">
                  <p className="text-xs text-[#57534E] mb-2">{copy.metrics.o2[lang]}</p>
                  <p className="font-data text-3xl sm:text-4xl font-semibold text-[#1C1917] tabular-nums">
                    {formatNumber(o2TotalKg, lang)} kg
                  </p>
                  <p className="text-xs text-[#57534E] mt-2">
                    ≈ {formatNumber(peopleAffected, lang)} {copy.metrics.peopleUnit[lang]}
                  </p>
                </div>

                <div className="bg-[#FBF9F5] p-6 border-t border-[#D6CEBE]">
                  <p className="text-xs text-[#57534E] mb-2">{copy.metrics.saplings[lang]}</p>
                  <p className="font-data text-3xl sm:text-4xl font-semibold text-[#14532D] tabular-nums">
                    {formatNumber(replacementSaplings, lang)}
                  </p>
                  <p className="text-xs text-[#57534E] mt-2">
                    {copy.metrics.saplingNote[lang]} (1 : {biome.replacementRatio})
                  </p>
                </div>

                <div className="bg-[#FBF9F5] p-6 border-t border-[#D6CEBE]">
                  <p className="text-xs text-[#57534E] mb-2">{copy.metrics.temp[lang]}</p>
                  <p className="font-data text-3xl sm:text-4xl font-semibold text-[#1C1917] tabular-nums">
                    +{formatNumber(Math.min(4.8, microTempRise), lang, 2)} °C
                  </p>
                  <p className="text-xs text-[#57534E] mt-2">
                    {lang === 'bn'
                      ? 'ছায়া ও বাষ্পীভবন হ্রাসজনিত স্থানীয় উষ্ণতা'
                      : 'Localized surface warming from shade loss'}
                  </p>
                </div>
              </div>
            </div>

            {/* Replacement Action Callout */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
              <p className="text-sm text-[#44403C] max-w-md leading-relaxed">
                {lang === 'bn'
                  ? `এই ${formatNumber(treeCount, lang)}টি গাছের পরিবেশগত ক্ষতি পুষিয়ে নিতে অন্তত ${formatNumber(replacementSaplings, lang)}টি দেশীয় চারা রোপণ ও সুরক্ষা জরুরি।`
                  : `Offsetting these ${formatNumber(treeCount, lang)} felled mature trees requires nurturing ${formatNumber(replacementSaplings, lang)} native saplings to canopy maturity.`}
              </p>
              <button
                type="button"
                onClick={() => onJumpToPledge(Math.min(100, Math.max(5, Math.round(treeCount / 5))))}
                className="px-5 py-2.5 bg-[#14532D] text-[#FBF9F5] text-sm font-medium hover:bg-[#166534] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
              >
                {lang === 'bn' ? 'চারা রোপণের শপথ নিন' : 'Pledge Saplings'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
