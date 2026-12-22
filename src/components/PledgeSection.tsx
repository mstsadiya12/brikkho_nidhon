import { FormEvent, useEffect, useState } from 'react';
import { Check, Copy, Printer } from 'lucide-react';
import { INITIAL_PLEDGES, Lang, PledgeEntry, UI_COPY } from '../data/content';

interface PledgeSectionProps {
  lang: Lang;
  suggestedSaplings: number | null;
}

const STORAGE_KEY = 'brikhonidon_citizen_pledges_v1';

export function PledgeSection({ lang, suggestedSaplings }: PledgeSectionProps) {
  const [pledges, setPledges] = useState<PledgeEntry[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Fallback to initial pledges
    }
    return INITIAL_PLEDGES;
  });

  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [saplings, setSaplings] = useState<number>(10);
  const [note, setNote] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [latestCertificate, setLatestCertificate] = useState<PledgeEntry | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (suggestedSaplings !== null && suggestedSaplings > 0) {
      setSaplings(suggestedSaplings);
    }
  }, [suggestedSaplings]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(pledges));
    } catch {
      // Ignore storage quota errors
    }
  }, [pledges]);

  const copy = UI_COPY.pledgeSection;
  const totalSaplings = pledges.reduce((sum, p) => sum + p.saplings, 0);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanLocation = location.trim();
    const cleanNote = note.trim();

    if (!cleanName || !cleanLocation) {
      setErrorMsg(
        lang === 'bn'
          ? 'অনুগ্রহ করে আপনার নাম ও জেলা/শহর লিখুন।'
          : 'Please enter both your name and district/city.'
      );
      return;
    }

    const validSaplings = Math.max(1, Math.min(5000, Number(saplings) || 1));
    const today = new Date().toISOString().slice(0, 10);

    const newEntry: PledgeEntry = {
      id: `p-${Date.now()}`,
      name: cleanName,
      location: cleanLocation,
      saplings: validSaplings,
      note:
        cleanNote ||
        (lang === 'bn'
          ? `দেশীয় প্রজাতির ${validSaplings}টি চারা রোপণ ও সংরক্ষণের অঙ্গীকার।`
          : `Committed to planting and caring for ${validSaplings} native saplings.`),
      date: today,
    };

    setPledges((prev) => [newEntry, ...prev]);
    setLatestCertificate(newEntry);
    setName('');
    setLocation('');
    setNote('');
    setErrorMsg('');
  };

  const handleCopyCertificate = async () => {
    if (!latestCertificate) return;
    const text =
      lang === 'bn'
        ? `বৃক্ষনিধন প্রতিরোধ ও সবুজ শপথ: আমি ${latestCertificate.name} (${latestCertificate.location}) ${latestCertificate.saplings}টি দেশীয় গাছ রোপণ ও রক্ষণাবেক্ষণের অঙ্গীকার করছি।`
        : `BrikhoNidon Forest Pledge: I, ${latestCertificate.name} (${latestCertificate.location}), commit to planting and protecting ${latestCertificate.saplings} native trees.`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="pledge" className="scroll-mt-20 py-20 border-t border-[#D6CEBE] bg-[#F4F0E8]/60">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header + Live Community Totals */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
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

          <div className="flex items-stretch border border-[#D6CEBE] bg-[#FBF9F5] divide-x divide-[#D6CEBE] shrink-0">
            <div className="px-6 py-4">
              <div className="font-data text-2xl sm:text-3xl font-semibold text-[#14532D] tabular-nums">
                {totalSaplings.toLocaleString(lang === 'bn' ? 'bn-BD' : 'en-US')}
              </div>
              <div className="text-xs text-[#57534E] mt-1">
                {copy.totalSaplingsLabel[lang]}
              </div>
            </div>
            <div className="px-6 py-4">
              <div className="font-data text-2xl sm:text-3xl font-semibold text-[#1C1917] tabular-nums">
                {pledges.length.toLocaleString(lang === 'bn' ? 'bn-BD' : 'en-US')}
              </div>
              <div className="text-xs text-[#57534E] mt-1">
                {copy.totalPledgersLabel[lang]}
              </div>
            </div>
          </div>
        </div>

        {/* Main 2-Column Split: Form + Community Archive */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Pledge Submission Form */}
          <div className="lg:col-span-5 bg-[#FBF9F5] border border-[#D6CEBE] p-6 sm:p-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="pledge-name" className="block text-sm font-medium text-[#1C1917] mb-1.5">
                  {copy.formName[lang]}
                </label>
                <input
                  id="pledge-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={copy.formNamePlaceholder[lang]}
                  className="w-full px-3.5 py-2.5 bg-[#FBF9F5] border border-[#D6CEBE] text-sm text-[#1C1917] placeholder:text-[#A8A29E] focus:outline-none focus:border-[#14532D]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="pledge-city" className="block text-sm font-medium text-[#1C1917] mb-1.5">
                    {copy.formCity[lang]}
                  </label>
                  <input
                    id="pledge-city"
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder={copy.formCityPlaceholder[lang]}
                    className="w-full px-3.5 py-2.5 bg-[#FBF9F5] border border-[#D6CEBE] text-sm text-[#1C1917] placeholder:text-[#A8A29E] focus:outline-none focus:border-[#14532D]"
                  />
                </div>
                <div>
                  <label htmlFor="pledge-saplings" className="block text-sm font-medium text-[#1C1917] mb-1.5">
                    {copy.formSaplings[lang]}
                  </label>
                  <input
                    id="pledge-saplings"
                    type="number"
                    min={1}
                    max={5000}
                    value={saplings}
                    onChange={(e) => setSaplings(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 bg-[#FBF9F5] border border-[#D6CEBE] text-sm font-data text-[#1C1917] focus:outline-none focus:border-[#14532D]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="pledge-note" className="block text-sm font-medium text-[#1C1917] mb-1.5">
                  {copy.formNote[lang]}
                </label>
                <textarea
                  id="pledge-note"
                  rows={3}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder={copy.formNotePlaceholder[lang]}
                  className="w-full px-3.5 py-2.5 bg-[#FBF9F5] border border-[#D6CEBE] text-sm text-[#1C1917] placeholder:text-[#A8A29E] focus:outline-none focus:border-[#14532D]"
                />
              </div>

              {errorMsg && (
                <p role="alert" className="text-xs text-[#9A3412] font-medium">
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                className="w-full py-3 px-6 bg-[#14532D] text-[#FBF9F5] text-sm font-medium hover:bg-[#166534] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
              >
                {copy.submitBtn[lang]}
              </button>
            </form>

            {/* Generated Citizen Stewardship Certificate Preview */}
            {latestCertificate && (
              <div className="mt-8 pt-6 border-t border-[#D6CEBE]">
                <div className="border border-[#14532D]/40 bg-[#F4F0E8] p-5 space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs text-[#14532D] font-medium">
                    <span>{copy.certificateTitle[lang]}</span>
                    <span className="font-data">{latestCertificate.date}</span>
                  </div>
                  <p className="font-editorial text-xl font-semibold text-[#1C1917]">
                    {latestCertificate.name} — {latestCertificate.location}
                  </p>
                  <p className="text-xs text-[#44403C] leading-relaxed">
                    {latestCertificate.note}
                  </p>
                  <div className="flex items-center justify-between pt-2 border-t border-[#D6CEBE]">
                    <span className="font-data text-xs font-medium text-[#14532D]">
                      {latestCertificate.saplings} {lang === 'bn' ? 'টি চারা' : 'Saplings'}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handleCopyCertificate}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#FBF9F5] border border-[#D6CEBE] text-[#1C1917] hover:border-[#1C1917] transition-colors"
                      >
                        {copied ? <Check className="w-3.5 h-3.5 text-[#14532D]" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>
                          {copied
                            ? lang === 'bn'
                              ? 'কপি হয়েছে'
                              : 'Copied'
                            : lang === 'bn'
                            ? 'সনদ কপি'
                            : 'Copy'}
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => window.print()}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#FBF9F5] border border-[#D6CEBE] text-[#1C1917] hover:border-[#1C1917] transition-colors"
                      >
                        <Printer className="w-3.5 h-3.5" />
                        <span>{lang === 'bn' ? 'প্রিন্ট' : 'Print'}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Community Pledge Archive List */}
          <div className="lg:col-span-7 bg-[#FBF9F5] border border-[#D6CEBE] p-6 sm:p-8">
            <div className="flex items-center justify-between pb-4 border-b border-[#D6CEBE]">
              <h3 className="font-editorial text-xl font-semibold text-[#1C1917]">
                {copy.recentHeading[lang]}
              </h3>
              <span className="font-data text-xs text-[#57534E]">
                {pledges.length} {lang === 'bn' ? 'টি নথি' : 'entries'}
              </span>
            </div>

            <div className="divide-y divide-[#EBE6DF]">
              {pledges.slice(0, 6).map((entry) => (
                <article key={entry.id} className="py-5 first:pt-4 last:pb-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1.5">
                    <div className="flex items-baseline gap-2">
                      <h4 className="text-base font-semibold text-[#1C1917]">{entry.name}</h4>
                      <span className="text-xs text-[#57534E]">· {entry.location}</span>
                    </div>
                    <div className="flex items-center gap-3 text-xs font-data">
                      <span className="text-[#14532D] font-medium">
                        +{entry.saplings.toLocaleString(lang === 'bn' ? 'bn-BD' : 'en-US')}{' '}
                        {lang === 'bn' ? 'চারা' : 'saplings'}
                      </span>
                      <span className="text-[#78716C]">{entry.date}</span>
                    </div>
                  </div>
                  <p className="text-sm text-[#44403C] leading-relaxed">{entry.note}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
