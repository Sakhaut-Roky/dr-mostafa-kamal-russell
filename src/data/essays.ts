export type EssayCategory =
  | "Energy, Science & Civilization"
  | "International Law & Governance"
  | "Philosophy, Psychology & Sufism"
  | "Literature, Culture & Satire";

export interface EssaySection {
  id: string;
  heading: string;
  headingBn: string;
  paragraphs: string[];
  paragraphsBn: string[];
  pullQuote?: string;
  pullQuoteBn?: string;
}

export interface Essay {
  slug: string;
  number: string;
  category: EssayCategory;
  categoryBn: string;
  featured?: boolean;
  publishedDate: string;
  publishedDateBn: string;
  readTimeMinutes: number;
  readTimeLabel: string;
  readTimeLabelBn: string;
  audioDuration: string;
  coverImage: string;
  coverAlt: string;
  title: string;
  titleBn: string;
  subtitle: string;
  subtitleBn: string;
  excerpt: string;
  excerptBn: string;
  tags: string[];
  sections: EssaySection[];
  epigraph?: { text: string; author: string };
}

export const ESSAY_CATEGORIES: {
  id: EssayCategory;
  shortLabel: string;
  labelBn: string;
  description: string;
  descriptionBn: string;
}[] = [
  {
    id: "Energy, Science & Civilization",
    shortLabel: "Energy & Civilization",
    labelBn: "জ্বালানি, বিজ্ঞান ও সভ্যতা",
    description: "Post-fossil civilization, Green & Pink Hydrogen, fusion, and energy geopolitics.",
    descriptionBn: "মানবসভ্যতার ভবিষ্যৎ, গ্রিন ও পিংক হাইড্রোজেন, জ্বালানি ভূ-রাজনীতি এবং প্রযুক্তির বিবর্তন।",
  },
  {
    id: "International Law & Governance",
    shortLabel: "Law & Governance",
    labelBn: "আন্তর্জাতিক আইন ও শাসনব্যবস্থা",
    description: "Energy contracts, mineral resources law, and global policy architecture.",
    descriptionBn: "জ্বালানি চুক্তি, খনিজ সম্পদ আইন এবং বৈশ্বিক নীতিনির্ধারণ।",
  },
  {
    id: "Philosophy, Psychology & Sufism",
    shortLabel: "Philosophy & Sufism",
    labelBn: "দর্শন, মনস্তত্ত্ব ও সুফিবাদ",
    description: "Human existence, modern psychology, solitude, and classical Sufi wisdom.",
    descriptionBn: "মানুষ, অস্তিত্ববাদ, মনস্তত্ত্ব এবং ধ্রুপদী দর্শনের আধুনিক পাঠ।",
  },
  {
    id: "Literature, Culture & Satire",
    shortLabel: "Literature & Satire",
    labelBn: "সাহিত্য, সংস্কৃতি ও রম্যরচনা",
    description: "Literary criticism, sociological satire, and cultural reflection.",
    descriptionBn: "সাহিত্য সমালোচনা, সমাজতাত্ত্বিক রম্যরচনা ও বিশ্লেষণ।",
  },
];

export const essays: Essay[] = [
  {
    slug: "post-fossil-civilization-and-thermodynamic-sovereignty",
    number: "ESSAY 01",
    category: "Energy, Science & Civilization",
    categoryBn: "জ্বালানি, বিজ্ঞান ও সভ্যতা",
    featured: true,
    publishedDate: "November 2026",
    publishedDateBn: "নভেম্বর ২০২৬",
    readTimeMinutes: 14,
    readTimeLabel: "14 min read",
    readTimeLabelBn: "১৪ মিনিট পাঠ",
    audioDuration: "13:40",
    coverImage: "/images/russell/hydrogen-fusion.jpg",
    coverAlt: "Dr. Mohammad Mostafa Kamal Russell — Post-Fossil Civilization, Hydrogen and Fusion Power",
    title: "The Post-Fossil Civilization: Thermodynamics, Sovereignty, and the Architecture of the Next Century",
    titleBn: "জীবাশ্ম-পরবর্তী মানবসভ্যতা: তাপগতিবিদ্যা, সার্বভৌমত্ব ও আগামীর শতাব্দীর রূপরেখা",
    subtitle: "Why exiting hydrocarbons is not merely an environmental treaty—it is the greatest civilizational re-engineering since the dawn of agriculture.",
    subtitleBn: "কেন জীবাশ্ম জ্বালানি থেকে উত্তরণ কেবল একটি পরিবেশ চুক্তি নয়—বরং কৃষিযুগের পর মানবসভ্যতার বৃহত্তম পুনর্গঠন।",
    excerpt:
      "Every great epoch of human history has been quietly written by its dominant energy carrier. As hydrocarbon dominance reaches its geological and climatic horizon, nations must build dual Green & Pink Hydrogen infrastructure or inherit structural dependency.",
    excerptBn:
      "মানব ইতিহাসের প্রতিটি মহাযুগ নীরবে রচিত হয়েছে তার প্রধান জ্বালানি উৎসের দ্বারা। জীবাশ্ম জ্বালানির যুগ যখন তার সীমায় পৌঁছেছে, তখন রাষ্ট্রগুলোর সামনে এক কঠিন বাস্তবতা: গ্রিন ও পিংক হাইড্রোজেন-ভিত্তিক জিরো-কার্বন অবকাঠামো গড়ে তোলা, নয়তো দীর্ঘস্থায়ী পরনির্ভরতা বরণ করা।",
    tags: ["Post-Fossil Civilization", "Thermodynamics", "Green Hydrogen", "Pink Hydrogen", "Principia Energetica"],
    epigraph: {
      text: "Civilizations do not run on rhetoric or paper currency; they run on ordered energy guided by moral law.",
      author: "Principia Energetica, Book I",
    },
    sections: [
      {
        id: "the-hidden-grammar",
        heading: "I. The Hidden Thermodynamic Grammar of History",
        headingBn: "১. ইতিহাসের অদৃশ্য তাপগতিবিদ্যার ব্যাকরণ",
        paragraphs: [
          "Historians customarily narrate the rise and fall of civilizations through monarchs, constitutions, and naval battles. Yet beneath the visible theater of treaties and parliaments lies a quieter, unforgiving substrate: the physics of energy conversion. Agrarian empires were bounded by photosynthetic yield and muscular work; the modern world was conjured into existence by unlocking hundreds of millions of years of compressed sunlight buried as coal, oil, and natural gas.",
          "This geological inheritance granted humanity extraordinary miracles—antibiotics, transoceanic aviation, urban sanitation, and global digital networks. Yet it also bred a dangerous epistemological illusion: that infinite economic complexity could be sustained by finite, carbon-intensive extraction without destabilizing the biosphere.",
        ],
        paragraphsBn: [
          "ইতিহাসবিদেরা সাধারণত সভ্যতার উত্থান-পতন ব্যাখ্যা করেন সম্রাট, সংবিধান কিংবা যুদ্ধের ইতিহাসের মধ্য দিয়ে। কিন্তু রাষ্ট্রনীতি ও কূটনীতির দৃশ্যমান মঞ্চের নিচে কাজ করে আরও নীরব ও অলঙ্ঘনীয় এক শক্তি—শক্তি রূপান্তরের পদার্থবিজ্ঞান। আধুনিক বিশ্ব নির্মিত হয়েছে লক্ষ লক্ষ বছরের সঞ্চিত কয়লা, তেল ও প্রাকৃতিক গ্যাস উন্মোচনের মাধ্যমে।",
          "এই ভূতাত্ত্বিক উত্তরাধিকার মানবজাতিকে অসাধারণ সব সাফল্য দিয়েছে, কিন্তু একইসাথে এটি এক বিপজ্জনক ভ্রম তৈরি করেছে: যে সীমিত ও কার্বন-নির্ভর সম্পদের ওপর দাঁড়িয়ে পৃথিবীর বাস্তুতন্ত্রকে অস্থিতিশীল না করেই অনন্ত প্রবৃদ্ধি সম্ভব।",
        ],
        pullQuote:
          "Energy transition is not a luxury reserved for wealthy nations; for emerging deltas, it is the foundational condition of fiscal independence.",
        pullQuoteBn:
          "জ্বালানি রূপান্তর কেবল ধনী দেশগুলোর বিলাসিতা নয়; উদীয়মান বদ্বীপ অর্থনীতির জন্য এটি অর্থনৈতিক সার্বভৌমত্বের প্রাথমিক শর্ত।",
      },
      {
        id: "dual-hydrogen-backbone",
        heading: "II. The Dual Hydrogen Backbone: Green & Pink Hydrogen",
        headingBn: "২. দ্বৈত হাইড্রোজেন মেরুদণ্ড: গ্রিন ও পিংক হাইড্রোজেন",
        paragraphs: [
          "Direct renewable electrification is unmatched for light mobility, buildings, and digital infrastructure, yet the structural bones of civilization—primary steel, ammonia fertilizer, glass, cement, and ocean freight—require high-grade thermal and chemical energy density.",
          "That is why a mature national strategy divides its hydrogen architecture into two complementary pillars: Green Hydrogen—harnessing solar, offshore wind, and coastal electrolysis—and Pink Hydrogen, coupling Small Modular Reactors (SMRs) with High-Temperature Steam Electrolysis for uninterrupted 24/7 baseload industrial supply.",
        ],
        paragraphsBn: [
          "হালকা পরিবহন ও গৃহস্থালিতে নবায়নযোগ্য বিদ্যুৎ অতুলনীয় হলেও, সভ্যতার মূল কাঠামো—ইস্পাত, সার, সিমেন্ট ও সমুদ্র পরিবহনের জন্য প্রয়োজন উচ্চ-ঘনত্বের তাপ ও রাসায়নিক শক্তি।",
          "এ কারণেই একটি পরিপক্ব জাতীয় জ্বালানি কৌশল হাইড্রোজেন বিভাগকে দুটি পরিপূরক ধারায় বিভক্ত করে: গ্রিন হাইড্রোজেন (সৌর ও বায়ুচালিত ইলেকট্রোলাইসিস) এবং পিংক হাইড্রোজেন (পারমাণবিক রিঅ্যাক্টর ও উচ্চ-তাপমাত্রার বাষ্প ইলেকট্রোলাইসিসের মাধ্যমে ২৪/৭ নিরবচ্ছিন্ন শিল্প জ্বালানি)।",
        ],
      },
      {
        id: "the-ethic-of-reason",
        heading: "III. Reconciling Engineering with Moral Law",
        headingBn: "৩. প্রকৌশল ও নৈতিক আইনের সমন্বয়",
        paragraphs: [
          "Technology alone never saves a civilization. A genuine post-fossil civilization demands a double synthesis: rigorous thermodynamic engineering wedded to equitable international energy law.",
        ],
        paragraphsBn: [
          "কেবল প্রযুক্তি কখনোই কোনো সভ্যতাকে রক্ষা করতে পারে না। একটি প্রকৃত জীবাশ্ম-পরবর্তী সভ্যতা নির্মাণের জন্য প্রয়োজন দ্বৈত সমন্বয়—নিখুঁত প্রকৌশলবিদ্যা এবং ন্যায়ভিত্তিক আন্তর্জাতিক জ্বালানি আইন।",
        ],
      },
    ],
  },
  {
    slug: "hydrogen-plasma-cells-and-the-proton-paradigm",
    number: "ESSAY 02",
    category: "Energy, Science & Civilization",
    categoryBn: "জ্বালানি, বিজ্ঞান ও সভ্যতা",
    publishedDate: "October 2026",
    publishedDateBn: "অক্টোবর ২০২৬",
    readTimeMinutes: 12,
    readTimeLabel: "12 min read",
    readTimeLabelBn: "১২ মিনিট পাঠ",
    audioDuration: "11:20",
    coverImage: "/images/russell/green-hydrogen.jpg",
    coverAlt: "Dr. Mohammad Mostafa Kamal Russell — Green Hydrogen Electrolysis and Clean Energy",
    title: "Green Hydrogen & The Proton Paradigm: Renewable Electrolysis, Plasma Cells & Coastal Sovereignty",
    titleBn: "গ্রিন হাইড্রোজেন ও দ্য প্রোটন প্যারাডাইম: নবায়নযোগ্য ইলেকট্রোলাইসিস, প্লাজমা সেল ও উপকূলীয় সার্বভৌমত্ব",
    subtitle: "Moving beyond catalytic bottlenecks to unlock scalable renewable Green Hydrogen for coastal industrial belts.",
    subtitleBn: "ক্যাটালিটিক সীমাবদ্ধতা অতিক্রম করে উপকূলীয় শিল্পাঞ্চলের জন্য টেকসই গ্রিন হাইড্রোজেন শক্তির উন্মোচন।",
    excerpt:
      "Green Hydrogen turns tropical sunshine, offshore wind, and riverine water into zero-carbon industrial fuel—anchored by next-generation non-precious catalysts and coastal 200 MW plant architectures.",
    excerptBn:
      "গ্রিন হাইড্রোজেন সৌরশক্তি, উপকূলীয় বায়ু এবং বিশুদ্ধ পানিকে কার্বনমুক্ত শিল্প জ্বালানিতে রূপান্তর করে—যার ভিত্তি আধুনিক ন্যানো-ক্যাটালিস্ট ও ২০০ মেগাওয়াট উপকূলীয় পাওয়ার প্ল্যান্ট নকশা।",
    tags: ["Green Hydrogen", "Plasma Cell", "Electrochemistry", "Heavy Industry"],
    sections: [
      {
        id: "catalytic-frontier",
        heading: "I. Breaking the Precious-Metal Bottleneck in Green Hydrogen",
        headingBn: "১. গ্রিন হাইড্রোজেনে মূল্যবান ধাতুর সীমাবদ্ধতা অতিক্রম",
        paragraphs: [
          "Conventional proton exchange membrane (PEM) electrolyzers remain constrained by platinum-group metals—principally iridium and platinum—whose geological scarcity creates both cost floors and geopolitical chokepoints. Achieving terawatt-scale Green Hydrogen deployment demands 2D graphene nanomaterials and hybrid plasma-assisted dissociation pathways.",
          "By combining controlled low-temperature plasma excitation with advanced ceramic-metallic electrodes, reaction kinetics accelerate without thermal degradation of stack components.",
        ],
        paragraphsBn: [
          "প্রচলিত প্রোটন এক্সচেঞ্জ মেমব্রেন (PEM) ইলেকট্রোলাইজার প্লাটিনাম ও ইরিডিয়ামের মতো বিরল ধাতুর ওপর নির্ভরশীল। টেরাওয়াট-স্কেল গ্রিন হাইড্রোজেন উৎপাদনের জন্য প্রয়োজন টু-ডি গ্রাফিন ন্যানো-ক্যাটালিস্ট ও হাইব্রিড প্লাজমা-সহায়িত প্রযুক্তি।",
          "নিয়ন্ত্রিত নিম্ন-তাপমাত্রার প্লাজমা উত্তেজনার সাথে উন্নত সিরামিক-ধাতব ইলেকট্রোড যুক্ত করলে বিক্রিয়ার গতি বহুগুণ বাড়ে এবং যন্ত্রাংশের স্থায়িত্ব অক্ষুণ্ণ থাকে।",
        ],
        pullQuote:
          "Whoever masters low-loss proton transport masters the chemical currency of the zero-carbon century.",
        pullQuoteBn:
          "যারা স্বল্প-ক্ষয়ের প্রোটন পরিবহন প্রযুক্তি আয়ত্ত করবে, তারাই জিরো-কার্বন শতাব্দীর অর্থনৈতিক নেতৃত্ব দেবে।",
      },
      {
        id: "industrial-corridors",
        heading: "II. Coastal Synergy & The 200 MW Riverine Plant Blueprint",
        headingBn: "২. উপকূলীয় সমন্বয় ও ২০০ মেগাওয়াট গ্রিন হাইড্রোজেন প্ল্যান্ট",
        paragraphs: [
          "Co-locating riverine and coastal Green Hydrogen plants directly beside urea fertilizer complexes and electric-arc green steel mills eliminates costly transoceanic boil-off losses and immediately strengthens national trade balances.",
        ],
        paragraphsBn: [
          "উপকূলীয় সার কারখানা ও গ্রিন ইস্পাত শিল্পের পাশেই গ্রিন হাইড্রোজেন প্ল্যান্ট স্থাপন করলে পরিবহন অপচয় দূর হয় এবং জাতীয় বাণিজ্য ঘাটতি দ্রুত হ্রাস পায়।",
        ],
      },
    ],
  },
  {
    slug: "pink-hydrogen-and-nuclear-hydrogen-synergy",
    number: "ESSAY 03",
    category: "Energy, Science & Civilization",
    categoryBn: "জ্বালানি, বিজ্ঞান ও সভ্যতা",
    publishedDate: "November 2026",
    publishedDateBn: "নভেম্বর ২০২৬",
    readTimeMinutes: 13,
    readTimeLabel: "13 min read",
    readTimeLabelBn: "১৩ মিনিট পাঠ",
    audioDuration: "12:15",
    coverImage: "/images/russell/pink-hydrogen.jpg",
    coverAlt: "Dr. Mohammad Mostafa Kamal Russell — Pink Hydrogen and Nuclear-Hydrogen Synergy via SMRs",
    title: "Pink Hydrogen & Nuclear-Hydrogen Synergy: Baseload Clean Molecules via SMRs and High-Temperature Electrolysis",
    titleBn: "পিংক হাইড্রোজেন ও পারমাণবিক-হাইড্রোজেন সমন্বয়: SMR ও উচ্চ-তাপমাত্রার ইলেকট্রোলাইসিসে ২৪/৭ ক্লিন এনার্জি",
    subtitle: "Why land-scarce industrial economies need Pink Hydrogen alongside Green Hydrogen to guarantee 24/7 decarbonized heavy manufacturing.",
    subtitleBn: "ঘনবসতিপূর্ণ ও স্বল্প-ভূমির শিল্প অর্থনীতিতে নিরবচ্ছিন্ন কার্বনমুক্ত উৎপাদনের জন্য গ্রিন হাইড্রোজেনের পাশাপাশি পিংক হাইড্রোজেন কেন অপরিহার্য।",
    excerpt:
      "Pink Hydrogen pairs zero-carbon nuclear electricity and high-grade reactor steam with Solid Oxide Electrolyzers (HTSE), achieving 90%+ capacity factors and slashing electrical power demand by nearly a third.",
    excerptBn:
      "পিংক হাইড্রোজেন পারমাণবিক বিদ্যুৎ ও রিঅ্যাক্টরের উচ্চ তাপশক্তিকে সলিড-অক্সাইড ইলেকট্রোলাইজারের সাথে যুক্ত করে ৯০%-এর বেশি ক্যাপাসিটি ফ্যাক্টর নিশ্চিত করে এবং বিদ্যুৎ খরচ প্রায় এক-তৃতীয়াংশ কমিয়ে আনে।",
    tags: ["Pink Hydrogen", "Nuclear-Hydrogen Synergy", "SMRs", "HTSE", "Baseload Energy"],
    epigraph: {
      text: "Green Hydrogen captures the rhythm of the sun and wind; Pink Hydrogen delivers the unwavering pulse of baseload physics.",
      author: "Power Energy International Research Centre",
    },
    sections: [
      {
        id: "why-pink-hydrogen",
        heading: "I. Overcoming Intermittency & Land Constraints",
        headingBn: "১. আবহাওয়া-নির্ভরতা ও জমির সীমাবদ্ধতা উত্তরণ",
        paragraphs: [
          "Renewable Green Hydrogen is indispensable wherever vast arid land and strong wind profiles exist. Yet densely populated nations—where every hectare of fertile alluvial soil is vital for food security—face a hard physical constraint when attempting to power 24/7 steel mills and chemical complexes solely through intermittent renewables.",
          "Pink Hydrogen resolves this structural bottleneck. Powered by compact Small Modular Reactors (SMRs) or existing nuclear power stations operating at 90–95% annual capacity factors, Pink Hydrogen plants run around the clock regardless of monsoon cloud cover or nightfall—requiring less than one-twentieth the land area of equivalent solar-hydrogen fields.",
        ],
        paragraphsBn: [
          "বিস্তীর্ণ জমি ও প্রবল বায়ুপ্রবাহ আছে এমন অঞ্চলে গ্রিন হাইড্রোজেন অনন্য। কিন্তু বাংলাদেশের মতো ঘনবসতিপূর্ণ দেশে, যেখানে প্রতিটি একর উর্বর কৃষিভূমি খাদ্য নিরাপত্তার জন্য অমূল্য, সেখানে কেবল সৌরবিদ্যুৎ দিয়ে ২৪/৭ ভারী শিল্পের হাইড্রোজেন চাহিদা মেটানো কঠিন।",
          "পিংক হাইড্রোজেন এই সংকটের কার্যকর সমাধান দেয়। স্মল মডুলার রিঅ্যাক্টর (SMR) বা পারমাণবিক বিদ্যুৎকেন্দ্র থেকে ৯০–৯৫% ক্যাপাসিটি ফ্যাক্টরে চালিত পিংক হাইড্রোজেন প্ল্যান্ট মেঘলা বর্ষা কিংবা রাত—সব সময় নিরবচ্ছিন্ন হাইড্রোজেন উৎপাদন করে, এবং সমপরিমাণ সোলার-হাইড্রোজেনের তুলনায় বিশ ভাগের এক ভাগেরও কম জমি ব্যবহার করে।",
        ],
        pullQuote:
          "Combining Green Hydrogen and Pink Hydrogen transforms clean fuel from an intermittent experiment into an unbreakable industrial backbone.",
        pullQuoteBn:
          "গ্রিন হাইড্রোজেন ও পিংক হাইড্রোজেনের সমন্বয় ক্লিন ফুয়েলকে একটি অটুট জাতীয় শিল্প মেরুদণ্ডে পরিণত করে।",
      },
      {
        id: "htse-thermodynamics",
        heading: "II. High-Temperature Steam Electrolysis (HTSE) Efficiency",
        headingBn: "২. হাই-টেম্পারেচার স্টিম ইলেকট্রোলাইসিসের (HTSE) দক্ষতা",
        paragraphs: [
          "Unlike conventional low-temperature electrolyzers that rely exclusively on electricity to split liquid water, nuclear-coupled High-Temperature Steam Electrolysis (HTSE) uses 700–850°C reactor thermal heat directly to vaporize and superheat water. Because thermal energy replaces a substantial fraction of electrical work in the Gibbs free energy equation, electrical consumption drops by 25–30% per kilogram of hydrogen produced.",
          "Paired with transparent IAEA-aligned regulatory architecture and international energy law safeguards, Pink Hydrogen represents one of the highest-efficiency pathways to net-zero steel, ammonia, and synthetic aviation fuels.",
        ],
        paragraphsBn: [
          "প্রচলিত নিম্ন-তাপমাত্রার ইলেকট্রোলাইজার কেবল বিদ্যুৎ ব্যবহার করে পানি বিভাজন করে। পক্ষান্তরে পারমাণবিক-সংযুক্ত হাই-টেম্পারেচার স্টিম ইলেকট্রোলাইসিস (HTSE) সরাসরি রিঅ্যাক্টরের ৭০০–৮৫০ ডিগ্রি সেলসিয়াস তাপ ব্যবহার করে, ফলে প্রতি কেজি হাইড্রোজেন উৎপাদনে বিদ্যুৎ খরচ ২৫–৩০% কমে যায়।",
          "আন্তর্জাতিক পরমাণু শক্তি সংস্থা (IAEA)-এর নিরাপত্তা মানদণ্ড ও স্বচ্ছ জ্বালানি আইনের অধীনে পিংক হাইড্রোজেন নেট-জিরো ইস্পাত, অ্যামোনিয়া ও সিন্থেটিক এভিয়েশন ফুয়েলের অন্যতম কার্যকর পথ।",
        ],
      },
    ],
  },
  {
    slug: "sovereign-energy-contracts-and-the-crisis-of-isds",
    number: "ESSAY 04",
    category: "International Law & Governance",
    categoryBn: "আন্তর্জাতিক আইন ও শাসনব্যবস্থা",
    publishedDate: "October 2026",
    publishedDateBn: "অক্টোবর ২০২৬",
    readTimeMinutes: 15,
    readTimeLabel: "15 min read",
    readTimeLabelBn: "১৫ মিনিট পাঠ",
    audioDuration: "14:50",
    coverImage: "/images/russell/executive-law.jpg",
    coverAlt: "Dr. Engineer Advocate Mohammad Mostafa Kamal Russell — International Energy Law and Governance",
    title: "Sovereign Energy Contracts in an Age of Climate Urgency: Reforming Stabilization & Arbitration",
    titleBn: "জলবায়ু সংকটের যুগে সার্বভৌম জ্বালানি চুক্তি: স্থিতিশীলতা ধারা ও আন্তর্জাতিক সালিশি সংস্কার",
    subtitle: "How outdated 20th-century treaty clauses handcuff clean energy policy—and how jurists can write balanced post-fossil agreements.",
    subtitleBn: "বিংশ শতাব্দীর পুরোনো চুক্তি ধারা কীভাবে নবায়নযোগ্য জ্বালানি নীতিকে বাধাগ্রস্ত করে এবং আধুনিক আইনজ্ঞরা কীভাবে ভারসাম্যপূর্ণ চুক্তি রচনা করতে পারেন।",
    excerpt:
      "When a developing nation attempts to phase out uneconomic thermal power plants, it often collides not with physics, but with opaque stabilization clauses drafted decades ago.",
    excerptBn:
      "একটি উন্নয়নশীল রাষ্ট্র যখন ব্যয়বহুল ও দূষণকারী বিদ্যুৎকেন্দ্র বন্ধ করতে চায়, তখন তা পদার্থবিজ্ঞানের চেয়েও বেশি বাধার সম্মুখীন হয় দশক আগে স্বাক্ষরিত অসামঞ্জস্যপূর্ণ আন্তর্জাতিক চুক্তির দ্বারা।",
    tags: ["International Energy Law", "ISDS Reform", "Sovereign Contracts", "PPA", "Arbitration"],
    sections: [
      {
        id: "anatomy-of-asymmetry",
        heading: "I. The Quiet Power of Stabilization Clauses",
        headingBn: "১. স্থিতিশীলতা ধারার নীরব ক্ষমতা",
        paragraphs: [
          "Most citizens never read a Power Purchase Agreement or a Production Sharing Contract, yet few legal texts shape their daily living costs more profoundly. Embedded deep inside sovereign energy contracts are 'freezing' stabilization clauses designed to insulate foreign investors against any future legislative change—including carbon pricing or environmental safety standards.",
          "While investor certainty is indispensable for attracting multi-billion-dollar infrastructure capital, absolute regulatory freezing converts democratic lawmaking into a compensable breach.",
        ],
        paragraphsBn: [
          "সাধারণ নাগরিকরা কখনো পাওয়ার পারচেজ এগ্রিমেন্ট (PPA) বা প্রোডাকশন শেয়ারিং কনট্রাক্ট (PSC) পড়েন না, অথচ এই দলিলগুলোই তাঁদের দৈনন্দিন জীবনযাত্রার ব্যয় নির্ধারণ করে। অনেক চুক্তিতে এমন 'ফ্রিজিং' ধারা থাকে যা রাষ্ট্রকে ভবিষ্যতে পরিবেশ বা কার্বন আইন প্রণয়ন থেকে কার্যত বিরত রাখে।",
          "বিনিয়োগকারীর আইনি নিশ্চয়তা অবশ্যই জরুরি, কিন্তু তার অর্থ এই নয় যে জনস্বার্থে প্রণীত জলবায়ু আইনও ক্ষতিপূরণযোগ্য লঙ্ঘন হিসেবে গণ্য হবে।",
        ],
        pullQuote:
          "A truly durable energy treaty protects legitimate capital without mortgaging the ecological sovereignty of unborn generations.",
        pullQuoteBn:
          "একটি প্রকৃত টেকসই জ্বালানি চুক্তি বৈধ বিনিয়োগকে সুরক্ষা দেয়, কিন্তু আগামী প্রজন্মের পরিবেশগত সার্বভৌমত্বকে বন্ধক রাখে না।",
      },
      {
        id: "new-jurisprudence",
        heading: "II. Toward Dynamic Equilibrium Jurisprudence",
        headingBn: "২. গতিশীল ভারসাম্যের আইনতত্ত্বের দিকে",
        paragraphs: [
          "Modern energy jurisprudence must replace rigid freezing clauses with transparent dynamic-equilibrium frameworks—embedding independent engineering assessors inside international arbitration tribunals so technical disputes are adjudicated with scientific precision.",
        ],
        paragraphsBn: [
          "আধুনিক জ্বালানি আইনে কঠোর ফ্রিজিং ধারার বদলে 'ডায়নামিক ইকুইলিব্রিয়াম' নীতি যুক্ত করতে হবে এবং আন্তর্জাতিক সালিশি ট্রাইব্যুনালে আইনজ্ঞদের পাশাপাশি স্বাধীন প্রকৌশল বিশেষজ্ঞদের অন্তর্ভুক্তি নিশ্চিত করতে হবে।",
        ],
      },
    ],
  },
  {
    slug: "mineral-sovereignty-and-ethical-extraction-law",
    number: "ESSAY 05",
    category: "International Law & Governance",
    categoryBn: "আন্তর্জাতিক আইন ও শাসনব্যবস্থা",
    publishedDate: "July 2026",
    publishedDateBn: "জুলাই ২০২৬",
    readTimeMinutes: 11,
    readTimeLabel: "11 min read",
    readTimeLabelBn: "১১ মিনিট পাঠ",
    audioDuration: "10:45",
    coverImage: "/images/russell/nanomaterials-metallurgy.jpg",
    coverAlt: "Dr. Mohammad Mostafa Kamal Russell — Nanomaterials, Critical Minerals and Resource Law",
    title: "Mineral Sovereignty in the Green Transition: Writing Ethical Resource Treaties",
    titleBn: "সবুজ রূপান্তরে খনিজ সার্বভৌমত্ব: নৈতিক সম্পদ চুক্তির রূপরেখা",
    subtitle: "Why critical minerals for electrolyzers, batteries, and turbines must never repeat the extractive injustices of the oil century.",
    subtitleBn: "ইলেকট্রোলাইজার, ব্যাটারি ও টারবাইনের জন্য প্রয়োজনীয় ক্রিটিক্যাল খনিজ যেন তেল-যুগের শোষণমূলক ইতিহাসের পুনরাবৃত্তি না ঘটায়।",
    excerpt:
      "Every solar array, wind turbine, and electrolyzer is forged from critical minerals. Without enforceable domestic beneficiation and environmental escrow laws, green supply chains risk replicating old asymmetries.",
    excerptBn:
      "প্রতিটি সোলার প্যানেল, উইন্ড টারবাইন ও ইলেকট্রোলাইজার তৈরি হয় ক্রিটিক্যাল খনিজ দিয়ে। ন্যায্য জাতীয় প্রক্রিয়াজাতকরণ আইন ছাড়া সবুজ সাপ্লাই চেইন পুরোনো বৈষম্যের পুনরাবৃত্তি ঘটাতে পারে।",
    tags: ["Mineral Law", "Critical Minerals", "Resource Sovereignty", "Metallurgy"],
    sections: [
      {
        id: "resource-wisdom",
        heading: "I. From Raw Ore Export to Domestic Value-Addition",
        headingBn: "১. কাঁচা আকরিক রপ্তানি থেকে দেশীয় মূল্যসংযোজন",
        paragraphs: [
          "History demonstrates that nations exporting unrefined raw minerals remain perpetually vulnerable to commodity cycles, while nations mastering metallurgical refining capture industrial wealth and technological knowledge. Modern mineral treaties must legally stipulate phased domestic beneficiation milestones, technology transfer, and closed-loop tailings accountability.",
        ],
        paragraphsBn: [
          "ইতিহাস সাক্ষ্য দেয়, যেসব দেশ কেবল অপরিশোধিত খনিজ রপ্তানি করে তারা চিরকাল বৈশ্বিক বাজারের অস্থিরতার শিকার হয়; আর যারা ধাতুবিদ্যা ও পরিশোধন প্রযুক্তি আয়ত্ত করে তারাই প্রকৃত শিল্পসমৃদ্ধি অর্জন করে।",
        ],
      },
    ],
  },
  {
    slug: "reason-and-the-mystic-lamp-sufism-modern-psychology",
    number: "ESSAY 06",
    category: "Philosophy, Psychology & Sufism",
    categoryBn: "দর্শন, মনস্তত্ত্ব ও সুফিবাদ",
    publishedDate: "October 2026",
    publishedDateBn: "অক্টোবর ২০২৬",
    readTimeMinutes: 13,
    readTimeLabel: "13 min read",
    readTimeLabelBn: "১৩ মিনিট পাঠ",
    audioDuration: "12:30",
    coverImage: "/images/russell/essay-sufism-silence.jpg",
    coverAlt: "Dr. Mohammad Mostafa Kamal Russell — Sufism, Sacred Silence and Modern Psychology",
    title: "Reason and the Mystic Lamp: Existential Alienation, Modern Psychology, and the Sufi Interior",
    titleBn: "যুক্তি ও মরমি প্রদীপ: আধুনিক অস্তিত্ববাদী শূন্যতা, মনস্তত্ত্ব ও সুফি নীরবতা",
    subtitle: "What Ibn Sina, Rumi, and modern depth psychology reveal about sacred silence and the quiet crisis of hyper-connected humanity.",
    subtitleBn: "ইবনে সিনা, রুমি ও আধুনিক মনস্তত্ত্ব আমাদের অতি-সংযুক্ত যুগের নীরব মানসিক সংকট ও অন্তর্গত প্রশান্তি সম্পর্কে কী নির্দেশ করে।",
    excerpt:
      "We inhabit the most technologically potent century ever recorded, yet clinical anxiety proliferates everywhere. Perhaps our crisis is not a shortage of information, but the exile of contemplative silence.",
    excerptBn:
      "আমরা ইতিহাসের সবচেয়ে প্রযুক্তিসমৃদ্ধ শতাব্দীতে বাস করছি, তবু উদ্বেগ ও অস্তিত্ববাদী ক্লান্তি সর্বত্র বিস্তৃত। সম্ভবত আমাদের সংকট তথ্যের অভাবে নয়, বরং গভীর অন্তর্দৃষ্টি ও পবিত্র নীরবতার নির্বাসনের কারণে।",
    tags: ["Philosophy", "Sufism", "Psychology", "Existentialism", "Rumi", "Ibn Sina"],
    epigraph: {
      text: "The most secret worship is that sacred silence which endures between the servant and the Creator.",
      author: "Reflections on Sufism & Interior Stillness",
    },
    sections: [
      {
        id: "paradox-of-velocity",
        heading: "I. The Paradox of Hyper-Connected Loneliness",
        headingBn: "১. অতি-সংযুক্ত নিঃসঙ্গতার কূটাভাস",
        paragraphs: [
          "Walk through any cosmopolitan boulevard today and you will witness thousands of individuals instantaneously connected to the sum of human information, yet visibly restless and inwardly fatigued. When human worth is reduced exclusively to utilitarian throughput, the soul rebels in silence.",
        ],
        paragraphsBn: [
          "আধুনিক মহানগরীতে হাজারো মানুষ মুহূর্তেই বিশ্বের সব তথ্যের সাথে যুক্ত, অথচ ভেতরে ভেতরে অস্থির, খণ্ডিত ও ক্লান্ত। যখন মানুষের মূল্য কেবল যান্ত্রিক উৎপাদনের মাপকাঠিতে বিচার করা হয়, তখন অন্তর নীরবে বিদ্রোহ করে।",
        ],
        pullQuote:
          "True rationality never mocks mystery; it bows with humility before the depth of human consciousness.",
        pullQuoteBn:
          "প্রকৃত যুক্তিবাদ কখনো রহস্যকে উপহাস করে না; বরং মানবচেতনার গভীরতার সামনে বিনম্র শ্রদ্ধায় নত হয়।",
      },
      {
        id: "aql-and-qalb",
        heading: "II. The Synthesis of Aql (Intellect) and Qalb (Discerning Heart)",
        headingBn: "২. আকল (বুদ্ধি) ও কলব (বিবেকি হৃদয়)-এর সমন্বয়",
        paragraphs: [
          "Classical polymaths knew no civil war between scientific rationality and spiritual depth. Ibn Sina wrote rigorous medical treatises by day and luminous allegories of the soul by night; Rumi deployed sharp dialectical logic to expose the arrogance of the ego before pointing toward compassionate presence.",
        ],
        paragraphsBn: [
          "ধ্রুপদী মনীষীরা বৈজ্ঞানিক যুক্তিকে আধ্যাত্মিক গভীরতার প্রতিপক্ষ হিসেবে দেখেননি। একজন বিজ্ঞানী বা আইনজ্ঞ যখন অন্তরের প্রশান্তি অর্জন করেন, তখন তাঁর বিশ্লেষণী শক্তি কমে না—বরং তা অহংমুক্ত, স্বচ্ছ ও মানবিক হয়ে ওঠে।",
        ],
      },
    ],
  },
  {
    slug: "ethics-of-attention-in-the-algorithmic-age",
    number: "ESSAY 07",
    category: "Philosophy, Psychology & Sufism",
    categoryBn: "দর্শন, মনস্তত্ত্ব ও সুফিবাদ",
    publishedDate: "June 2026",
    publishedDateBn: "জুন ২০২৬",
    readTimeMinutes: 10,
    readTimeLabel: "10 min read",
    readTimeLabelBn: "১০ মিনিট পাঠ",
    audioDuration: "09:50",
    coverImage: "/images/russell/essay-solitude.jpg",
    coverAlt: "Dr. Mohammad Mostafa Kamal Russell — Loneliness versus Solitude, The Global Polymath",
    title: "Loneliness versus Solitude: Reclaiming Deep Thought & Inner Freedom in an Algorithmic Century",
    titleBn: "একাকীত্ব বনাম নির্জনতা: অ্যালগরিদমিক শতাব্দীতে গভীর মনন ও অন্তর্গত স্বাধীনতার পুনরুদ্ধার",
    subtitle: "Why solitude is not isolation, but a deliberate spiritual and intellectual journey inward toward truth.",
    subtitleBn: "নির্জনতা কেন বিচ্ছিন্নতা নয়—বরং সত্যের সন্ধানে এক সচেতন বুদ্ধিবৃত্তিক ও আধ্যাত্মিক অভিযাত্রা।",
    excerpt:
      "Loneliness is pain; solitude is power. In an era of constant digital privacy erosion and notification loops, deliberate solitude has become the ultimate act of cognitive sovereignty.",
    excerptBn:
      "একাকীত্ব বেদনার, কিন্তু নির্জনতা শক্তির উৎস। অবিরাম ডিজিটাল কোলাহলের এই যুগে সচেতন নির্জন মননই হয়ে উঠেছে মানুষের বৌদ্ধিক সার্বভৌমত্ব রক্ষার শ্রেষ্ঠ উপায়।",
    tags: ["Psychology", "Solitude", "Attention", "Philosophy", "The Global Polymath"],
    sections: [
      {
        id: "cognitive-commons",
        heading: "I. Solitude as Intellectual Sanctuary",
        headingBn: "১. বুদ্ধিবৃত্তিক অভয়ারণ্য হিসেবে নির্জনতা",
        paragraphs: [
          "Just as environmental law protects rivers and atmospheres from unpriced pollution, we now require a personal ethic protecting human consciousness and personal privacy from perpetual micro-interruption. Deep scientific breakthroughs, lasting jurisprudence, and noble literature have never been born inside thirty-second notification loops.",
        ],
        paragraphsBn: [
          "পরিবেশ আইন যেমন নদী ও বায়ুমণ্ডলকে দূষণ থেকে রক্ষা করে, তেমনি আজ আমাদের প্রয়োজন এক ব্যক্তিগত নীতিবোধ—যা মানবমনকে অবিরাম ডিজিটাল বিঘ্ন থেকে রক্ষা করবে। কোনো মহান বৈজ্ঞানিক আবিষ্কার বা কালজয়ী সাহিত্য কখনোই ত্রিশ সেকেন্ডের নোটিফিকেশন চক্রে জন্ম নেয়নি।",
        ],
      },
    ],
  },
  {
    slug: "the-committee-to-postpone-tomorrow-sociological-satire",
    number: "ESSAY 08",
    category: "Literature, Culture & Satire",
    categoryBn: "সাহিত্য, সংস্কৃতি ও রম্যরচনা",
    publishedDate: "August 2026",
    publishedDateBn: "আগস্ট ২০২৬",
    readTimeMinutes: 9,
    readTimeLabel: "9 min read",
    readTimeLabelBn: "৯ মিনিট পাঠ",
    audioDuration: "08:45",
    coverImage: "/images/russell/editorial-city-rain.jpg",
    coverAlt: "Dr. Mohammad Mostafa Kamal Russell — Cosmopolitan Reflection and Sociological Satire",
    title: "Minutes of the High Committee to Postpone Tomorrow: A Sociological Satire",
    titleBn: "আগামীকাল স্থগিতকরণ উচ্চপর্যায়ের কমিটির কার্যবিবরণী: একটি সমাজতাত্ত্বিক রম্যরচনা",
    subtitle: "On ceremonial conferences, ornate jargon, and the sublime art of appearing extraordinarily busy while changing nothing.",
    subtitleBn: "আড়ম্বরপূর্ণ সেমিনার, ভারী পরিভাষা এবং কোনো পরিবর্তন না ঘটিয়েই ভীষণ ব্যস্ত দেখানোর সূক্ষ্ম শিল্পকলা।",
    excerpt:
      "Satire, when wielded with affection rather than malice, is society's sharpest diagnostic mirror. A playful chronicle of how bureaucratic ritual elevates procrastination into a fine civic art.",
    excerptBn:
      "বিদ্বেষহীন শালীন রম্যরচনা সমাজের সবচেয়ে স্বচ্ছ আয়না। কীভাবে আনুষ্ঠানিকতা ও কাগুজে পরিভাষা দীর্ঘসূত্রতাকে এক উচ্চমার্গীয় শিল্পকলায় পরিণত করে—তার এক রসঘন সমাজতাত্ত্বিক পাঠ।",
    tags: ["Satire", "Sociology", "Literature", "Bureaucracy", "Culture"],
    sections: [
      {
        id: "the-grand-symposium",
        heading: "I. Item One on the Agenda: Forming a Sub-Committee",
        headingBn: "১. আলোচ্যসূচি এক: একটি উপ-কমিটি গঠন",
        paragraphs: [
          "Whenever a genuinely urgent problem knocks politely at the door of modern institutional life—say, a leaking roof or an impending energy transition—a marvelous choreography immediately unfolds. Nobody fetches a ladder or a blueprint. Instead, a velvet-draped hall is booked and a distinguished panel convenes to celebrate the 'Holistic Paradigm of Future Roof Readiness.'",
          "By the third cup of cardamom tea, a nine-member Sub-Committee on Preliminary Moisture Assessment is unanimously constituted, scheduled to submit an interim draft two monsoons from Tuesday.",
        ],
        paragraphsBn: [
          "আধুনিক প্রাতিষ্ঠানিক জীবনে যখনই কোনো সত্যিকারের জরুরি সমস্যা দরজায় কড়া নাড়ে, তখনই এক অসাধারণ নাট্যমঞ্চ খুলে যায়। কেউ মই বা নকশা আনতে যান না; বরং বিলাসবহুল মিলনায়তন ভাড়া করে শুরু হয় 'ভবিষ্যৎ ছাদ-প্রস্তুতির সমন্বিত রূপকল্প' শীর্ষক সেমিনার।",
          "তৃতীয় কাপ এলাচ-চা শেষ হতেই সর্বসম্মতিক্রমে নয় সদস্যের 'প্রাথমিক আর্দ্রতা মূল্যায়ন উপ-কমিটি' গঠিত হয়, যারা আগামী দুই বর্ষা পর একটি খসড়া প্রতিবেদন দাখিল করবে।",
        ],
        pullQuote:
          "Humor is truth laughing gently at our collective vanities so that we might finally have the courage to mend them.",
        pullQuoteBn:
          "রম্যরচনা হলো সেই মৃদু হাসি, যা আমাদের সমষ্টিগত অসারতাকে আলতো করে দেখিয়ে দেয়—যেন আমরা তা সংশোধনের সাহস পাই।",
      },
      {
        id: "dignity-of-satire",
        heading: "II. Why Serious Civilizations Need Irony",
        headingBn: "২. গম্ভীর সভ্যতার জন্য কেন পরিহাসবোধ জরুরি",
        paragraphs: [
          "From Swift and Voltaire to Rajshekhar Basu (Parashuram) and Syed Mujtaba Ali, great satirists have never been cynics. When pomposity inflates beyond proportion, a single well-aimed smile deflates it far more humanely than an angry manifesto.",
        ],
        paragraphsBn: [
          "সুইফট ও ভলতেয়ার থেকে শুরু করে পরশুরাম ও সৈয়দ মুজতবা আলী—কোনো মহৎ রম্যলেখকই নৈরাশ্যবাদী ছিলেন না। অহংকার যখন মাত্রা ছাড়িয়ে যায়, তখন ক্রুদ্ধ ইশতেহারের চেয়ে একটি প্রাজ্ঞ মৃদু হাসি অনেক বেশি কার্যকর হয়।",
        ],
      },
    ],
  },
  {
    slug: "bengali-literary-modernism-and-the-global-conscience",
    number: "ESSAY 09",
    category: "Literature, Culture & Satire",
    categoryBn: "সাহিত্য, সংস্কৃতি ও রম্যরচনা",
    publishedDate: "April 2026",
    publishedDateBn: "এপ্রিল ২০২৬",
    readTimeMinutes: 11,
    readTimeLabel: "11 min read",
    readTimeLabelBn: "১১ মিনিট পাঠ",
    audioDuration: "10:15",
    coverImage: "/images/russell/essay-bengali-culture.jpg",
    coverAlt: "Dr. Mohammad Mostafa Kamal Russell — Bengali Literary Heritage and Cosmopolitan Imagination",
    title: "Rivers of Language: Bengali Literary Modernism and the Cosmopolitan Imagination",
    titleBn: "ভাষার নদী: বাংলা সাহিত্যিক আধুনিকতা ও বিশ্বজনীন কল্পনাশক্তি",
    subtitle: "Tracing how a deltaic literary tradition spoke simultaneously to intimate village twilight and universal human conscience.",
    subtitleBn: "কীভাবে বদ্বীপের একটি সাহিত্যধারা একসাথে নিভৃত গ্রামীণ সন্ধ্যা ও বিশ্বমানবতার বিবেকের সাথে সংলাপ রচনা করেছে।",
    excerpt:
      "Great literature is simultaneously rooted and borderless. From Tagore's philosophical lyricism to Jibanananda's haunting autumn mist, Bengali letters offer a luminous grammar of empathy for a fractured world.",
    excerptBn:
      "মহৎ সাহিত্য একদিকে যেমন গভীরভাবে শিকড়সংলগ্ন, অন্যদিকে তেমনি সীমাহীন বিশ্বজনীন। রবীন্দ্রনাথের দার্শনিক গীতিকবিতা থেকে জীবনানন্দের হেমন্তের কুয়াশা—বাংলা সাহিত্য বিভক্ত বিশ্বে সহানুভূতির এক উজ্জ্বল ব্যাকরণ উপহার দেয়।",
    tags: ["Literature", "Bengali Culture", "Tagore", "Jibanananda", "Criticism"],
    sections: [
      {
        id: "deltaic-imagination",
        heading: "I. Geography as Metaphor",
        headingBn: "১. রূপক হিসেবে ভূগোল",
        paragraphs: [
          "A civilization shaped by shifting alluvial rivers instinctively understands impermanence, resilience, and synthesis. Bengali prose and poetry carry the cadence of monsoon clouds and river ferries—holding grief and wonder in the same breath.",
        ],
        paragraphsBn: [
          "সতত পরিবর্তনশীল পলিমাটির নদী যে সভ্যতা গড়ে তোলে, তা সহজাতভাবেই ক্ষণস্থায়িতা, সহনশীলতা ও সমন্বয়ের দর্শন বোঝে। বাংলা কবিতা ও গদ্যে মিশে আছে বর্ষার মেঘ আর খেয়াঘাটের ছন্দ—যেখানে বিষাদ ও বিস্ময় একই নিঃশ্বাসে উচ্চারিত হয়।",
        ],
      },
    ],
  },
];

export function getEssayBySlug(slug: string): Essay | undefined {
  return essays.find((e) => e.slug === slug);
}
