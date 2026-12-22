import { useEffect } from 'react';
import { X } from 'lucide-react';
import { DossierItem, Lang, UI_COPY } from '../data/content';
import { EditorialImage } from './EditorialImage';

interface DossierModalProps {
  item: DossierItem | null;
  lang: Lang;
  onClose: () => void;
}

export function DossierModal({ item, lang, onClose }: DossierModalProps) {
  useEffect(() => {
    if (!item) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dossier-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl bg-[#FBF9F5] text-[#1C1917] border border-[#D6CEBE] max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Institutional Bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-[#FBF9F5]/95 backdrop-blur-sm border-b border-[#D6CEBE]">
          <div className="flex items-center gap-2 text-xs text-[#57534E] font-data tracking-wider">
            <span>{item.accessionCode}</span>
            <span aria-hidden="true">·</span>
            <span>{item.region[lang]}</span>
            <span aria-hidden="true">·</span>
            <span>{item.year}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'bn' ? 'প্রতিবেদন বন্ধ করুন' : 'Close dossier'}
            className="inline-flex items-center justify-center w-10 h-10 text-[#1C1917] hover:bg-[#EBE6DF] transition-colors rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-10 space-y-8">
          <header className="space-y-3 border-b border-[#D6CEBE] pb-6">
            <p className="text-xs text-[#9A3412] font-medium tracking-wider">
              {UI_COPY.causesSection.filters[item.category][lang]} · {item.readTime[lang]}
            </p>
            <h2
              id="dossier-modal-title"
              className="font-editorial text-2xl sm:text-3xl font-semibold text-[#1C1917] leading-tight [text-wrap:balance]"
            >
              {item.title[lang]}
            </h2>
            <p className="text-base text-[#57534E] leading-relaxed">
              {item.subtitle[lang]}
            </p>
          </header>

          {item.image && (
            <figure>
              <div className="overflow-hidden border border-[#D6CEBE] bg-[#EBE6DF]">
                <EditorialImage
                  src={item.image}
                  alt={item.title[lang]}
                  fallbackTitle={item.title[lang]}
                  className="w-full h-64 sm:h-80 object-cover"
                />
              </div>
              {item.imageCaption && (
                <figcaption className="mt-2.5 text-xs italic text-[#57534E]">
                  {item.imageCaption[lang]}
                </figcaption>
              )}
            </figure>
          )}

          {/* Editorial Narrative */}
          <div className="space-y-4 max-w-prose">
            {item.fullReport.map((para, idx) => (
              <p
                key={idx}
                className={`text-[15px] sm:text-base leading-[1.8] text-[#292524] ${
                  idx === 0
                    ? 'first-letter:text-4xl first-letter:font-editorial first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-[#14532D]'
                    : ''
                }`}
              >
                {para[lang]}
              </p>
            ))}
          </div>

          {/* Accession Metadata Definition List */}
          <dl className="border-t border-[#D6CEBE] divide-y divide-[#EBE6DF] text-sm">
            <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
              <dt className="text-[#57534E] font-medium">
                {lang === 'bn' ? 'বার্ষিক ক্ষতির হার' : 'Annual Loss Rate'}
              </dt>
              <dd className="sm:col-span-2 font-data text-[#9A3412] font-medium">
                {item.annualLossRate[lang]}
              </dd>
            </div>
            <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
              <dt className="text-[#57534E] font-medium">
                {lang === 'bn' ? 'প্রধান কারণ' : 'Primary Driver'}
              </dt>
              <dd className="sm:col-span-2 text-[#1C1917]">
                {item.primaryDriver[lang]}
              </dd>
            </div>
            <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
              <dt className="text-[#57534E] font-medium">
                {lang === 'bn' ? 'ঝুঁকিপূর্ণ প্রজাতি' : 'Threatened Species'}
              </dt>
              <dd className="sm:col-span-2 text-[#1C1917]">
                {item.threatenedSpecies[lang]}
              </dd>
            </div>
            <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
              <dt className="text-[#57534E] font-medium">
                {lang === 'bn' ? 'করণীয় পদক্ষেপ' : 'Policy Action'}
              </dt>
              <dd className="sm:col-span-2 text-[#14532D] font-medium">
                {item.recommendedAction[lang]}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}
