import { useState } from 'react';
import { Check, Copy, RotateCcw } from 'lucide-react';
import { Lang, UI_COPY } from '../data/content';

interface AwarenessSectionProps {
  lang: Lang;
  onJumpToPledge: () => void;
}

type AwarenessTab = 'myths' | 'quiz' | 'slogans';

interface MythFactItem {
  id: string;
  myth: { bn: string; en: string };
  reality: { bn: string; en: string };
  citation: { bn: string; en: string };
}

interface QuizQuestion {
  id: string;
  question: { bn: string; en: string };
  options: { bn: string; en: string }[];
  correctIndex: number;
  explanation: { bn: string; en: string };
}

interface SloganItem {
  id: string;
  text: { bn: string; en: string };
  context: { bn: string; en: string };
}

const MYTH_FACT_LIST: MythFactItem[] = [
  {
    id: 'mf-1',
    myth: {
      bn: '“একটি বড় গাছ কেটে নতুন দুটি চারা লাগালেই পরিবেশের ক্ষতি পূরণ হয়ে যায়।”',
      en: '“Cutting one mature tree is completely offset by planting two young saplings.”',
    },
    reality: {
      bn: 'একটি ৫০ বছরের পুরোনো গাছের কার্বন শোষণ, শিকড়ের মাটি-ধরে-রাখা ক্ষমতা ও পাখির আবাস তৈরি করতে নতুন চারার ২৫–৪০ বছর সময় লাগে। তাছাড়া চারা টিকে থাকার হার কম হওয়ায় অন্তত ৮–১২টি চারার নিবিড় পরিচর্যা প্রয়োজন হয়।',
      en: 'A single 50-year-old canopy tree stores decades of carbon and anchors deep groundwater. Saplings take 25–40 years to reach parity, and lower survival rates mean 8–12 nurtured saplings are needed to replace one mature tree.',
    },
    citation: { bn: 'বন বাস্তুতন্ত্র সমীক্ষা · ০১', en: 'Canopy Parity Study · 01' },
  },
  {
    id: 'mf-2',
    myth: {
      bn: '“যেকোনো দ্রুতবর্ধনশীল বিদেশি গাছ লাগালেই প্রাকৃতিক বন ফিরে আসে।”',
      en: '“Planting fast-growing exotic monocultures restores natural forest biodiversity.”',
    },
    reality: {
      bn: 'ইউক্যালিপটাস বা আকাশমণির মতো দ্রুতবর্ধনশীল একক বাগান মাটির আর্দ্রতা শোষণ করে নেয় এবং দেশীয় পাখি ও পতঙ্গের খাদ্য সরবরাহ করতে পারে না। প্রাকৃতিক বনের জন্য দেশীয় মিশ্র প্রজাতি অপরিহার্য।',
      en: 'Exotic monocultures like Eucalyptus deplete topsoil moisture and starve native pollinators and birds. Resilient forests require multi-layered native species such as Sal, Neem, Arjun, and Sundri.',
    },
    citation: { bn: 'দেশীয় উদ্ভিদবিজ্ঞান নথি · ০২', en: 'Native Flora Record · 02' },
  },
  {
    id: 'mf-3',
    myth: {
      bn: '“শহরের উন্নয়নের জন্য রাস্তার ধারের পুরোনো গাছ কাটা কোনো বড় ক্ষতি নয়।”',
      en: '“Clearing old roadside trees for city widening has negligible climate impact.”',
    },
    reality: {
      bn: 'নগর এলাকায় একটি পরিপক্ব ছায়াবৃক্ষ তার নিচের তাপমাত্রা ৪°–৬° সেলসিয়াস পর্যন্ত কমিয়ে রাখে, ধূলিকণা শোষণ করে এবং বৃষ্টির পানি মাটিতে প্রবেশে সাহায্য করে।',
      en: 'Mature urban shade trees lower localized street heat by 4°C–6°C through evapotranspiration, trap particulate dust, and allow monsoon rainwater to recharge depleted aquifers.',
    },
    citation: { bn: 'নগর তাপদ্বীপ প্রতিবেদন · ০৩', en: 'Urban Heat Report · 03' },
  },
  {
    id: 'mf-4',
    myth: {
      bn: '“পাহাড় বা নদীর ধারের জঙ্গল পরিষ্কার করলে কৃষি উৎপাদন দীর্ঘমেয়াদে বাড়ে।”',
      en: '“Clearing hillside and riverbank woodlands improves long-term agricultural yield.”',
    },
    reality: {
      bn: 'শিকড়বিহীন পাহাড়ে বর্ষার বৃষ্টিতে উর্বর ওপরের মাটি (Topsoil) ধুয়ে যায়, ঝিরি শুকিয়ে যায় এবং ভয়াবহ ভূমিধসের সৃষ্টি হয়—যা কয়েক বছরের মধ্যেই জমি অনুর্বর করে তোলে।',
      en: 'Without tree roots to bind soil, monsoon rains wash away nutrient-rich topsoil, dry up perennial hill streams, and trigger landslides—turning cleared slopes barren within seasons.',
    },
    citation: { bn: 'মৃত্তিকা ও জলাধার তথ্য · ০৪', en: 'Watershed Erosion Brief · 04' },
  },
];

const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    question: {
      bn: 'একটি দেশের পরিবেশগত ভারসাম্য রক্ষায় ন্যূনতম কত শতাংশ বনভূমি থাকা আদর্শ হিসেবে ধরা হয়?',
      en: 'What minimum percentage of a country’s land area is widely benchmarked for ecological forest balance?',
    },
    options: [
      { bn: '১০ শতাংশ', en: '10 percent' },
      { bn: '২৫ শতাংশ', en: '25 percent' },
      { bn: '৫ শতাংশ', en: '5 percent' },
      { bn: '৮০ শতাংশ', en: '80 percent' },
    ],
    correctIndex: 1,
    explanation: {
      bn: 'পরিবেশ বিজ্ঞান ও জাতীয় বন নীতিমালা অনুযায়ী ভারসাম্যপূর্ণ বাস্তুতন্ত্রের জন্য অন্তত ২৫% বনভূমি থাকা প্রয়োজন।',
      en: 'Ecological guidelines benchmark at least 25% forest cover to sustain climate regulation, watersheds, and biodiversity.',
    },
  },
  {
    id: 'q2',
    question: {
      bn: 'ঘূর্ণিঝড় ও জলোচ্ছ্বাস থেকে বাংলাদেশের দক্ষিণ-পশ্চিম উপকূলকে প্রাকৃতিক ঢাল হিসেবে রক্ষা করে কোন বন?',
      en: 'Which forest serves as the primary natural coastal barrier against cyclones in southwest Bangladesh?',
    },
    options: [
      { bn: 'ভাওয়াল জাতীয় উদ্যান', en: 'Bhawal National Park' },
      { bn: 'রাতারগুল জলারবন', en: 'Ratargul Swamp Forest' },
      { bn: 'সুন্দরবন ম্যানগ্রোভ বন', en: 'The Sundarbans Mangrove' },
      { bn: 'মধুপুর শালবন', en: 'Madhupur Sal Forest' },
    ],
    correctIndex: 2,
    explanation: {
      bn: 'সুন্দরবনের ঘন ম্যানগ্রোভ বৃক্ষরাজি ও শ্বাসমূল ঘূর্ণিঝড়ের বাতাস ও জলোচ্ছ্বাসের তীব্রতা বহুলাংশে প্রশমিত করে।',
      en: 'The dense mangrove canopy and root networks of the Sundarbans absorb cyclone wind energy and storm surges.',
    },
  },
  {
    id: 'q3',
    question: {
      bn: 'পুনঃবনায়নের ক্ষেত্রে কোন ধরনের গাছ রোপণ মাটি ও বন্যপ্রাণীর জন্য সবচেয়ে উপযোগী?',
      en: 'Which planting strategy best restores local soil health and wildlife habitats?',
    },
    options: [
      { bn: 'শুধুমাত্র ইউক্যালিপটাস ও আকাশমণি', en: 'Eucalyptus monocultures only' },
      { bn: 'দেশীয় মিশ্র প্রজাতির ফলদ ও বনজ বৃক্ষ', en: 'Mixed native fruit and timber species' },
      { bn: 'কৃত্রিম ঘাস ও গুল্ম', en: 'Ornamental turf grass' },
      { bn: 'একই প্রজাতির বিদেশি কাঠের গাছ', en: 'Single-species exotic timber rows' },
    ],
    correctIndex: 1,
    explanation: {
      bn: 'নিম, অর্জুন, জাম, শাল ও আমড়ার মতো দেশীয় মিশ্র বৃক্ষ মাটির উর্বরতা বাড়ায় এবং স্থানীয় পাখি ও কীটপতঙ্গের খাদ্য জোগায়।',
      en: 'Mixed native species build soil microbes and provide year-round food and shelter for indigenous birds and pollinators.',
    },
  },
  {
    id: 'q4',
    question: {
      bn: 'গাছের কোন অংশ পাহাড় ধস ও নদীতীরের মাটি ক্ষয় রোধে সরাসরি ভূমিকা রাখে?',
      en: 'Which part of a tree directly stabilizes hillsides and prevents riverbank topsoil erosion?',
    },
    options: [
      { bn: 'বিস্তৃত শিকড় ব্যবস্থা', en: 'Deep root network' },
      { bn: 'গাছের ছাল', en: 'Outer bark' },
      { bn: 'শুকনো পাতা', en: 'Dry leaves' },
      { bn: 'ফুল ও রেণু', en: 'Blossoms and pollen' },
    ],
    correctIndex: 0,
    explanation: {
      bn: 'গাছের গভীর ও বিস্তৃত শিকড় মাটির কণাকে জালের মতো আঁকড়ে ধরে এবং বৃষ্টির পানির গতি কমিয়ে ভূমিধস ঠেকায়।',
      en: 'Root systems bind soil particles like a living mesh and slow water runoff during heavy monsoon downpours.',
    },
  },
  {
    id: 'q5',
    question: {
      bn: 'বাংলাদেশে সংরক্ষিত বনে অবৈধভাবে গাছ কাটা কোন মূল আইনের অধীনে দণ্ডনীয় অপরাধ?',
      en: 'Under which foundational law is unauthorized felling inside reserved forests in Bangladesh punishable?',
    },
    options: [
      { bn: 'মোটরযান অধ্যাদেশ', en: 'Motor Vehicles Ordinance' },
      { bn: 'বন আইন, ১৯২৭ (সংশোধিত)', en: 'The Forest Act, 1927 (Amended)' },
      { bn: 'দোকান ও স্থাপনা আইন', en: 'Shops and Establishment Act' },
      { bn: 'ডাকঘর আইন', en: 'Post Office Act' },
    ],
    correctIndex: 1,
    explanation: {
      bn: 'বন আইন ১৯২৭ (সংশোধিত) এবং বন্যপ্রাণী সংরক্ষণ আইন ২০১২ অনুযায়ী সংরক্ষিত বনের গাছ কাটা ও পাচার শাস্তিযোগ্য অপরাধ।',
      en: 'The Forest Act of 1927 (Amended) and the Wildlife Conservation Act 2012 penalize illegal felling and timber trafficking.',
    },
  },
];

const SLOGAN_CARDS: SloganItem[] = [
  {
    id: 'sl-1',
    text: {
      bn: 'একটি পরিণত বৃক্ষ কাটা মানে শত প্রাণের অক্সিজেন কেড়ে নেওয়া—বৃক্ষ নিধন রুখুন, জীবন বাঁচান।',
      en: 'To fell a mature tree is to silence a century of breath—halt deforestation, protect life.',
    },
    context: { bn: 'জনসচেতনতা ও র‍্যালি ব্যানার', en: 'Public Awareness Banner' },
  },
  {
    id: 'sl-2',
    text: {
      bn: 'চারা রোপণ হোক উৎসব, পুরোনো গাছ রক্ষা হোক দায়িত্ব।',
      en: 'Make planting saplings a civic celebration, and defending mature trees a sacred duty.',
    },
    context: { bn: 'শিক্ষাপ্রতিষ্ঠান ও সামাজিক প্রচার', en: 'School & Community Campaign' },
  },
  {
    id: 'sl-3',
    text: {
      bn: 'উন্নয়ন মানে সবুজ ধ্বংস নয়—গাছ বাঁচিয়ে পথ গড়ুন, ছায়াময় নগর গড়ুন।',
      en: 'Progress never requires barren concrete—build infrastructure around living trees.',
    },
    context: { bn: 'নগর সবুজায়ন প্রচারাভিযান', en: 'Urban Canopy Advocacy' },
  },
  {
    id: 'sl-4',
    text: {
      bn: 'সুন্দরবন বাঁচলে উপকূল বাঁচবে; অরণ্য বাঁচলে আগামী প্রজন্ম বাঁচবে।',
      en: 'When the mangroves stand, the coast endures; when forests thrive, tomorrow breathes.',
    },
    context: { bn: 'উপকূল ও জলবায়ু বার্তা', en: 'Coastal Resilience Call' },
  },
];

export function AwarenessSection({ lang, onJumpToPledge }: AwarenessSectionProps) {
  const [activeTab, setActiveTab] = useState<AwarenessTab>('myths');
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const copy = UI_COPY.awarenessSection;

  const answeredCount = Object.keys(selectedAnswers).length;
  const correctCount = QUIZ_QUESTIONS.reduce((acc, q) => {
    return selectedAnswers[q.id] === q.correctIndex ? acc + 1 : acc;
  }, 0);

  const handleSelectOption = (questionId: string, optionIdx: number) => {
    if (selectedAnswers[questionId] !== undefined) return;
    setSelectedAnswers((prev) => ({ ...prev, [questionId]: optionIdx }));
  };

  const handleResetQuiz = () => {
    setSelectedAnswers({});
  };

  const handleCopySlogan = async (item: SloganItem) => {
    try {
      await navigator.clipboard.writeText(item.text[lang]);
      setCopiedId(item.id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <section id="awareness" className="scroll-mt-20 py-20 border-t border-[#D6CEBE] bg-[#F4F0E8]/45">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header & Segmented Mode Switcher */}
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

          <div
            role="tablist"
            aria-label={copy.title[lang]}
            className="flex flex-wrap gap-1.5 p-1 bg-[#EBE6DF] border border-[#D6CEBE] w-fit"
          >
            {(['myths', 'quiz', 'slogans'] as AwarenessTab[]).map((tab) => {
              const active = activeTab === tab;
              return (
                <button
                  key={tab}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#FBF9F5] text-[#1C1917] shadow-xs'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  {copy.tabs[tab][lang]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab 1: Myths vs Scientific Reality */}
        {activeTab === 'myths' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {MYTH_FACT_LIST.map((item) => (
              <article
                key={item.id}
                className="bg-[#FBF9F5] border border-[#D6CEBE] p-6 sm:p-8 flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2 text-xs text-[#57534E]">
                    <span className="font-medium text-[#9A3412]">
                      {lang === 'bn' ? 'প্রচলিত ভুল ধারণা' : 'Common Myth'}
                    </span>
                    <span className="font-data text-[#78716C]">{item.citation[lang]}</span>
                  </div>
                  <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-[#1C1917] leading-snug">
                    {item.myth[lang]}
                  </h3>
                </div>

                <div className="pt-5 border-t border-[#EBE6DF] space-y-2">
                  <p className="text-xs font-medium text-[#14532D]">
                    {lang === 'bn' ? 'বৈজ্ঞানিক বাস্তবতা' : 'Ecological Reality'}
                  </p>
                  <p className="text-sm text-[#44403C] leading-relaxed">
                    {item.reality[lang]}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Tab 2: Interactive Awareness Quiz */}
        {activeTab === 'quiz' && (
          <div className="bg-[#FBF9F5] border border-[#D6CEBE] p-6 sm:p-10 space-y-8">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#D6CEBE]">
              <div>
                <h3 className="font-editorial text-2xl font-semibold text-[#1C1917]">
                  {lang === 'bn'
                    ? 'বন ও পরিবেশ সচেতনতা মূল্যায়ন'
                    : 'Forest Conservation Literacy Check'}
                </h3>
                <p className="text-sm text-[#57534E] mt-1">
                  {lang === 'bn'
                    ? 'প্রতিটি প্রশ্নের সঠিক উত্তর নির্বাচন করে তাৎক্ষণিক ব্যাখ্যা জানুন।'
                    : 'Select an answer for each question to reveal ecological explanations.'}
                </p>
              </div>

              <div className="flex items-center gap-4">
                <div className="text-right">
                  <div className="font-data text-xl font-semibold text-[#14532D] tabular-nums">
                    {correctCount} / {QUIZ_QUESTIONS.length}
                  </div>
                  <div className="text-xs text-[#57534E]">
                    {lang === 'bn'
                      ? `উত্তর দেওয়া হয়েছে ${answeredCount}/${QUIZ_QUESTIONS.length}`
                      : `Answered ${answeredCount} of ${QUIZ_QUESTIONS.length}`}
                  </div>
                </div>

                {answeredCount > 0 && (
                  <button
                    type="button"
                    onClick={handleResetQuiz}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium border border-[#D6CEBE] text-[#1C1917] hover:border-[#1C1917] transition-colors whitespace-nowrap shrink-0"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>{lang === 'bn' ? 'পুনরায় শুরু' : 'Reset'}</span>
                  </button>
                )}
              </div>
            </div>

            <div className="divide-y divide-[#EBE6DF]">
              {QUIZ_QUESTIONS.map((q, qIdx) => {
                const chosen = selectedAnswers[q.id];
                const isAnswered = chosen !== undefined;
                const isRight = chosen === q.correctIndex;

                return (
                  <div key={q.id} className="py-7 first:pt-2 last:pb-2 space-y-4">
                    <h4 className="font-editorial text-xl font-semibold text-[#1C1917]">
                      {lang === 'bn' ? `প্রশ্ন ০${qIdx + 1}.` : `Question 0${qIdx + 1}.`}{' '}
                      {q.question[lang]}
                    </h4>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {q.options.map((opt, optIdx) => {
                        const isSelected = chosen === optIdx;
                        const isCorrectOpt = q.correctIndex === optIdx;

                        let btnStyle =
                          'bg-[#FBF9F5] border-[#D6CEBE] text-[#1C1917] hover:border-[#1C1917]';
                        if (isAnswered) {
                          if (isCorrectOpt) {
                            btnStyle = 'bg-[#14532D]/10 border-[#14532D] text-[#14532D] font-medium';
                          } else if (isSelected && !isCorrectOpt) {
                            btnStyle = 'bg-[#9A3412]/10 border-[#9A3412] text-[#9A3412]';
                          } else {
                            btnStyle = 'bg-[#FBF9F5] border-[#EBE6DF] text-[#78716C]';
                          }
                        }

                        return (
                          <button
                            key={optIdx}
                            type="button"
                            disabled={isAnswered}
                            onClick={() => handleSelectOption(q.id, optIdx)}
                            className={`text-left px-4 py-3 border text-sm transition-colors flex items-center justify-between gap-2 ${btnStyle}`}
                          >
                            <span>{opt[lang]}</span>
                            {isAnswered && isCorrectOpt && (
                              <span className="text-xs font-medium shrink-0">
                                {lang === 'bn' ? 'সঠিক' : 'Correct'}
                              </span>
                            )}
                            {isAnswered && isSelected && !isCorrectOpt && (
                              <span className="text-xs font-medium shrink-0">
                                {lang === 'bn' ? 'ভুল' : 'Incorrect'}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {isAnswered && (
                      <p
                        className={`text-xs sm:text-sm leading-relaxed pt-1 ${
                          isRight ? 'text-[#14532D]' : 'text-[#44403C]'
                        }`}
                      >
                        {q.explanation[lang]}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            {answeredCount === QUIZ_QUESTIONS.length && (
              <div className="pt-6 border-t border-[#D6CEBE] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-sm font-medium text-[#1C1917]">
                  {lang === 'bn'
                    ? `আপনি ${QUIZ_QUESTIONS.length}টি প্রশ্নের মধ্যে ${correctCount}টির সঠিক উত্তর দিয়েছেন। এবার সবুজ শপথ গ্রহণ করে উদ্যোগটি বাস্তবায়ন করুন।`
                    : `You scored ${correctCount} out of ${QUIZ_QUESTIONS.length}. Turn awareness into direct action with a reforestation pledge.`}
                </p>
                <button
                  type="button"
                  onClick={onJumpToPledge}
                  className="px-5 py-2.5 bg-[#14532D] text-[#FBF9F5] text-sm font-medium hover:bg-[#166534] transition-colors whitespace-nowrap shrink-0"
                >
                  {lang === 'bn' ? 'সবুজ শপথ নিন' : 'Take the Pledge'}
                </button>
              </div>
            )}
          </div>
        )}

        {/* Tab 3: Shareable Awareness Slogans */}
        {activeTab === 'slogans' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SLOGAN_CARDS.map((item) => {
              const isCopied = copiedId === item.id;
              return (
                <div
                  key={item.id}
                  className="bg-[#FBF9F5] border border-[#D6CEBE] p-6 sm:p-8 flex flex-col justify-between gap-6"
                >
                  <div className="space-y-3">
                    <span className="text-xs text-[#57534E] block">{item.context[lang]}</span>
                    <p className="font-editorial text-xl sm:text-2xl font-semibold text-[#1C1917] leading-snug">
                      “{item.text[lang]}”
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#EBE6DF] flex items-center justify-between">
                    <span className="text-xs text-[#78716C]">
                      {lang === 'bn' ? 'প্রচারণায় ব্যবহারযোগ্য' : 'Ready for campaign sharing'}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopySlogan(item)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium border border-[#D6CEBE] bg-[#F4F0E8] text-[#1C1917] hover:border-[#1C1917] transition-colors whitespace-nowrap shrink-0"
                    >
                      {isCopied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#14532D]" />
                          <span>{lang === 'bn' ? 'কপি হয়েছে' : 'Copied'}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>{lang === 'bn' ? 'স্লোগান কপি করুন' : 'Copy Slogan'}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
