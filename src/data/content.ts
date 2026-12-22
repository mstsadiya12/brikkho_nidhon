import heroForestContrast from '../assets/images/hero_forest_contrast_1796117067716.jpg';
import causeLoggingTimber from '../assets/images/cause_logging_timber_1796117067718.jpg';
import causeUrbanEncroachment from '../assets/images/cause_urban_encroachment_1796117068816.jpg';
import impactSundarbansErosion from '../assets/images/impact_sundarbans_erosion_1796117069507.jpg';
import solutionReforestation from '../assets/images/solution_reforestation_saplings_1796117069000.jpg';

export type Lang = 'bn' | 'en';

export type CauseCategory = 'all' | 'logging' | 'urbanization' | 'agriculture' | 'climate';

export interface LocalizedText {
  bn: string;
  en: string;
}

export interface DossierItem {
  id: string;
  accessionCode: string;
  category: Exclude<CauseCategory, 'all'>;
  tier: 'lead' | 'secondary' | 'archive';
  title: LocalizedText;
  subtitle: LocalizedText;
  region: LocalizedText;
  year: string;
  readTime: LocalizedText;
  image?: string;
  imageCaption?: LocalizedText;
  summary: LocalizedText;
  fullReport: LocalizedText[];
  annualLossRate: LocalizedText;
  primaryDriver: LocalizedText;
  threatenedSpecies: LocalizedText;
  recommendedAction: LocalizedText;
}

export interface BiomeProfile {
  id: string;
  name: LocalizedText;
  region: LocalizedText;
  co2KgPerTreeYear: number;
  o2KgPerTreeYear: number;
  replacementRatio: number;
  tempImpactPer100Trees: number;
  erosionRiskLevel: LocalizedText;
}

export interface ChecklistItem {
  id: string;
  title: LocalizedText;
  detail: LocalizedText;
  impactNote: LocalizedText;
}

export interface PledgeEntry {
  id: string;
  name: string;
  location: string;
  saplings: number;
  note: string;
  date: string;
}

export const IMAGES = {
  heroForestContrast,
  causeLoggingTimber,
  causeUrbanEncroachment,
  impactSundarbansErosion,
  solutionReforestation,
};

export const UI_COPY = {
  brand: { bn: 'বৃক্ষনিধন', en: 'BrikhoNidon' },
  nav: {
    causes: { bn: 'কারণ ও সমীক্ষা', en: 'Causes' },
    calculator: { bn: 'ক্ষতির হিসাব', en: 'Calculator' },
    awareness: { bn: 'সচেতনতা', en: 'Awareness' },
    solutions: { bn: 'প্রতিরোধ ও আইন', en: 'Solutions' },
    pledge: { bn: 'সবুজ শপথ', en: 'Pledge' },
  },
  headerCta: { bn: 'শপথ নিন', en: 'Take Pledge' },
  hero: {
    kicker: {
      bn: 'পরিবেশ ও বন সংরক্ষণ সমীক্ষা · ২০২৬',
      en: 'FORESTRY & ECOLOGICAL MONOGRAPH · 2026',
    },
    headline: {
      bn: 'বৃক্ষ নিধন: সবুজের অন্তর্ধান ও আমাদের অস্তিত্বের সংকট',
      en: 'Deforestation: The Vanishing Canopy and Our Ecological Reckoning',
    },
    deck: {
      bn: 'অবাধ বৃক্ষনিধন কেবল বনের পরিসরই কমাচ্ছে না—এটি মাটির ক্ষয়, উষ্ণতা বৃদ্ধি, জীববৈচিত্র্য ধ্বংস এবং উপকূলীয় জনপদের সুরক্ষা কবচকে ভেঙে দিচ্ছে। তথ্য, কারণ ও প্রতিরোধের সমন্বিত প্রামাণ্য সংকলন।',
      en: 'Unchecked tree felling erodes fertile topsoil, accelerates regional warming, and strips coastal communities of their natural shield. Explore documented causes, quantify tree loss, and commit to restoration.',
    },
    primaryCta: { bn: 'সবুজ শপথ নিন', en: 'Commit to Plant' },
    secondaryCta: { bn: 'সমীক্ষা পড়ুন', en: 'Read the Dossier' },
    heroCaption: {
      bn: 'চিত্র ১ — সংরক্ষিত চিরহরিৎ অরণ্যের প্রান্তসীমায় নির্বিচার বৃক্ষ কর্তনের খতিয়ান।',
      en: 'Fig. 1 — Edge transition where primary tropical woodland meets freshly cleared timber stumps.',
    },
  },
  ribbon: {
    stat1Value: { bn: '১৫ বিলিয়ন+', en: '15 Billion+' },
    stat1Label: { bn: 'বার্ষিক বৃক্ষ নিধন (বৈশ্বিক)', en: 'Trees felled globally each year' },
    stat2Value: { bn: '১০ মিলিয়ন হে.', en: '10M Hectares' },
    stat2Label: { bn: 'প্রতি বছর হ্রাসপ্রাপ্ত বনভূমি', en: 'Annual forest cover lost worldwide' },
    stat3Value: { bn: '১৩.৬%', en: '13.6%' },
    stat3Label: { bn: 'বাংলাদেশের বর্তমান বৃক্ষ আচ্ছাদন', en: 'Remaining dense canopy benchmark' },
    langLabel: { bn: 'ভাষা নির্বাচন', en: 'Language' },
  },
  causesSection: {
    index: { bn: '০১. কারণ ও আঞ্চলিক সমীক্ষা', en: '01. Causes & Regional Dossiers' },
    title: {
      bn: 'বন উজাড়ের নেপথ্য কারণ ও প্রামাণ্য ক্ষেত্র',
      en: 'Documented Drivers of Forest Loss',
    },
    subtitle: {
      bn: 'নির্দিষ্ট কারণ অনুযায়ী ফিল্টার করুন এবং পূর্ণাঙ্গ পরিবেশগত প্রতিবেদন দেখতে যেকোনো নথিতে ক্লিক করুন।',
      en: 'Filter by structural driver and select any record to open its full archival ecological dossier.',
    },
    filters: {
      all: { bn: 'সবগুলো', en: 'All Records' },
      logging: { bn: 'অবৈধ কাঠ সংগ্রহ', en: 'Logging' },
      urbanization: { bn: 'নগরায়ণ ও ইটভাটা', en: 'Urbanization' },
      agriculture: { bn: 'কৃষি ও ভূমি দখল', en: 'Agriculture' },
      climate: { bn: 'উপকূলীয় ভাঙন ও জলবায়ু', en: 'Climate & Erosion' },
    },
    openDossier: { bn: 'পূর্ণ প্রতিবেদন দেখুন', en: 'Inspect Dossier' },
  },
  calculatorSection: {
    index: { bn: '০২. পরিবেশগত ক্ষতির পরিমাপক', en: '02. Ecological Deficit Simulator' },
    title: {
      bn: 'কতগুলো গাছ কাটা মানে কত বড় শূন্যতা?',
      en: 'Quantifying the Loss of Mature Trees',
    },
    subtitle: {
      bn: 'একটি পরিণত গাছ কাটলে শুধু কাঠ নয়, কয়েক দশকের অক্সিজেন উৎপাদন ও কার্বন শোষণ ক্ষমতা হারিয়ে যায়। নিচে গাছের সংখ্যা ও বনাঞ্চল নির্বাচন করে ক্ষতির বাস্তব হিসাব দেখুন।',
      en: 'Felling a mature tree removes decades of carbon storage and canopy cooling. Adjust tree count, biome, and timeframe to calculate the real ecological deficit.',
    },
    treeCountLabel: { bn: 'কর্তিত পরিণত গাছের সংখ্যা', en: 'Mature Trees Felled' },
    biomeLabel: { bn: 'বনাঞ্চল বা প্রজাতির ধরন', en: 'Forest Biome Profile' },
    yearsLabel: { bn: 'ক্ষতির সময়কাল', en: 'Projection Horizon' },
    metrics: {
      co2: { bn: 'বায়ুমণ্ডলে অতিরিক্ত CO₂', en: 'Unabsorbed CO₂ Burden' },
      o2: { bn: 'অক্সিজেন ঘাটতি', en: 'Oxygen Production Deficit' },
      saplings: { bn: 'সমতা ফেরাতে প্রয়োজনীয় চারা', en: 'Replacement Saplings Needed' },
      temp: { bn: 'স্থানীয় মাইক্রো-তাপমাত্রা বৃদ্ধি', en: 'Local Canopy Heat Rise' },
      peopleUnit: { bn: 'জনের বার্ষিক শ্বাস-প্রশ্বাসের সমান', en: 'annual human oxygen supply' },
      tonUnit: { bn: 'মেট্রিক টন', en: 'Metric Tons' },
      saplingNote: {
        bn: 'পরিণত ছায়া ও কার্বন সমতা ফেরাতে প্রতি গাছের বিপরীতে',
        en: 'Required to offset survival rate & canopy maturity',
      },
    },
  },
  awarenessSection: {
    index: { bn: '০৩. গণসচেতনতা ও জ্ঞান যাচাই', en: '03. Public Awareness & Literacy' },
    title: {
      bn: 'বৃক্ষ নিধন রোধে সচেতনতা: ভ্রান্ত ধারণা বনাম বিজ্ঞান',
      en: 'Forest Awareness: Common Myths vs. Ecological Reality',
    },
    subtitle: {
      bn: 'সঠিক তথ্যই পরিবেশ রক্ষার প্রথম ধাপ। প্রচলিত ভুল ধারণাগুলো যাচাই করুন, নিজের সচেতনতা পরীক্ষা করুন এবং অন্যদের মাঝে প্রচারের জন্য স্লোগান সংগ্রহ করুন।',
      en: 'Accurate ecological literacy is the first line of defense. Examine common myths, test your understanding in the quiz, and share awareness slogans.',
    },
    tabs: {
      myths: { bn: 'ভ্রান্ত ধারণা ও সত্য', en: 'Myths vs. Facts' },
      quiz: { bn: 'সচেতনতা কুইজ', en: 'Awareness Quiz' },
      slogans: { bn: 'সচেতনতামূলক স্লোগান', en: 'Shareable Slogans' },
    },
  },
  solutionsSection: {
    index: { bn: '০৪. প্রতিরোধ, আইন ও করণীয়', en: '04. Policy, Law & Restoration' },
    title: {
      bn: 'নিধন রোধ ও সবুজ পুনরুদ্ধারের রূপরেখা',
      en: 'Frameworks for Conservation and Recovery',
    },
    leadQuote: {
      bn: '“একটি পরিণত শাল বা সুন্দরী বৃক্ষ কেটে দশটি চারা রোপণ করলেও তাৎক্ষণিক বাস্তুতন্ত্র ফিরে আসে না; তাই বৃক্ষনিধন রোধই বনায়নের প্রথম শর্ত।”',
      en: '“Planting ten saplings cannot immediately replace one century-old canopy tree; halting indiscriminate felling remains the primary condition of ecological survival.”',
    },
    editorialPara1: {
      bn: 'বনাঞ্চল রক্ষা কেবল সরকারি বন বিভাগের একক দায়িত্ব নয়। জ্বালানি কাঠের পরিবর্তে উন্নত চুলা ও সৌরশক্তির প্রসার, ইটভাটায় কাঠ পোড়ানো নিষিদ্ধকরণ এবং স্থানীয় জনগোষ্ঠীকে সামাজিক বনায়নের অংশীদার করার মাধ্যমে বৃক্ষনিধন নাটকীয়ভাবে কমানো সম্ভব।',
      en: 'Forest stewardship extends beyond state forestry departments. Transitioning brick kilns away from timber fuel, expanding clean cooking alternatives, and empowering local communities through co-managed social forestry demonstrably halt illegal clearing.',
    },
    editorialPara2: {
      bn: 'পাশাপাশি প্রতিটি অবকাঠামো প্রকল্পে শতবর্ষী গাছ রক্ষা করে নকশা প্রণয়ন এবং শহরাঞ্চলে দেশীয় প্রজাতির (নিম, বট, জারুল, শাল, অর্জুন) বৃক্ষরোপণ বাধ্যতামূলক করা জরুরি।',
      en: 'Equally vital is designing civic infrastructure around heritage trees and mandating native species—such as Neem, Arjun, Jarul, and Sal—in urban greening corridors rather than water-intensive exotic monocultures.',
    },
    caption: {
      bn: 'চিত্র ৪ — সুস্থ অরণ্যতলে দেশীয় প্রজাতির চারা রোপণ ও প্রাকৃতিক পুনর্জন্ম।',
      en: 'Fig. 4 — Native sapling regeneration beneath an intact multi-layered forest canopy.',
    },
    legalHeading: { bn: 'আইনি কাঠামো ও নথি', en: 'Legal Citations & Statutes' },
    checklistHeading: { bn: 'নাগরিক করণীয় তালিকা', en: 'Citizen Action Checklist' },
    checklistProgress: { bn: 'সম্পন্ন পদক্ষেপ', en: 'Actions Adopted' },
  },
  pledgeSection: {
    index: { bn: '০৫. নাগরিক অঙ্গীকার ও শপথ', en: '05. Citizen Restoration Pledge' },
    title: {
      bn: 'সবুজ রক্ষায় আপনার অঙ্গীকার লিপিবদ্ধ করুন',
      en: 'Record Your Reforestation Commitment',
    },
    subtitle: {
      bn: 'অন্তত একটি দেশীয় গাছ লাগানো এবং আপনার এলাকার পুরোনো গাছ রক্ষার শপথ নিন। আপনার অঙ্গীকার এই ব্রাউজারে সংরক্ষিত থাকবে।',
      en: 'Commit to planting native trees or defending existing mature canopy in your neighborhood. Your pledge is saved locally and updates the community tally.',
    },
    formName: { bn: 'আপনার নাম', en: 'Your Name' },
    formNamePlaceholder: { bn: 'যেমন: তানভীর আহমেদ', en: 'e.g., Tanvir Ahmed' },
    formCity: { bn: 'জেলা / শহর', en: 'District / City' },
    formCityPlaceholder: { bn: 'যেমন: সিলেট / ঢাকা', en: 'e.g., Sylhet / Dhaka' },
    formSaplings: { bn: 'রোপণযোগ্য চারার সংখ্যা', en: 'Saplings Committed' },
    formNote: { bn: 'ব্যক্তিগত অঙ্গীকার বা বার্তা', en: 'Personal Commitment Note' },
    formNotePlaceholder: {
      bn: 'আমি প্রতি বর্ষায় বাড়ির আঙিনায় ও সড়কের পাশে দেশীয় গাছ লাগাব...',
      en: 'I commit to planting native fruit and shade saplings this monsoon...',
    },
    submitBtn: { bn: 'শপথ গ্রহণ করুন', en: 'Submit Pledge' },
    totalSaplingsLabel: { bn: 'মোট অঙ্গীকারকৃত চারা', en: 'Total Committed Saplings' },
    totalPledgersLabel: { bn: 'অংশগ্রহণকারী নাগরিক', en: 'Participating Citizens' },
    recentHeading: { bn: 'সাম্প্রতিক নাগরিক অঙ্গীকার', en: 'Recent Citizen Pledges' },
    certificateTitle: { bn: 'নাগরিক বৃক্ষরক্ষা সনদ', en: 'Citizen Forest Stewardship Certificate' },
  },
  footer: {
    colophon: {
      bn: 'বৃক্ষনিধন · পরিবেশ সচেতনতা ও প্রামাণ্য সমীক্ষা। সকল অঙ্গীকার এবং চেকলিস্ট তথ্য আপনার ডিভাইসে নিরাপদভাবে সংরক্ষিত হয়।',
      en: 'BrikhoNidon · Ecological Monograph & Conservation Archive. Checklist states and citizen pledges persist locally in your browser.',
    },
    backToTop: { bn: 'উপরে ফিরুন', en: 'Back to Top' },
  },
};

export const DOSSIER_ITEMS: DossierItem[] = [
  {
    id: 'madhupur-logging',
    accessionCode: 'DOC-2026-01',
    category: 'logging',
    tier: 'lead',
    title: {
      bn: 'শালবন ও পাহাড়ি বনাঞ্চলে বাণিজ্যিক কাঠ পাচারের আগ্রাসন',
      en: 'Commercial Timber Extraction Across Deciduous Sal & Hill Tracts',
    },
    subtitle: {
      bn: 'মধুপুর গড় ও পার্বত্য চট্টগ্রামের সংরক্ষিত বনে শতবর্ষী মাতৃবৃক্ষ উজাড়',
      en: 'Loss of century-old mother trees in Madhupur Tract and Chattogram Hill Forests',
    },
    region: { bn: 'মধুপুর ও পার্বত্য চট্টগ্রাম', en: 'Madhupur & Hill Tracts' },
    year: '2026',
    readTime: { bn: '৫ মিনিট পাঠ', en: '5 min read' },
    image: IMAGES.causeLoggingTimber,
    imageCaption: {
      bn: 'চিত্র ২ — ভোরের কুয়াশায় কর্তিত শক্ত কাঠের গুঁড়ি; প্রাকৃতিক ছায়াচ্ছাদন হারানোর প্রত্যক্ষ চিহ্ন।',
      en: 'Fig. 2 — Felled hardwood timber stacked at dawn; direct fragmentation of mature forest canopy.',
    },
    summary: {
      bn: 'আসবাবপত্র শিল্প ও অবৈধ করাতকলের চাহিদা মেটাতে রাতের আঁধারে পরিপক্ব শাল, সেগুন ও গর্জন গাছ কেটে ফেলা হচ্ছে, যা বনের প্রাকৃতিক পুনর্জন্ম ব্যাহত করে।',
      en: 'Illegal sawmills and commercial timber demand target mature Sal, Teak, and Garjan trees, severing seed dispersal and forest regeneration cycles.',
    },
    fullReport: [
      {
        bn: 'শালবনের একটি পরিপক্ব গাছ কেবল কাঠের উৎস নয়; এর বিস্তৃত শিকড় ভূগর্ভস্থ পানির স্তর ধরে রাখে এবং শত শত পরজীবী উদ্ভিদ, পাখি ও কীটপতঙ্গের আশ্রয়স্থল তৈরি করে। মধুপুর ও গাজীপুর অঞ্চলে অনিয়ন্ত্রিত বৃক্ষনিধনের ফলে প্রাকৃতিক শালবনের বড় অংশ এখন খণ্ডিত অবস্থায় রয়েছে।',
        en: 'A mature Sal tree anchors groundwater tables and hosts hundreds of epiphytes, birds, and pollinators. Fragmentation in Madhupur and Gazipur has reduced contiguous natural Sal canopy into isolated patches.',
      },
      {
        bn: 'গবেষণায় দেখা গেছে, প্রাকৃতিক বহুজাতিক বন কেটে সেখানে ইউক্যালিপটাস বা আকাশমণির মতো দ্রুতবর্ধনশীল বিদেশি গাছের একক বাগান গড়ে তোলা হলে মাটির আর্দ্রতা দ্রুত কমে যায় এবং স্থানীয় বন্যপ্রাণী খাদ্য সংকটে পড়ে।',
        en: 'Replacing diverse native stands with exotic monocultures such as Eucalyptus or Acacia depletes soil moisture rapidly and strips native fauna of food sources.',
      },
    ],
    annualLossRate: { bn: 'প্রায় ১.৮% বনাঞ্চল হ্রাস / বছর', en: '~1.8% canopy degradation / yr' },
    primaryDriver: { bn: 'অবৈধ করাতকল ও আসবাব কাঠের চাহিদা', en: 'Unregulated sawmills & timber trade' },
    threatenedSpecies: { bn: 'শাল, গর্জন, বৈলাম ও মুখপোড়া হনুমান', en: 'Sal, Garjan, Boilam & Capped Langur' },
    recommendedAction: {
      bn: 'বন-সংলগ্ন এলাকায় লাইসেন্সবিহীন করাতকল বন্ধ এবং স্যাটেলাইটভিত্তিক নজরদারি জোরদার করা।',
      en: 'Close unlicensed perimeter sawmills and deploy community-backed satellite canopy alerts.',
    },
  },
  {
    id: 'urban-brick-kilns',
    accessionCode: 'DOC-2026-02',
    category: 'urbanization',
    tier: 'secondary',
    title: {
      bn: 'অপরিকল্পিত নগরায়ণ ও ইটভাটার জ্বালানিতে সবুজ ধ্বংস',
      en: 'Urban Sprawl & Timber-Fired Brick Kilns at the Woodland Edge',
    },
    subtitle: {
      bn: 'শহরের সীমানা বিস্তৃতি এবং শিল্প-জ্বালানি হিসেবে বনজ কাঠের ব্যবহার',
      en: 'Peri-urban construction expansion and illicit fuelwood consumption',
    },
    region: { bn: 'ঢাকা, সাভার ও গাজীপুর বলয়', en: 'Dhaka–Gazipur Peri-Urban Belt' },
    year: '2026',
    readTime: { bn: '৪ মিনিট পাঠ', en: '4 min read' },
    image: IMAGES.causeUrbanEncroachment,
    imageCaption: {
      bn: 'চিত্র ৩ — বনের সীমান্তে ইটের স্থাপনা ও চিমনি-ধোঁয়ার ক্রমবর্ধমান বিস্তার।',
      en: 'Fig. 3 — Expanding brick infrastructure and kiln emissions encroaching on peri-urban woodlands.',
    },
    summary: {
      bn: 'রাস্তা প্রশস্তকরণ, আবাসন প্রকল্প ও ইটভাটার চুল্লিতে প্রতি বছর লক্ষ লক্ষ ঘনফুট গাছ পোড়ানো হচ্ছে, যা শহরের তাপদ্বীপ (Urban Heat Island) প্রভাব তীব্রতর করছে।',
      en: 'Road widening, unplanned housing, and brick kiln furnaces consume vast quantities of fuelwood annually, intensifying urban heat islands.',
    },
    fullReport: [
      {
        bn: 'নগরের বুক থেকে বট, অশ্বত্থ ও শতবর্ষী সড়ক-বৃক্ষ কেটে ফেলায় ঢাকা ও আশপাশের শহরগুলোতে গ্রীষ্মকালীন তাপমাত্রা গ্রামাঞ্চলের চেয়ে ৩ থেকে ৫ ডিগ্রি সেলসিয়াস পর্যন্ত বেশি অনুভূত হচ্ছে।',
        en: 'Clearing century-old roadside Banyan and Rain trees elevates summer surface temperatures in dense cities by 3°C to 5°C compared to shaded rural corridors.',
      },
      {
        bn: 'ইটভাটায় কয়লার বিকল্প হিসেবে চোরাই কাঠের ব্যবহার রোধ করতে পরিবেশবান্ধব কংক্রিট ব্লক ও জিগজ্যাগ প্রযুক্তির বাধ্যতামূলক প্রয়োগ অপরিহার্য হয়ে পড়েছে।',
        en: 'Mandating hollow concrete blocks and modern non-timber kiln standards is essential to eliminate industrial fuelwood harvesting.',
      },
    ],
    annualLossRate: { bn: 'নগর-সবুজের ২২% হ্রাস (এক দশকে)', en: '22% urban green cover drop in 10 yrs' },
    primaryDriver: { bn: 'আবাসন সম্প্রসারণ ও ইটভাটার জ্বালানি', en: 'Real estate sprawl & brick kiln fuelwood' },
    threatenedSpecies: { bn: 'দেশীয় আম, কাঁঠাল, বট ও পাখির আবাস', en: 'Heritage Banyan, Mango & urban avifauna' },
    recommendedAction: {
      bn: 'ইটভাটায় কাঠ পোড়ানোর বিরুদ্ধে ভ্রাম্যমাণ আদালত এবং প্রকল্প নকশায় বৃক্ষ সংরক্ষণ বাধ্যতামূলক করা।',
      en: 'Enforce strict kiln fuel bans and mandate tree-preserving urban infrastructure blueprints.',
    },
  },
  {
    id: 'sundarbans-coastal',
    accessionCode: 'DOC-2026-03',
    category: 'climate',
    tier: 'secondary',
    title: {
      bn: 'সুন্দরবন ও উপকূলীয় ম্যানগ্রোভ বনের ক্ষয় ও লবণাক্ততা',
      en: 'Mangrove Bank Erosion & Salinity Pressure in the Sundarbans',
    },
    subtitle: {
      bn: 'প্রাকৃতিক দুর্যোগের ঢাল হিসেবে পরিচিত ম্যানগ্রোভ বনাঞ্চলের সংকট',
      en: 'Fragility of the coastal delta shield protecting millions from cyclones',
    },
    region: { bn: 'খুলনা, সাতক্ষীরা ও বাগেরহাট', en: 'Sundarbans Delta Region' },
    year: '2026',
    readTime: { bn: '৪ মিনিট পাঠ', en: '4 min read' },
    image: IMAGES.impactSundarbansErosion,
    imageCaption: {
      bn: 'চিত্র ৪ — জোয়ার-ভাটার ভাঙনে উন্মুক্ত ম্যানগ্রোভ শিকড় ও নদীর তীরক্ষয়।',
      en: 'Fig. 4 — Exposed mangrove root systems along an eroding tidal riverbank at dusk.',
    },
    summary: {
      bn: 'সুন্দরবনের সুন্দরী ও গেওয়া গাছ ঘূর্ণিঝড় ও জলোচ্ছ্বাসের গতিবেগ কমিয়ে কোটি মানুষের প্রাণ বাঁচায়; কিন্তু নদীতীরের ভাঙন, লবণাক্ততা ও অবৈধ গাছ কাটায় এই প্রাচীর দুর্বল হচ্ছে।',
      en: 'Sundri and Gewa mangroves absorb cyclone storm surges, yet tidal erosion, rising salinity, and illicit cutting weaken this living barrier.',
    },
    fullReport: [
      {
        bn: 'সিডর, আইলা বা আম্ফানের মতো প্রলয়ঙ্করী ঘূর্ণিঝড়ে সুন্দরবন নিজে ক্ষতবিক্ষত হয়ে বাংলাদেশের দক্ষিণ-পশ্চিমাঞ্চলকে রক্ষা করেছে। ম্যানগ্রোভ বৃক্ষের জটিল শ্বাসমূল পলি জমাতে সাহায্য করে এবং মাটিকে সাগরের ঢেউয়ের হাত থেকে আঁকড়ে রাখে।',
        en: 'During major cyclones, the Sundarbans absorbs destructive wind and surge energy. Mangrove pneumatophores trap sediment and stabilize delta islands against rising tides.',
      },
      {
        bn: 'উজানে মিঠা পানির প্রবাহ কমে যাওয়ায় লবণাক্ততা বৃদ্ধি পাচ্ছে, যার ফলে প্রধান প্রজাতি সুন্দরী গাছে “আগামরা” (Top-dying) রোগের প্রকোপ বাড়ছে।',
        en: 'Reduced upstream freshwater flow increases salinity, accelerating top-dying disease in native Sundri trees.',
      },
    ],
    annualLossRate: { bn: 'উপকূলীয় চরের ৩.৪ বর্গকিমি / বছর', en: '3.4 sq km shoreline retreat / yr' },
    primaryDriver: { bn: 'লবণাক্ততা বৃদ্ধি ও অবৈধ চিংড়ি ঘের বিস্তার', en: 'Salinity intrusion & coastal encroachment' },
    threatenedSpecies: { bn: 'সুন্দরী, গেওয়া, গরান ও বেঙ্গল টাইগার', en: 'Sundri, Gewa, Goran & Bengal Tiger' },
    recommendedAction: {
      bn: 'উপকূলীয় সবুজ বেষ্টনী সম্প্রসারণ এবং সুন্দরবনের চারপাশে ১০ কিমি পরিবেশগত সংকটাপন্ন এলাকা রক্ষা।',
      en: 'Expand coastal mangrove belts and strictly enforce the 10km Ecologically Critical Area buffer.',
    },
  },
  {
    id: 'hill-agriculture-clearing',
    accessionCode: 'DOC-2026-04',
    category: 'agriculture',
    tier: 'archive',
    title: {
      bn: 'বাণিজ্যিক একক চাষ ও নির্বিচার ভূমি রূপান্তর',
      en: 'Monoculture Plantations & Unplanned Agricultural Clearing',
    },
    subtitle: {
      bn: 'প্রাকৃতিক বন পুড়িয়ে তামাক, রাবার ও বাণিজ্যিক চাষাবাদের বিস্তার',
      en: 'Clearing mixed native forests for tobacco curing and cash-crop monocultures',
    },
    region: { bn: 'বান্দরবান ও লামা উপত্যকা', en: 'Bandarban & Lama Valleys' },
    year: '2026',
    readTime: { bn: '৩ মিনিট পাঠ', en: '3 min read' },
    summary: {
      bn: 'পাহাড়ি ঝিরির আশপাশের প্রাকৃতিক বন উজাড় করে তামাক শোধনের জ্বালানি সংগ্রহ ও বাণিজ্যিক বাগান তৈরির ফলে পাহাড়ের ঝরনাগুলো শুকিয়ে যাচ্ছে।',
      en: 'Clearing watershed forests for tobacco curing fuelwood and monocultures dries up natural hill streams and triggers landslides.',
    },
    fullReport: [
      {
        bn: 'তামাক পাতা পোড়ানোর চুল্লিতে বিপুল পরিমাণ পাহাড়ি বনজ কাঠ ব্যবহার করা হয়। এতে একদিকে পাহাড় ন্যাড়া হয়ে ভূমিধসের ঝুঁকি বাড়ছে, অন্যদিকে প্রাকৃতিক জলাধার বা ঝিরিগুলো পানিশূন্য হয়ে পড়ছে।',
        en: 'Tobacco curing kilns consume immense volumes of native hillside timber, destabilizing slopes and drying perennial hill streams.',
      },
    ],
    annualLossRate: { bn: 'পাহাড়ি ঝিরি অববাহিকার ৪৫% ক্ষতিগ্রস্ত', en: '45% watershed canopy degraded' },
    primaryDriver: { bn: 'তামাক চুল্লি ও বাণিজ্যিক লিজ চাষ', en: 'Tobacco curing fuel & monocrop conversion' },
    threatenedSpecies: { bn: 'বাঁশ, বেত, অর্কিড ও পাহাড়ি জলাধার', en: 'Wild Bamboo, Cane, Orchids & Hill Streams' },
    recommendedAction: {
      bn: 'জলাধার-সংলগ্ন বন সংরক্ষণ এবং কৃষকদের পরিবেশবান্ধব মিশ্র ফলবাগানে সহায়তা প্রদান।',
      en: 'Protect stream watersheds and subsidize multi-tier agroforestry alternatives.',
    },
  },
  {
    id: 'wildfire-peat-loss',
    accessionCode: 'DOC-2026-05',
    category: 'climate',
    tier: 'archive',
    title: {
      bn: 'তীব্র খরা, দাবানল ও বৈশ্বিক ক্রান্তীয় বনের সংকোচন',
      en: 'Prolonged Drought, Forest Fires & Global Tropical Canopy Loss',
    },
    subtitle: {
      bn: 'আমাজন থেকে দক্ষিণ এশিয়া—তাপপ্রবাহ ও শুষ্ক মৌসুমে অরণ্যহানি',
      en: 'From the Amazon basin to South Asia—heatwaves accelerating dry-season canopy fires',
    },
    region: { bn: 'বৈশ্বিক ও আঞ্চলিক ক্রান্তীয় অঞ্চল', en: 'Global Tropical Belt' },
    year: '2026',
    readTime: { bn: '৩ মিনিট পাঠ', en: '3 min read' },
    summary: {
      bn: 'জলবায়ু পরিবর্তনের ফলে শুষ্ক মৌসুম দীর্ঘায়িত হচ্ছে, ফলে বনের শুকনো পাতায় আগুন ধরে দ্রুত বিস্তীর্ণ বনাঞ্চল ছাই হয়ে যাচ্ছে।',
      en: 'Longer dry seasons caused by climate warming turn fragmented forest edges into tinderboxes during summer heatwaves.',
    },
    fullReport: [
      {
        bn: 'খণ্ডিত বনভূমি প্রান্তের আর্দ্রতা ধরে রাখতে পারে না। বৈশ্বিক তাপমাত্রা ১.৫ ডিগ্রি সেলসিয়াস সীমার কাছাকাছি পৌঁছানোর সাথে সাথে প্রাকৃতিক কার্বন সিঙ্ক হিসেবে কাজ করা বনগুলো নিজেরাই কার্বন নির্গমনের উৎসে পরিণত হওয়ার ঝুঁকিতে পড়ছে।',
        en: 'Fragmented woodlands lose interior humidity. As global temperatures climb, stressed tropical forests risk shifting from carbon sinks into net carbon emitters.',
      },
    ],
    annualLossRate: { bn: '৩.৭ মিলিয়ন হে. প্রাথমিক ক্রান্তীয় বন / বছর', en: '3.7M ha primary tropical loss / yr' },
    primaryDriver: { bn: 'তাপপ্রবাহ, খরা ও ভূমি পরিষ্কারের আগুন', en: 'Extreme heatwaves & land-clearing fires' },
    threatenedSpecies: { bn: 'ক্রান্তীয় মহাবৃক্ষ ও পরাগায়নকারী পতঙ্গ', en: 'Old-growth Dipterocarps & pollinators' },
    recommendedAction: {
      bn: 'অগ্নিনির্বাপক বনাঞ্চল করিডোর তৈরি ও বন সংলগ্ন আগুন জ্বালানোয় কঠোর নিষেধাজ্ঞা।',
      en: 'Maintain green firebreaks and ban dry-season agricultural burning near forest borders.',
    },
  },
];

export const BIOME_PROFILES: BiomeProfile[] = [
  {
    id: 'sal',
    name: { bn: 'মধুপুর শাল ও দেশীয় মিশ্র বন', en: 'Sal & Native Deciduous Forest' },
    region: { bn: 'মধুপুর, ভাওয়াল ও বরেন্দ্র', en: 'Madhupur, Bhawal & Barind' },
    co2KgPerTreeYear: 22.5,
    o2KgPerTreeYear: 118,
    replacementRatio: 10,
    tempImpactPer100Trees: 0.42,
    erosionRiskLevel: { bn: 'উচ্চ (ভূপৃষ্ঠের মাটি ক্ষয়)', en: 'High Topsoil Erosion Risk' },
  },
  {
    id: 'mangrove',
    name: { bn: 'সুন্দরবন ম্যানগ্রোভ বনাঞ্চল', en: 'Sundarbans Mangrove Ecosystem' },
    region: { bn: 'দক্ষিণ-পশ্চিম উপকূলীয় ব-দ্বীপ', en: 'Southwest Coastal Delta' },
    co2KgPerTreeYear: 38.0,
    o2KgPerTreeYear: 132,
    replacementRatio: 12,
    tempImpactPer100Trees: 0.35,
    erosionRiskLevel: { bn: 'অতি উচ্চ (নদী ভাঙন ও জলোচ্ছ্বাস)', en: 'Critical Tidal Surge & Erosion Risk' },
  },
  {
    id: 'hill',
    name: { bn: 'পাহাড়ি চিরহরিৎ অরণ্য', en: 'Hill Tract Tropical Evergreen' },
    region: { bn: 'সিলেট ও পার্বত্য চট্টগ্রাম', en: 'Sylhet & Chattogram Hills' },
    co2KgPerTreeYear: 29.4,
    o2KgPerTreeYear: 126,
    replacementRatio: 11,
    tempImpactPer100Trees: 0.48,
    erosionRiskLevel: { bn: 'অতি উচ্চ (পাহাড় ধসের ঝুঁকি)', en: 'Severe Landslide & Watershed Risk' },
  },
  {
    id: 'urban',
    name: { bn: 'নগর ও সড়কপাশের শতবর্ষী ছায়াবৃক্ষ', en: 'Urban Heritage Shade Canopy' },
    region: { bn: 'ঢাকা, চট্টগ্রাম ও বিভাগীয় শহর', en: 'Metropolitan & Road Corridors' },
    co2KgPerTreeYear: 24.0,
    o2KgPerTreeYear: 115,
    replacementRatio: 9,
    tempImpactPer100Trees: 0.65,
    erosionRiskLevel: { bn: 'তীব্র তাপদ্বীপ ও বায়ুদূষণ বৃদ্ধি', en: 'Severe Urban Heat Island Spike' },
  },
];

export const LEGAL_CITATIONS = [
  {
    code: 'ACT 1927',
    title: { bn: 'বন আইন, ১৯২৭ (সংশোধিত)', en: 'The Forest Act, 1927 (Amended)' },
    detail: {
      bn: 'সংরক্ষিত বনাঞ্চলে অনুমতি ব্যতীত বৃক্ষ কর্তন, অগ্নিসংযোগ ও কাঠ পরিবহন দণ্ডনীয় অপরাধ।',
      en: 'Prohibits unauthorized felling, timber transport, and encroachment within reserved forests.',
    },
  },
  {
    code: 'ACT 2012',
    title: {
      bn: 'বন্যপ্রাণী (সংরক্ষণ ও নিরাপত্তা) আইন, ২০১২',
      en: 'Wildlife Conservation & Security Act, 2012',
    },
    detail: {
      bn: 'বন্যপ্রাণীর প্রাকৃতিক আবাসস্থল ও অভয়ারণ্যের বৃক্ষ ধ্বংস করা কঠোরভাবে নিষিদ্ধ।',
      en: 'Safeguards critical wildlife sanctuaries and native habitats from habitat destruction.',
    },
  },
  {
    code: 'ECA 1995',
    title: {
      bn: 'বাংলাদেশ পরিবেশ সংরক্ষণ আইন, ১৯৯৫',
      en: 'Environment Conservation Act, 1995',
    },
    detail: {
      bn: 'প্রতিবেশগত সংকটাপন্ন এলাকা (ECA)-য় সবুজ আচ্ছাদন বিনষ্টকারী শিল্প ও ইটভাটা নিষিদ্ধ।',
      en: 'Restricts polluting kilns and destructive land conversion inside Ecologically Critical Areas.',
    },
  },
];

export const CITIZEN_CHECKLIST: ChecklistItem[] = [
  {
    id: 'native-planting',
    title: {
      bn: 'বিদেশি নয়, দেশীয় প্রজাতির গাছ রোপণ',
      en: 'Plant Native Species Over Exotic Monocultures',
    },
    detail: {
      bn: 'নিম, অর্জুন, হরীতকী, আমড়া, জারুল বা বকুল—যা স্থানীয় পাখি ও মাটির উপযোগী।',
      en: 'Choose Neem, Arjun, Jarul, or Bakul that nourish local birds and soil microbes.',
    },
    impactNote: { bn: 'জীববৈচিত্র্য +৩ গুণ', en: '3x Biodiversity Support' },
  },
  {
    id: 'paper-reduction',
    title: {
      bn: 'কাগজের অপচয় রোধ ও ডিজিটাল নথির ব্যবহার',
      en: 'Minimize Virgin Paper & Choose Recycled Timber',
    },
    detail: {
      bn: 'অপ্রয়োজনীয় প্রিন্ট এড়িয়ে চলা এবং পুনর্ব্যবহৃত কাগজ ও বাঁশের বিকল্প পণ্য ব্যবহার করা।',
      en: 'Reduce single-use paper packaging and verify sustainable sourcing on wood furniture.',
    },
    impactNote: { bn: 'কাঠের চাহিদা হ্রাস', en: 'Lowers Pulp Demand' },
  },
  {
    id: 'heritage-tree-defense',
    title: {
      bn: 'এলাকার পুরোনো গাছ রক্ষায় সামাজিক অবস্থান',
      en: 'Advocate for Mature Neighborhood Shade Trees',
    },
    detail: {
      bn: 'রাস্তা বা ভবন নির্মাণের নামে শতবর্ষী গাছ কাটার আগে বিকল্প নকশার দাবি তোলা।',
      en: 'Request tree-preserving design reviews whenever civic roadwork threatens mature trees.',
    },
    impactNote: { bn: 'কার্বন ভান্ডার সুরক্ষা', en: 'Preserves Carbon Vaults' },
  },
  {
    id: 'sapling-care',
    title: {
      bn: 'রোপণের পর অন্তত ২ বছর চারার পরিচর্যা',
      en: 'Nurture Planted Saplings for 24 Months',
    },
    detail: {
      bn: 'গাছ লাগিয়েই দায়িত্ব শেষ নয়; বেড়া দেওয়া, পানি দেওয়া ও গবাদিপশু থেকে রক্ষা নিশ্চিত করা।',
      en: 'Protect young saplings with tree guards and dry-season watering until roots establish.',
    },
    impactNote: { bn: 'টিকে থাকার হার ৮৫%+', en: '85%+ Survival Rate' },
  },
];

export const INITIAL_PLEDGES: PledgeEntry[] = [
  {
    id: 'p-1',
    name: 'ফারহানা ইয়াসমিন',
    location: 'সিলেট',
    saplings: 25,
    note: 'টিলার ঢালে পাহাড়ি ভাঙন রোধে ২৫টি দেশীয় অর্জুন ও জাম চারা রোপণ ও পরিচর্যা করব।',
    date: '২০২৬-১১-২৪',
  },
  {
    id: 'p-2',
    name: 'রাশেদুল করিম',
    location: 'রাজশাহী',
    saplings: 15,
    note: 'বরেন্দ্র অঞ্চলে তাপমাত্রা কমাতে সড়কের পাশে ১৫টি নিম ও তালগাছের চারা লাগাব।',
    date: '২০২৬-১১-২৭',
  },
  {
    id: 'p-3',
    name: 'Sadia Rahman',
    location: 'Khulna',
    saplings: 40,
    note: 'Joining our coastal youth drive to plant 40 Golpata and mangrove saplings along the polder.',
    date: '2026-11-29',
  },
  {
    id: 'p-4',
    name: 'মাহমুদুল হাসান',
    location: 'ঢাকা',
    saplings: 10,
    note: 'ছাদবাগান ও পাড়ার খালি জায়গায় ১০টি ফলদ ও ঔষধি গাছ রোপণের অঙ্গীকার করছি।',
    date: '2026-11-30',
  },
];
