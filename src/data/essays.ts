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
    description: "The future of human civilization, energy geopolitics, and technological evolution.",
    descriptionBn: "মানবসভ্যতার ভবিষ্যৎ, জ্বালানি ভূ-রাজনীতি এবং প্রযুক্তির বিবর্তন।",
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
    description: "Human existence, modern psychology, and contemporary readings of classical wisdom.",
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
    title: "The Post-Fossil Civilization: Thermodynamics, Sovereignty, and the Architecture of the Next Century",
    titleBn: "জীবাশ্ম-পরবর্তী মানবসভ্যতা: তাপগতিবিদ্যা, সার্বভৌমত্ব ও আগামীর শতাব্দীর রূপরেখা",
    subtitle: "Why exiting hydrocarbons is not merely an environmental treaty—it is the greatest civilizational re-engineering since the dawn of agriculture.",
    subtitleBn: "কেন জীবাশ্ম জ্বালানি থেকে উত্তরণ কেবল একটি পরিবেশ চুক্তি নয়—বরং কৃষিযুগের পর মানবসভ্যতার বৃহত্তম পুনর্গঠন।",
    excerpt:
      "Every great epoch of human history has been quietly written by its dominant energy carrier. As hydrocarbon dominance reaches its geological and climatic horizon, nations face a stark bifurcation: architect sovereign zero-carbon infrastructure, or inherit structural dependency.",
    excerptBn:
      "মানব ইতিহাসের প্রতিটি মহাযুগ নীরবে রচিত হয়েছে তার প্রধান জ্বালানি উৎসের দ্বারা। জীবাশ্ম জ্বালানির যুগ যখন তার ভৌগোলিক ও জলবায়ু সীমায় পৌঁছেছে, তখন রাষ্ট্রগুলোর সামনে এক কঠিন বাস্তবতা: সার্বভৌম জিরো-কার্বন অবকাঠামো গড়ে তোলা, নয়তো দীর্ঘস্থায়ী পরনির্ভরতা বরণ করা।",
    tags: ["Post-Fossil Civilization", "Thermodynamics", "Green Hydrogen", "Geopolitics", "Principia Energetica"],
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
          "This geological inheritance granted humanity extraordinary miracles—antibiotics, transoceanic aviation, urban sanitation, and global digital networks. Yet it also bred a dangerous epistemological illusion: that infinite economic complexity could be sustained by finite, carbon-intensive extraction without destabilizing the biosphere that hosts our cities and harvests.",
        ],
        paragraphsBn: [
          "ইতিহাসবিদেরা সাধারণত সভ্যতার উত্থান-পতন ব্যাখ্যা করেন সম্রাট, সংবিধান কিংবা যুদ্ধের ইতিহাসের মধ্য দিয়ে। কিন্তু রাষ্ট্রনীতি ও কূটনীতির দৃশ্যমান মঞ্চের নিচে কাজ করে আরও নীরব ও অলঙ্ঘনীয় এক শক্তি—শক্তি রূপান্তরের পদার্থবিজ্ঞান। কৃষিভিত্তিক সাম্রাজ্যগুলোর সীমা নির্ধারিত ছিল সূর্যালোক ও কায়িক শ্রমের দ্বারা; আর আধুনিক বিশ্ব নির্মিত হয়েছে লক্ষ লক্ষ বছরের সঞ্চিত কয়লা, তেল ও প্রাকৃতিক গ্যাস উন্মোচনের মাধ্যমে।",
          "এই ভূতাত্ত্বিক উত্তরাধিকার মানবজাতিকে অসাধারণ সব সাফল্য দিয়েছে—আধুনিক চিকিৎসাবিজ্ঞান, বিমান যোগাযোগ ও ডিজিটাল সভ্যতা। কিন্তু একইসাথে এটি এক বিপজ্জনক ভ্রম তৈরি করেছে: যে সীমিত ও কার্বন-নির্ভর সম্পদের ওপর দাঁড়িয়ে পৃথিবীর বাস্তুতন্ত্রকে অস্থিতিশীল না করেই অনন্ত অর্থনৈতিক প্রবৃদ্ধি সম্ভব।",
        ],
        pullQuote:
          "Energy transition is not a luxury reserved for wealthy nations; for emerging deltas, it is the foundational condition of fiscal independence.",
        pullQuoteBn:
          "জ্বালানি রূপান্তর কেবল ধনী দেশগুলোর বিলাসিতা নয়; উদীয়মান বদ্বীপ অর্থনীতির জন্য এটি অর্থনৈতিক সার্বভৌমত্বের প্রাথমিক শর্ত।",
      },
      {
        id: "from-molecules-to-electrons",
        heading: "II. Beyond Electrification: Why Molecular Hydrogen Matters",
        headingBn: "২. বিদ্যুতায়নের বাইরে: আণবিক হাইড্রোজেনের অপরিহার্যতা",
        paragraphs: [
          "A widespread simplification in popular climate commentary suggests that solar panels and lithium batteries alone will effortlessly replace the entire fossil apparatus. Engineers who study heavy industry know better. While direct renewable electrification is unmatched for light mobility, buildings, and digital infrastructure, the structural bones of civilization—primary steel, ammonia fertilizer, glass, cement, and ocean freight—require high-grade thermal and chemical energy density.",
          "Here lies the strategic centrality of The Proton Paradigm: harnessing ultra-low-cost renewable electricity to split water into green hydrogen, and elevating electrochemical conversion through high-efficiency Hydrogen Plasma Cells. When paired with coastal desalination and industrial clusters, green hydrogen transforms sun and wind—which are geographically intermittent—into storable, tradable industrial sovereignty.",
        ],
        paragraphsBn: [
          "প্রচলিত জলবায়ু আলোচনায় প্রায়ই একটি সরলীকৃত ধারণা প্রচার করা হয় যে শুধু সোলার প্যানেল আর ব্যাটারিই পুরো জীবাশ্ম ব্যবস্থাকে প্রতিস্থাপন করতে পারবে। কিন্তু ভারী শিল্পের প্রকৌশলীরা জানেন বাস্তবতা আরও গভীর। গৃহস্থালি ও হালকা পরিবহনে নবায়নযোগ্য বিদ্যুৎ অতুলনীয় হলেও, সভ্যতার মূল কাঠামো—ইস্পাত, সার, সিমেন্ট ও সমুদ্র পরিবহনের জন্য প্রয়োজন উচ্চ-ঘনত্বের তাপ ও রাসায়নিক শক্তি।",
          "এখানেই 'দ্য প্রোটন প্যারাডাইম'-এর কৌশলগত গুরুত্ব: স্বল্পমূল্যের নবায়নযোগ্য বিদ্যুৎ ব্যবহার করে পানি থেকে গ্রিন হাইড্রোজেন উৎপাদন এবং উচ্চ-দক্ষতার হাইড্রোজেন প্লাজমা সেলের মাধ্যমে শক্তি রূপান্তর। উপকূলীয় শিল্পাঞ্চলের সাথে যুক্ত হলে গ্রিন হাইড্রোজেন রোদ ও বাতাসকে সঞ্চয়যোগ্য শিল্প সার্বভৌমত্বে পরিণত করে।",
        ],
      },
      {
        id: "the-ethic-of-reason",
        heading: "III. Reconciling Engineering with Moral Law",
        headingBn: "৩. প্রকৌশল ও নৈতিক আইনের সমন্বয়",
        paragraphs: [
          "Technology alone never saves a civilization. The same century that split the atom also witnessed unprecedented ecological neglect and asymmetrical contracts that trapped developing societies in perpetual debt. A genuine post-fossil civilization therefore demands a double synthesis: rigorous thermodynamic engineering wedded to equitable international energy law.",
          "If we design our grids, treaties, and cities around permanence rather than quarterly extraction, the twenty-first century need not be an era of scarcity. It can become the most intellectually lucid, ecologically harmonious chapter in the human story.",
        ],
        paragraphsBn: [
          "কেবল প্রযুক্তি কখনোই কোনো সভ্যতাকে রক্ষা করতে পারে না। যে শতাব্দী পরমাণুকে বিভক্ত করেছে, সেই শতাব্দীই প্রত্যক্ষ করেছে নজিরবিহীন পরিবেশগত অবক্ষয় ও বৈষম্যমূলক আন্তর্জাতিক চুক্তি। তাই একটি প্রকৃত জীবাশ্ম-পরবর্তী সভ্যতা নির্মাণের জন্য প্রয়োজন দ্বৈত সমন্বয়—নিখুঁত প্রকৌশলবিদ্যা এবং ন্যায়ভিত্তিক আন্তর্জাতিক জ্বালানি আইন।",
          "যদি আমরা আমাদের গ্রিড, আইন ও নগরীকে স্বল্পমেয়াদী ভোগের বদলে দীর্ঘস্থায়ী কল্যাণের ভিত্তিতে নকশা করি, তবে একবিংশ শতাব্দী সংকটের নয়—বরং মানব ইতিহাসের সবচেয়ে প্রজ্ঞাময় ও ভারসাম্যপূর্ণ অধ্যায়ে পরিণত হতে পারে।",
        ],
      },
    ],
  },
  {
    slug: "hydrogen-plasma-cells-and-the-proton-paradigm",
    number: "ESSAY 02",
    category: "Energy, Science & Civilization",
    categoryBn: "জ্বালানি, বিজ্ঞান ও সভ্যতা",
    publishedDate: "September 2026",
    publishedDateBn: "সেপ্টেম্বর ২০২৬",
    readTimeMinutes: 12,
    readTimeLabel: "12 min read",
    readTimeLabelBn: "১২ মিনিট পাঠ",
    audioDuration: "11:20",
    title: "The Proton Paradigm: Rethinking Hydrogen Plasma Cells and Industrial Decarbonization",
    titleBn: "দ্য প্রোটন প্যারাডাইম: হাইড্রোজেন প্লাজমা সেল ও ভারী শিল্পের কার্বনমুক্তকরণ",
    subtitle: "Moving beyond catalytic bottlenecks to unlock scalable molecular clean energy for emerging industrial belts.",
    subtitleBn: "ক্যাটালিটিক সীমাবদ্ধতা অতিক্রম করে উদীয়মান শিল্পাঞ্চলের জন্য টেকসই হাইড্রোজেন শক্তির উন্মোচন।",
    excerpt:
      "Hydrogen is the most abundant element in the cosmos, yet making it economically competitive on Earth requires solving catalysis, membrane durability, and grid-coupled thermodynamics simultaneously.",
    excerptBn:
      "হাইড্রোজেন মহাবিশ্বের সবচেয়ে সহজলভ্য মৌল, কিন্তু পৃথিবীতে একে অর্থনৈতিকভাবে সাশ্রয়ী করতে হলে ক্যাটালাইসিস, মেমব্রেন স্থায়িত্ব ও তাপগতিবিদ্যার সমন্বিত সমাধান প্রয়োজন।",
    tags: ["Green Hydrogen", "Plasma Cell", "Electrochemistry", "Heavy Industry"],
    sections: [
      {
        id: "catalytic-frontier",
        heading: "I. Breaking the Precious-Metal Bottleneck",
        headingBn: "১. মূল্যবান ধাতুর সীমাবদ্ধতা অতিক্রম",
        paragraphs: [
          "Conventional proton exchange membrane (PEM) systems remain heavily constrained by platinum-group metals—principally iridium and platinum—whose geological scarcity creates both cost floors and geopolitical chokepoints. Achieving terawatt-scale hydrogen deployment demands non-precious nanostructured catalysts and hybrid plasma-assisted dissociation pathways.",
          "By combining controlled low-temperature plasma excitation with advanced ceramic-metallic electrodes, reaction kinetics accelerate without requiring extreme thermal degradation of stack components.",
        ],
        paragraphsBn: [
          "প্রচলিত প্রোটন এক্সচেঞ্জ মেমব্রেন (PEM) ব্যবস্থা প্লাটিনাম ও ইরিডিয়ামের মতো বিরল ধাতুর ওপর অতিমাত্রায় নির্ভরশীল, যা খরচ ও ভূ-রাজনৈতিক ঝুঁকি বাড়িয়ে দেয়। টেরাওয়াট-স্কেল হাইড্রোজেন উৎপাদনের জন্য প্রয়োজন বিকল্প ন্যানো-ক্যাটালিস্ট ও হাইব্রিড প্লাজমা-সহায়িত প্রযুক্তি।",
          "নিয়ন্ত্রিত নিম্ন-তাপমাত্রার প্লাজমা উত্তেজনার সাথে উন্নত সিরামিক-ধাতব ইলেকট্রোড যুক্ত করলে বিক্রিয়ার গতি বহুগুণ বাড়ে এবং যন্ত্রাংশের স্থায়িত্ব অক্ষুণ্ণ থাকে।",
        ],
        pullQuote:
          "Whoever masters low-loss proton transport masters the chemical currency of the zero-carbon century.",
        pullQuoteBn:
          "যারা স্বল্প-ক্ষয়ের প্রোটন পরিবহন প্রযুক্তি আয়ত্ত করবে, তারাই জিরো-কার্বন শতাব্দীর অর্থনৈতিক নেতৃত্ব দেবে।",
      },
      {
        id: "industrial-corridors",
        heading: "II. Coastal Synergy in South Asia",
        headingBn: "২. দক্ষিণ এশিয়ার উপকূলীয় শিল্প সম্ভাবনা",
        paragraphs: [
          "Rather than shipping liquid hydrogen across oceans with steep boil-off losses, emerging economies should co-locate coastal electrolyzers directly beside urea fertilizer complexes and electric-arc green steel mills. Local molecular utilization eliminates intercontinental transport penalties and immediately improves national trade balances.",
        ],
        paragraphsBn: [
          "উচ্চ অপচয়ের ঝুঁকি নিয়ে সমুদ্রপথে তরল হাইড্রোজেন রপ্তানির চেয়ে উপকূলীয় সার কারখানা ও গ্রিন ইস্পাত শিল্পের পাশেই ইলেকট্রোলাইজার স্থাপন করা অনেক বেশি অর্থনৈতিকভাবে যুক্তিযুক্ত। এতে পরিবহন ব্যয় কমে এবং জাতীয় বাণিজ্য ঘাটতি হ্রাস পায়।",
        ],
      },
    ],
  },
  {
    slug: "sovereign-energy-contracts-and-the-crisis-of-isds",
    number: "ESSAY 03",
    category: "International Law & Governance",
    categoryBn: "আন্তর্জাতিক আইন ও শাসনব্যবস্থা",
    publishedDate: "October 2026",
    publishedDateBn: "অক্টোবর ২০২৬",
    readTimeMinutes: 15,
    readTimeLabel: "15 min read",
    readTimeLabelBn: "১৫ মিনিট পাঠ",
    audioDuration: "14:50",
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
          "While investor certainty is indispensable for attracting multi-billion-dollar infrastructure capital, absolute regulatory freezing converts democratic lawmaking into a compensable breach. The result is regulatory chill precisely when scientific urgency demands decisive reform.",
        ],
        paragraphsBn: [
          "সাধারণ নাগরিকরা কখনো পাওয়ার পারচেজ এগ্রিমেন্ট (PPA) বা প্রোডাকশন শেয়ারিং কনট্রাক্ট (PSC) পড়েন না, অথচ এই দলিলগুলোই তাঁদের দৈনন্দিন জীবনযাত্রার ব্যয় নির্ধারণ করে। অনেক চুক্তিতে এমন 'ফ্রিজিং' ধারা থাকে যা রাষ্ট্রকে ভবিষ্যতে পরিবেশ বা কার্বন আইন প্রণয়ন থেকে কার্যত বিরত রাখে।",
          "বিনিয়োগকারীর আইনি নিশ্চয়তা অবশ্যই জরুরি, কিন্তু তার অর্থ এই নয় যে জনস্বার্থে প্রণীত জলবায়ু আইনও ক্ষতিপূরণযোগ্য লঙ্ঘন হিসেবে গণ্য হবে। ন্যায়সঙ্গত ভারসাম্যই আধুনিক জ্বালানি আইনের মূল লক্ষ্য হওয়া উচিত।",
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
          "Modern energy jurisprudence must replace rigid freezing clauses with transparent dynamic-equilibrium frameworks. Under such clauses, bona fide climate legislation applied non-discriminatorily triggers structured tariff recalibration or green-repowering incentives rather than punitive multi-billion-dollar arbitration awards.",
          "Equally vital is embedding independent engineering assessors within international arbitration tribunals so that complex questions of grid dispatch, metallurgy, and thermodynamic efficiency are adjudicated with scientific precision.",
        ],
        paragraphsBn: [
          "আধুনিক জ্বালানি আইনে কঠোর ফ্রিজিং ধারার বদলে 'ডায়নামিক ইকুইলিব্রিয়াম' বা গতিশীল ভারসাম্যের নীতি যুক্ত করতে হবে। এর ফলে বৈষম্যহীন জলবায়ু আইন প্রয়োগে শাস্তিমূলক জরিমানার বদলে প্রকল্পকে সবুজ প্রযুক্তিতে রূপান্তরের সুযোগ সৃষ্টি হবে।",
          "পাশাপাশি আন্তর্জাতিক সালিশি ট্রাইব্যুনালে আইনজ্ঞদের পাশাপাশি স্বাধীন প্রকৌশল বিশেষজ্ঞদের অন্তর্ভুক্তি নিশ্চিত করলে কারিগরি বিরোধের ন্যায়বিচার প্রতিষ্ঠা সহজ হবে।",
        ],
      },
    ],
  },
  {
    slug: "mineral-sovereignty-and-ethical-extraction-law",
    number: "ESSAY 04",
    category: "International Law & Governance",
    categoryBn: "আন্তর্জাতিক আইন ও শাসনব্যবস্থা",
    publishedDate: "July 2026",
    publishedDateBn: "জুলাই ২০২৬",
    readTimeMinutes: 11,
    readTimeLabel: "11 min read",
    readTimeLabelBn: "১১ মিনিট পাঠ",
    audioDuration: "10:45",
    title: "Mineral Sovereignty in the Green Transition: Writing Ethical Resource Treaties",
    titleBn: "সবুজ রূপান্তরে খনিজ সার্বভৌমত্ব: নৈতিক সম্পদ চুক্তির রূপরেখা",
    subtitle: "Why critical minerals for batteries and turbines must never repeat the extractive injustices of the oil century.",
    subtitleBn: "ব্যাটারি ও টারবাইনের জন্য প্রয়োজনীয় ক্রিটিক্যাল খনিজ যেন তেল-যুগের শোষণমূলক ইতিহাসের পুনরাবৃত্তি না ঘটায়।",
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
          "ইতিহাস সাক্ষ্য দেয়, যেসব দেশ কেবল অপরিশোধিত খনিজ রপ্তানি করে তারা চিরকাল বৈশ্বিক বাজারের অস্থিরতার শিকার হয়; আর যারা ধাতুবিদ্যা ও পরিশোধন প্রযুক্তি আয়ত্ত করে তারাই প্রকৃত শিল্পসমৃদ্ধি অর্জন করে। আধুনিক খনিজ চুক্তিতে ধাপে ধাপে দেশীয় পরিশোধন ও পরিবেশগত জবাবদিহি বাধ্যতামূলক করা আবশ্যক।",
        ],
      },
    ],
  },
  {
    slug: "reason-and-the-mystic-lamp-sufism-modern-psychology",
    number: "ESSAY 05",
    category: "Philosophy, Psychology & Sufism",
    categoryBn: "দর্শন, মনস্তত্ত্ব ও সুফিবাদ",
    publishedDate: "October 2026",
    publishedDateBn: "অক্টোবর ২০২৬",
    readTimeMinutes: 13,
    readTimeLabel: "13 min read",
    readTimeLabelBn: "১৩ মিনিট পাঠ",
    audioDuration: "12:30",
    title: "Reason and the Mystic Lamp: Existential Alienation, Modern Psychology, and the Sufi Interior",
    titleBn: "যুক্তি ও মরমি প্রদীপ: আধুনিক অস্তিত্ববাদী শূন্যতা, মনস্তত্ত্ব ও সুফি অন্তর্জগৎ",
    subtitle: "What Ibn Sina, Rumi, and modern depth psychology reveal about the quiet crisis of hyper-connected humanity.",
    subtitleBn: "ইবনে সিনা, রুমি ও আধুনিক মনস্তত্ত্ব আমাদের অতি-সংযুক্ত যুগের নীরব মানসিক সংকট সম্পর্কে কী নির্দেশ করে।",
    excerpt:
      "We inhabit the most technologically potent century ever recorded, yet clinical anxiety and existential exhaustion proliferate everywhere. Perhaps our crisis is not a shortage of information, but the exile of contemplation.",
    excerptBn:
      "আমরা ইতিহাসের সবচেয়ে প্রযুক্তিসমৃদ্ধ শতাব্দীতে বাস করছি, তবু উদ্বেগ ও অস্তিত্ববাদী ক্লান্তি সর্বত্র বিস্তৃত। সম্ভবত আমাদের সংকট তথ্যের অভাবে নয়, বরং গভীর অন্তর্দৃষ্টি ও মননের নির্বাসনের কারণে।",
    tags: ["Philosophy", "Sufism", "Psychology", "Existentialism", "Rumi", "Ibn Sina"],
    epigraph: {
      text: "The lamp of analytical intellect illuminates the road; the light of conscience tells us why the journey is worth taking.",
      author: "Notebook Reflections",
    },
    sections: [
      {
        id: "paradox-of-velocity",
        heading: "I. The Paradox of Hyper-Connected Loneliness",
        headingBn: "১. অতি-সংযুক্ত নিঃসঙ্গতার কূটাভাস",
        paragraphs: [
          "Walk through any cosmopolitan airport or university boulevard today and you will witness a curious anthropological phenomenon: thousands of individuals instantaneously connected to the sum of human knowledge, yet visibly restless, fragmented, and inwardly fatigued. Modern psychology names the symptoms—burnout, attentional fracture, hedonic adaptation—yet classical philosophy diagnosed the root long ago.",
          "When human worth is reduced exclusively to utilitarian throughput, the soul rebels in silence. Neither frantic consumption nor endless algorithmic distraction can quiet the existential hunger for meaning, proportion, and stillness.",
        ],
        paragraphsBn: [
          "আধুনিক যেকোনো মহানগর বা বিশ্ববিদ্যালয় প্রাঙ্গণে তাকালে এক অদ্ভুত দৃশ্য চোখে পড়ে: হাজারো মানুষ মুহূর্তেই বিশ্বের সব তথ্যের সাথে যুক্ত, অথচ ভেতরে ভেতরে অস্থির, খণ্ডিত ও ক্লান্ত। আধুনিক মনস্তত্ত্ব এর নাম দিয়েছে বার্নআউট ও মনোযোগের বিচ্যুতি, কিন্তু ধ্রুপদী দর্শন বহু আগেই এর মূল কারণ চিহ্নিত করেছিল।",
          "যখন মানুষের মূল্য কেবল যান্ত্রিক উৎপাদনের মাপকাঠিতে বিচার করা হয়, তখন অন্তর নীরবে বিদ্রোহ করে। অবিরাম ভোগ বা ডিজিটাল বিনোদন কখনোই অর্থ, ভারসাম্য ও প্রশান্তির গভীর তৃষ্ণা মেটাতে পারে না।",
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
          "One of the great misunderstandings of modernity is pitting scientific rationality against spiritual depth. The classical polymaths of Baghdad, Cordoba, Samarkand, and Bengal knew no such civil war. Ibn Sina wrote rigorous medical treatises by day and luminous allegories of the soul by night; Rumi deployed sharp dialectical logic to expose the arrogance of the ego before pointing toward compassionate presence.",
          "In contemporary psychological terms, Sufi self-examination (Muhasabah) closely parallels metacognitive awareness: observing the compulsive theater of ego, resentment, and status anxiety without being enslaved by it. A scientist or jurist who cultivates interior stillness does not lose analytical rigor—on the contrary, their judgment becomes cleaner, freer from vanity, and more humane.",
        ],
        paragraphsBn: [
          "আধুনিক যুগের অন্যতম বড় ভুল ধারণা হলো বৈজ্ঞানিক যুক্তিকে আধ্যাত্মিক গভীরতার প্রতিপক্ষ হিসেবে দাঁড় করানো। বাগদাদ, কর্ডোভা, সমরকন্দ কিংবা বাংলার ধ্রুপদী মনীষীরা কখনো এমন বিভাজন মানেননি। ইবনে সিনা যেমন চিকিৎসাশাস্ত্র লিখেছেন, তেমনি রচনা করেছেন আত্মার দর্শন; রুমি অহংকারের অসারতা দেখাতে শাণিত যুক্তি ব্যবহার করে তবেই প্রেমের দিগন্ত উন্মোচন করেছেন।",
          "আধুনিক মনস্তত্ত্বের ভাষায় সুফি আত্মসমালোচনা (মুহাসাবা) হলো গভীর আত্মসচেতনতা—নিজের অহং, ক্রোধ ও অস্থিরতাকে নিরপেক্ষভাবে পর্যবেক্ষণ করা। একজন বিজ্ঞানী বা আইনজ্ঞ যখন অন্তরের প্রশান্তি অর্জন করেন, তখন তাঁর বিশ্লেষণী শক্তি কমে না—বরং তা অহংমুক্ত, স্বচ্ছ ও মানবিক হয়ে ওঠে।",
        ],
      },
    ],
  },
  {
    slug: "ethics-of-attention-in-the-algorithmic-age",
    number: "ESSAY 06",
    category: "Philosophy, Psychology & Sufism",
    categoryBn: "দর্শন, মনস্তত্ত্ব ও সুফিবাদ",
    publishedDate: "June 2026",
    publishedDateBn: "জুন ২০২৬",
    readTimeMinutes: 10,
    readTimeLabel: "10 min read",
    readTimeLabelBn: "১০ মিনিট পাঠ",
    audioDuration: "09:50",
    title: "The Sovereignty of Attention: Reclaiming Deep Thought in an Algorithmic Century",
    titleBn: "মনোযোগের সার্বভৌমত্ব: অ্যালগরিদমিক শতাব্দীতে গভীর চিন্তার পুনরুদ্ধার",
    subtitle: "Why slow reading, solitude, and deliberate inquiry have become quiet acts of intellectual resistance.",
    subtitleBn: "ধীর পাঠ, নির্জন মনন এবং নিরবচ্ছিন্ন অনুসন্ধান কেন আজ বুদ্ধিবৃত্তিক প্রতিরোধের প্রতীক হয়ে উঠেছে।",
    excerpt:
      "Attention is the rarest natural resource of the twenty-first century. Whoever commands the architecture of our curiosity shapes the horizon of our civilization.",
    excerptBn:
      "একবিংশ শতাব্দীর সবচেয়ে দুর্লভ সম্পদ হলো মানুষের মনোযোগ। আমাদের কৌতূহল যে কাঠামো দ্বারা পরিচালিত হয়, সেটিই আমাদের সভ্যতার ভবিষ্যৎ নির্ধারণ করে।",
    tags: ["Psychology", "Attention", "Deep Reading", "Philosophy"],
    sections: [
      {
        id: "cognitive-commons",
        heading: "I. Defending the Inner Commons",
        headingBn: "১. অন্তর্গত মননশীলতার সুরক্ষা",
        paragraphs: [
          "Just as environmental law protects rivers and atmospheres from unpriced industrial pollution, we now require a personal ethic protecting human consciousness from perpetual micro-interruption. Deep scientific breakthroughs, lasting jurisprudence, and noble literature have never been born inside thirty-second notification loops.",
        ],
        paragraphsBn: [
          "পরিবেশ আইন যেমন নদী ও বায়ুমণ্ডলকে দূষণ থেকে রক্ষা করে, তেমনি আজ আমাদের প্রয়োজন এক ব্যক্তিগত নীতিবোধ—যা মানবমনকে অবিরাম ডিজিটাল বিঘ্ন থেকে রক্ষা করবে। কোনো মহান বৈজ্ঞানিক আবিষ্কার বা কালজয়ী সাহিত্য কখনোই ত্রিশ সেকেন্ডের নোটিফিকেশন চক্রে জন্ম নেয়নি।",
        ],
      },
    ],
  },
  {
    slug: "the-committee-to-postpone-tomorrow-sociological-satire",
    number: "ESSAY 07",
    category: "Literature, Culture & Satire",
    categoryBn: "সাহিত্য, সংস্কৃতি ও রম্যরচনা",
    publishedDate: "August 2026",
    publishedDateBn: "আগস্ট ২০২৬",
    readTimeMinutes: 9,
    readTimeLabel: "9 min read",
    readTimeLabelBn: "৯ মিনিট পাঠ",
    audioDuration: "08:45",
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
          "Whenever a genuinely urgent problem knocks politely at the door of modern institutional life—say, a leaking roof or an impending energy transition—a marvelous choreography immediately unfolds. Nobody fetches a ladder or a blueprint. Instead, a velvet-draped hall is booked, seven banners are printed in glossy vinyl, and a distinguished panel convenes to celebrate the 'Holistic Paradigm of Future Roof Readiness.'",
          "By the third cup of cardamom tea, everyone agrees that fixing the leak prematurely would lack 'stakeholder synergy.' Accordingly, a nine-member Sub-Committee on Preliminary Moisture Assessment is unanimously constituted, scheduled to submit an interim draft two monsoons from Tuesday.",
        ],
        paragraphsBn: [
          "আধুনিক প্রাতিষ্ঠানিক জীবনে যখনই কোনো সত্যিকারের জরুরি সমস্যা দরজায় কড়া নাড়ে—ধরুন ছাদ দিয়ে পানি পড়ছে কিংবা জ্বালানি রূপান্তর জরুরি—তখনই এক অসাধারণ নাট্যমঞ্চ খুলে যায়। কেউ মই বা নকশা আনতে যান না; বরং বিলাসবহুল মিলনায়তন ভাড়া করে সাতটি চকচকে ব্যানার টানিয়ে শুরু হয় 'ভবিষ্যৎ ছাদ-প্রস্তুতির সমন্বিত রূপকল্প' শীর্ষক সেমিনার।",
          "তৃতীয় কাপ এলাচ-চা শেষ হতেই সবাই একমত হন যে এখনই ছাদ মেরামত করলে 'স্টেকহোল্ডার সিনার্জি' ব্যাহত হতে পারে। অতএব সর্বসম্মতিক্রমে নয় সদস্যের 'প্রাথমিক আর্দ্রতা মূল্যায়ন উপ-কমিটি' গঠিত হয়, যারা আগামী দুই বর্ষা পর একটি খসড়া প্রতিবেদন দাখিল করবে।",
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
          "From Swift and Voltaire to Rajshekhar Basu (Parashuram) and Syed Mujtaba Ali, great satirists have never been cynics. On the contrary, satire is born from an incurable devotion to clarity and human dignity. When pomposity inflates beyond proportion, a single well-aimed smile deflates it far more humanely than an angry manifesto.",
        ],
        paragraphsBn: [
          "সুইফট ও ভলতেয়ার থেকে শুরু করে পরশুরাম ও সৈয়দ মুজতবা আলী—কোনো মহৎ রম্যলেখকই নৈরাশ্যবাদী ছিলেন না। বরং সত্য ও মানবিক মর্যাদার প্রতি গভীর ভালোবাসা থেকেই প্রকৃত রম্যরচনার জন্ম। অহংকার যখন মাত্রা ছাড়িয়ে যায়, তখন ক্রুদ্ধ ইশতেহারের চেয়ে একটি প্রাজ্ঞ মৃদু হাসি অনেক বেশি কার্যকর হয়।",
        ],
      },
    ],
  },
  {
    slug: "bengali-literary-modernism-and-the-global-conscience",
    number: "ESSAY 08",
    category: "Literature, Culture & Satire",
    categoryBn: "সাহিত্য, সংস্কৃতি ও রম্যরচনা",
    publishedDate: "April 2026",
    publishedDateBn: "এপ্রিল ২০২৬",
    readTimeMinutes: 11,
    readTimeLabel: "11 min read",
    readTimeLabelBn: "১১ মিনিট পাঠ",
    audioDuration: "10:15",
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
          "A civilization shaped by shifting alluvial rivers instinctively understands impermanence, resilience, and synthesis. Bengali prose and poetry carry the cadence of monsoon clouds and river ferries—holding grief and wonder in the same breath. Revisiting this heritage in bilingual dialogue enriches both local memory and global humanities.",
        ],
        paragraphsBn: [
          "সতত পরিবর্তনশীল পলিমাটির নদী যে সভ্যতা গড়ে তোলে, তা সহজাতভাবেই ক্ষণস্থায়িতা, সহনশীলতা ও সমন্বয়ের দর্শন বোঝে। বাংলা কবিতা ও গদ্যে মিশে আছে বর্ষার মেঘ আর খেয়াঘাটের ছন্দ—যেখানে বিষাদ ও বিস্ময় একই নিঃশ্বাসে উচ্চারিত হয়। দ্বিভাষিক পরিসরে এই ঐতিহ্যের পুনর্পাঠ বিশ্বমানবিক বিদ্যাকে সমৃদ্ধ করে।",
        ],
      },
    ],
  },
];

export function getEssayBySlug(slug: string): Essay | undefined {
  return essays.find((e) => e.slug === slug);
}
