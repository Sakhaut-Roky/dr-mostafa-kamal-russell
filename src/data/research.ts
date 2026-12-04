export interface HydrogenDivision {
  id: "green-hydrogen" | "pink-hydrogen";
  badge: string;
  badgeBn: string;
  title: string;
  titleBn: string;
  tagline: string;
  taglineBn: string;
  accentHex: string;
  softBgClass: string;
  borderClass: string;
  image: string;
  secondaryImage?: string;
  energySource: string;
  energySourceBn: string;
  coreTechnology: string;
  coreTechnologyBn: string;
  capacityFactor: string;
  primaryUseCases: string[];
  primaryUseCasesBn: string[];
  summary: string;
  summaryBn: string;
  frameworkLink: string;
  essayLink: string;
}

export interface ResearchFramework {
  id: string;
  code: string;
  hydrogenTrack?: "Green Hydrogen" | "Pink Hydrogen";
  title: string;
  titleBn: string;
  subtitle: string;
  subtitleBn: string;
  domain: string;
  domainBn: string;
  image: string;
  summary: string;
  summaryBn: string;
  coreThesis: string;
  coreThesisBn: string;
  keyPillars: { label: string; detail: string; detailBn: string }[];
  metrics: { value: string; label: string }[];
  diagramType: "principia" | "proton" | "pink" | "infrastructure" | "metallurgy";
  citationsCount: string;
  status: string;
}

export interface PolicyWhitepaper {
  id: string;
  refCode: string;
  title: string;
  titleBn: string;
  category: string;
  categoryBn: string;
  publishedDate: string;
  pages: number;
  readTime: string;
  abstract: string;
  abstractBn: string;
  keyRecommendations: string[];
  sections: { heading: string; body: string }[];
  citationApa: string;
  citationBibtex: string;
  audience: string[];
}

export const hydrogenDivisions: HydrogenDivision[] = [
  {
    id: "green-hydrogen",
    badge: "HYDROGEN DIVISION I · RENEWABLE PATHWAY",
    badgeBn: "হাইড্রোজেন বিভাগ ১ · নবায়নযোগ্য শক্তি ধারা",
    title: "Green Hydrogen",
    titleBn: "গ্রিন হাইড্রোজেন (Green Hydrogen)",
    tagline: "Solar, Offshore Wind & Coastal Desalination Electrolysis + Hydrogen Plasma Cells",
    taglineBn: "সৌর, বায়ু ও উপকূলীয় লবণমুক্ত পানি ইলেকট্রোলাইসিস এবং হাইড্রোজেন প্লাজমা সেল",
    accentHex: "#15803D",
    softBgClass: "bg-emerald-950/35",
    borderClass: "border-emerald-500/45",
    image: "/images/russell/green-hydrogen.jpg",
    secondaryImage: "/images/russell/green-hydrogen-plant-200mw.jpg",
    energySource: "100% Renewable Electricity (Solar PV, Offshore Wind, Hydro)",
    energySourceBn: "১০০% নবায়নযোগ্য বিদ্যুৎ (সৌর, উপকূলীয় বায়ু ও জলবিদ্যুৎ)",
    coreTechnology: "PEM / Alkaline Electrolysis & Hybrid Hydrogen Plasma Cells",
    coreTechnologyBn: "পিইএম / অ্যালকালাইন ইলেকট্রোলাইসিস ও হাইড্রোজেন প্লাজমা সেল",
    capacityFactor: "35–55% (Hybrid Renewable + BESS)",
    primaryUseCases: [
      "200 MW Rupsha River & Coastal Green Hydrogen Power Plants",
      "Green Ammonia & Urea Fertilizer Sovereignty",
      "Zero-Emission Maritime Bunkering & Clean Fuel Export",
    ],
    primaryUseCasesBn: [
      "২০০ মেগাওয়াট রূপসা নদী ও উপকূলীয় গ্রিন হাইড্রোজেন পাওয়ার প্ল্যান্ট",
      "গ্রিন অ্যামোনিয়া ও ইউরিয়া সার উৎপাদনে স্বয়ংসম্পূর্ণতা",
      "কার্বনমুক্ত সমুদ্র পরিবহন ও গ্রিন ফুয়েল রপ্তানি",
    ],
    summary:
      "Harnesses abundant tropical solar irradiation, Bay of Bengal wind corridors, and riverine/seawater ultra-pure electrolysis to produce zero-carbon molecular hydrogen—lowering imported LNG vulnerability while building sovereign coastal energy hubs.",
    summaryBn:
      "সৌর ও উপকূলীয় বায়ুশক্তি ব্যবহার করে অতি-বিশুদ্ধ পানির তড়িৎ বিশ্লেষণের মাধ্যমে সম্পূর্ণ কার্বনমুক্ত গ্রিন হাইড্রোজেন উৎপাদন—যা আমদানিকৃত এলএনজি নির্ভরতা কমিয়ে উপকূলীয় সার্বভৌম জ্বালানি হাব গড়ে তোলে।",
    frameworkLink: "#green-hydrogen-division",
    essayLink: "/essays/hydrogen-plasma-cells-and-the-proton-paradigm",
  },
  {
    id: "pink-hydrogen",
    badge: "HYDROGEN DIVISION II · NUCLEAR-HYDROGEN SYNERGY",
    badgeBn: "হাইড্রোজেন বিভাগ ২ · পারমাণবিক-হাইড্রোজেন সমন্বয়",
    title: "Pink Hydrogen",
    titleBn: "পিংক হাইড্রোজেন (Pink Hydrogen)",
    tagline: "Baseload Clean Molecules via Small Modular Reactors (SMRs) & High-Temperature Steam Electrolysis",
    taglineBn: "স্মল মডুলার রিঅ্যাক্টর (SMR) ও উচ্চ-তাপমাত্রার বাষ্প ইলেকট্রোলাইসিসে নিরবচ্ছিন্ন বেসলোড হাইড্রোজেন",
    accentHex: "#DB2777",
    softBgClass: "bg-pink-950/35",
    borderClass: "border-pink-400/45",
    image: "/images/russell/pink-hydrogen.jpg",
    energySource: "Nuclear Electricity + Reactor Process Heat (SMRs & Gen-IV)",
    energySourceBn: "পারমাণবিক বিদ্যুৎ ও রিঅ্যাক্টরের উচ্চ তাপশক্তি (SMR ও Gen-IV)",
    coreTechnology: "High-Temperature Steam Electrolysis (HTSE / SOEC) & Thermochemical Cycles",
    coreTechnologyBn: "হাই-টেম্পারেচার স্টিম ইলেকট্রোলাইসিস (HTSE / SOEC) ও থার্মোকেমিক্যাল চক্র",
    capacityFactor: "90–95% (24/7 Uninterrupted Baseload)",
    primaryUseCases: [
      "24/7 Continuous Hydrogen Direct Reduced Steel (H2-DRI)",
      "Synthetic Aviation Fuels (e-SAF) & Chemical Feedstocks",
      "Ultra-Compact Land Footprint for High-Density Industrial Zones",
    ],
    primaryUseCasesBn: [
      "২৪/৭ নিরবচ্ছিন্ন গ্রিন ইস্পাত (H2-DRI) ও ভারী ধাতুবিদ্যা",
      "সিন্থেটিক এভিয়েশন ফুয়েল (e-SAF) ও শিল্প রাসায়নিক",
      "ঘনবসতিপূর্ণ শিল্পাঞ্চলে স্বল্প জমিতে সর্বোচ্চ হাইড্রোজেন উৎপাদন",
    ],
    summary:
      "Pairs zero-carbon nuclear power and high-grade reactor thermal heat with Solid Oxide High-Temperature Steam Electrolysis (HTSE)—cutting electricity input by up to 30% and guaranteeing 24/7 baseload clean hydrogen independent of weather intermittency.",
    summaryBn:
      "পারমাণবিক বিদ্যুৎ ও রিঅ্যাক্টরের তাপশক্তির সাথে সলিড-অক্সাইড হাই-টেম্পারেচার স্টিম ইলেকট্রোলাইসিস (HTSE) যুক্ত করে বিদ্যুৎ খরচ ৩০% পর্যন্ত কমিয়ে ২৪/৭ নিরবচ্ছিন্ন ও আবহাওয়া-নিরপেক্ষ কার্বনমুক্ত হাইড্রোজেন উৎপাদন।",
    frameworkLink: "#pink-hydrogen-division",
    essayLink: "/essays/pink-hydrogen-and-nuclear-hydrogen-synergy",
  },
];

export const researchFrameworks: ResearchFramework[] = [
  {
    id: "green-hydrogen-division",
    code: "HYDROGEN DIVISION I · GREEN HYDROGEN",
    hydrogenTrack: "Green Hydrogen",
    title: "Green Hydrogen & The Proton Paradigm",
    titleBn: "গ্রিন হাইড্রোজেন ও দ্য প্রোটন প্যারাডাইম",
    subtitle: "Renewable Electrolysis, Hydrogen Plasma Cells & 200 MW Coastal Industrial Hubs",
    subtitleBn: "নবায়নযোগ্য ইলেকট্রোলাইসিস, হাইড্রোজেন প্লাজমা সেল ও ২০০ মেগাওয়াট উপকূলীয় শিল্প হাব",
    domain: "Green Hydrogen Division",
    domainBn: "গ্রিন হাইড্রোজেন বিভাগ",
    image: "/images/russell/green-hydrogen.jpg",
    summary:
      "A technical and thermodynamic architecture deploying solar-wind hybrid electrolysis, modular Hydrogen Plasma Cell stacks, and seawater/riverine purification (modeled on the 200 MW Rupsha River Green Hydrogen Plant) to decarbonize fertilizer, shipping, and power grids.",
    summaryBn:
      "সৌর ও বায়ু-চালিত হাইব্রিড ইলেকট্রোলাইসিস, মডুলার হাইড্রোজেন প্লাজমা সেল স্ট্যাক এবং উপকূলীয় পানি পরিশোধনের (২০০ মেগাওয়াট রূপসা নদী গ্রিন হাইড্রোজেন প্ল্যান্ট মডেল) মাধ্যমে সার, সমুদ্র পরিবহন ও বিদ্যুৎ খাতের কার্বনমুক্তকরণ।",
    coreThesis:
      "Green Hydrogen converts geographically intermittent sunshine and coastal wind into storable, dispatchable industrial sovereignty—anchoring the post-LNG energy security of deltaic and coastal economies.",
    coreThesisBn:
      "গ্রিন হাইড্রোজেন পরিবর্তনশীল সূর্যালোক ও উপকূলীয় বায়ুশক্তিকে সঞ্চয়যোগ্য শিল্প সার্বভৌমত্বে রূপান্তর করে—যা বদ্বীপ অর্থনীতির এলএনজি-পরবর্তী জ্বালানি নিরাপত্তার মূল ভিত্তি।",
    keyPillars: [
      {
        label: "Hydrogen Plasma Cell Stack Efficiency",
        detail: "Hybrid thermal-electrochemical recovery targeting 74–79% round-trip cogeneration efficiency for industrial clusters.",
        detailBn: "শিল্প ক্লাস্টারের জন্য ৭৪–৭৯% সমন্বিত তাপ ও তড়িৎ দক্ষতার লক্ষ্যমাত্রা।",
      },
      {
        label: "200 MW Riverine & Coastal Electrolyzer Hubs",
        detail: "Ultra-pure water treatment coupled with PEM/Alkaline arrays designed for Khulna/Bay of Bengal industrial corridors.",
        detailBn: "খুলনা ও বঙ্গোপসাগরীয় শিল্প করিডোরের উপযোগী ২০০ মেগাওয়াট গ্রিন হাইড্রোজেন হাব।",
      },
      {
        label: "Standardized H2 Safety & Maritime Custody Law",
        detail: "Draft international protocol for green ammonia synthesis, pipeline metallurgy, and maritime carriage liability.",
        detailBn: "গ্রিন অ্যামোনিয়া উৎপাদন ও সমুদ্রপথে হাইড্রোজেন পরিবহনের আন্তর্জাতিক নিরাপত্তা আইন।",
      },
    ],
    metrics: [
      { value: "200 MW", label: "Rupsha Plant Model" },
      { value: "78%", label: "Target Cogeneration" },
      { value: "Zero CO2", label: "Direct Process Output" },
    ],
    diagramType: "proton",
    citationsCount: "Presented at Global H2 Hydrogen Summits",
    status: "Green Hydrogen Flagship Division",
  },
  {
    id: "pink-hydrogen-division",
    code: "HYDROGEN DIVISION II · PINK HYDROGEN",
    hydrogenTrack: "Pink Hydrogen",
    title: "Pink Hydrogen & Nuclear-Hydrogen Synergy",
    titleBn: "পিংক হাইড্রোজেন ও পারমাণবিক-হাইড্রোজেন সমন্বয়",
    subtitle: "Baseload Clean Molecules via Small Modular Reactors (SMRs) & High-Temperature Electrolysis",
    subtitleBn: "স্মল মডুলার রিঅ্যাক্টর (SMR) ও হাই-টেম্পারেচার ইলেকট্রোলাইসিসের মাধ্যমে ২৪/৭ বেসলোড হাইড্রোজেন",
    domain: "Pink Hydrogen Division",
    domainBn: "পিংক হাইড্রোজেন বিভাগ",
    image: "/images/russell/pink-hydrogen.jpg",
    summary:
      "Integrates advanced nuclear reactors (SMRs and Gen-IV thermal units) with Solid Oxide High-Temperature Steam Electrolysis (HTSE), supplying continuous 90%+ capacity-factor clean hydrogen and industrial process heat with minimal land footprint.",
    summaryBn:
      "আধুনিক পারমাণবিক রিঅ্যাক্টর (SMR ও Gen-IV) এবং সলিড-অক্সাইড হাই-টেম্পারেচার স্টিম ইলেকট্রোলাইসিসের (HTSE) সমন্বয়ে স্বল্প জমিতে ৯০%-এর বেশি ক্যাপাসিটি ফ্যাক্টরসহ ২৪/৭ নিরবচ্ছিন্ন পিংক হাইড্রোজেন উৎপাদন কাঠামো।",
    coreThesis:
      "While Green Hydrogen captures renewable abundance, heavy metallurgy and land-constrained nations require Pink Hydrogen—leveraging nuclear heat and 24/7 baseload electricity to eliminate weather intermittency and halve electrolyzer capital costs.",
    coreThesisBn:
      "গ্রিন হাইড্রোজেন যেখানে নবায়নযোগ্য শক্তির প্রাচুর্য কাজে লাগায়, সেখানে ভারী ইস্পাত শিল্প ও স্বল্প-ভূমির দেশগুলোর জন্য পিংক হাইড্রোজেন অপরিহার্য—যা পারমাণবিক তাপ ও নিরবচ্ছিন্ন বিদ্যুতে ২৪/৭ ক্লিন হাইড্রোজেন নিশ্চিত করে।",
    keyPillars: [
      {
        label: "High-Temperature Steam Electrolysis (HTSE / SOEC)",
        detail: "Utilizes 700–850°C nuclear thermal steam to reduce electrical energy required for water splitting by 25–30%.",
        detailBn: "৭০০–৮৫০ ডিগ্রি সেলসিয়াস পারমাণবিক বাষ্প ব্যবহার করে হাইড্রোজেন উৎপাদনে বিদ্যুৎ সাশ্রয় ২৫–৩০%।",
      },
      {
        label: "90%+ Baseload Capacity Factor",
        detail: "Continuous round-the-clock electrolyzer operation eliminates oversized hydrogen storage caverns for steel and chemical plants.",
        detailBn: "দিন-রাত ২৪ ঘণ্টা নিরবচ্ছিন্ন উৎপাদনের ফলে বিশাল হাইড্রোজেন স্টোরেজ ব্যয় হ্রাস।",
      },
      {
        label: "Nuclear-Hydrogen Safety & IAEA Harmonized Law",
        detail: "Dual-licensing jurisprudence harmonizing nuclear safety zones with industrial hydrogen separation standards.",
        detailBn: "পারমাণবিক নিরাপত্তা ও শিল্প হাইড্রোজেন প্ল্যান্টের সমন্বিত আন্তর্জাতিক আইনি কাঠামো।",
      },
    ],
    metrics: [
      { value: "92%+", label: "Baseload Factor" },
      { value: "-28%", label: "Electricity Input" },
      { value: "24/7", label: "Zero-Carbon Steam" },
    ],
    diagramType: "pink",
    citationsCount: "Power Energy International Research Centre Monograph",
    status: "Pink Hydrogen Flagship Division",
  },
  {
    id: "principia-energetica",
    code: "FRAMEWORK III · THERMODYNAMIC GOVERNANCE",
    title: "Principia Energetica",
    titleBn: "প্রিন্সিপিয়া এনার্জেটিকা",
    subtitle: "A Unified Law of Energy Density, Fusion Horizon, and Post-Carbon Civilization",
    subtitleBn: "শক্তির ঘনত্ব, ফিউশন দিগন্ত ও জীবাশ্ম-পরবর্তী সভ্যতার একীভূত তত্ত্ব",
    domain: "Civilizational Energy Theory",
    domainBn: "সভ্যতা ও জ্বালানি তত্ত্ব",
    image: "/images/russell/hydrogen-fusion.jpg",
    summary:
      "Formulates three foundational axioms connecting civilizational complexity to net energy return (EROI), tracing humanity's trajectory from hydrocarbons through Green & Pink Hydrogen toward controlled fusion energy and planetary jurisprudence.",
    summaryBn:
      "সভ্যতার বিকাশ ও নিট শক্তি-উৎপাদনের (EROI) মধ্যে তিনটি মৌলিক সূত্র স্থাপন করে—যা হাইড্রোকার্বন থেকে গ্রিন ও পিংক হাইড্রোজেন হয়ে নিয়ন্ত্রিত ফিউশন শক্তি ও আন্তর্জাতিক আইনের রূপরেখা তুলে ধরে।",
    coreThesis:
      "Every epoch of human jurisprudence is downstream of its primary energy carrier. Coal produced industrial contract law; petroleum produced Bretton Woods geopolitics; clean hydrogen and fusion demand a planetary law of shared thermodynamic commons.",
    coreThesisBn:
      "মানবসভ্যতার প্রতিটি আইনি যুগ তার প্রধান জ্বালানি উৎসের ওপর দাঁড়িয়ে আছে। কয়লা ও পেট্রোলিয়ামের যুগ পেরিয়ে গ্রিন ও পিংক হাইড্রোজেন এবং ফিউশন শক্তি দাবি করে এক নতুন বৈশ্বিক জ্বালানি আইন।",
    keyPillars: [
      {
        label: "Axiom of Net Thermodynamic Surplus",
        detail: "Institutional stability correlates directly with energy-return-on-investment thresholds above 12:1 across industrial base-load systems.",
        detailBn: "শিল্প ও রাষ্ট্রের স্থিতিশীলতা সরাসরি ১২:১-এর ওপরে নিট শক্তি-উৎপাদন অনুপাতের ওপর নির্ভরশীল।",
      },
      {
        label: "Carbon Parity Valuation",
        detail: "Replaces volatile carbon offsets with binding lifecycle exergy accounting embedded into sovereign trade treaties.",
        detailBn: "অস্থির কার্বন অফসেটের বদলে রাষ্ট্রীয় বাণিজ্য চুক্তিতে বাধ্যতামূলক জীবনচক্র কার্বন হিসাবরক্ষণ।",
      },
      {
        label: "Sovereign Grid Interdependence",
        detail: "Legal architecture for cross-border clean power corridors across South Asia, ASEAN, and Eurasia.",
        detailBn: "দক্ষিণ এশিয়া ও ইউরেশিয়াজুড়ে আন্তঃসীমান্ত ক্লিন এনার্জি করিডোরের আইনি কাঠামো।",
      },
    ],
    metrics: [
      { value: "3 Axioms", label: "Foundational Laws" },
      { value: "42+", label: "Policy Citations" },
      { value: "2026 Rev.", label: "Monograph Edition" },
    ],
    diagramType: "principia",
    citationsCount: "Referenced in 14 international energy policy working groups",
    status: "Flagship Monograph & Active Treatise",
  },
  {
    id: "zero-carbon-infrastructure",
    code: "FRAMEWORK IV · URBAN & CIVIC SYSTEMS",
    title: "Zero-Carbon Urban & Hydrogen Smart Cities",
    titleBn: "জিরো-কার্বন নগর ও হাইড্রোজেন স্মার্ট সিটি",
    subtitle: "Hydrogen in Residential Heating, Microgrids, Passive Architecture & Sovereign Finance",
    subtitleBn: "আবাসিক ও বাণিজ্যিক জ্বালানি, হাইড্রোজেন মাইক্রোগ্রিড এবং জিরো-কার্বন স্মার্ট সিটি",
    domain: "Decarbonized Infrastructure",
    domainBn: "জিরো-কার্বন অবকাঠামো",
    image: "/images/russell/urban-hydrogen-cities.jpg",
    summary:
      "Integrates fuel-cell microgrids, CHP systems, zero-carbon urban districts, and blended sovereign climate finance into a resilient civic blueprint for high-density Asian metropolises.",
    summaryBn:
      "ফুয়েল-সেল মাইক্রোগ্রিড, সিএইচপি (CHP) সিস্টেম, জিরো-কার্বন নগর জেলা এবং টেকসই অর্থায়নের সমন্বয়ে ঘনবসতিপূর্ণ এশীয় মহানগরগুলোর জন্য পূর্ণাঙ্গ নগর অবকাঠামো নকশা।",
    coreThesis:
      "Developing nations must leapfrog 20th-century carbon-heavy urban sprawl directly into hydrogen-integrated microgrids and passive zero-carbon civic architecture.",
    coreThesisBn:
      "উন্নয়নশীল দেশগুলোর উচিত বিংশ শতাব্দীর কার্বন-ভারী নগর কাঠামো এড়িয়ে সরাসরি হাইড্রোজেন-সমন্বিত মাইক্রোগ্রিড ও জিরো-কার্বন নাগরিক অবকাঠামোয় উত্তরণ ঘটানো।",
    keyPillars: [
      {
        label: "Fuel-Cell Microgrids & Urban CHP",
        detail: "Decentralized hydrogen-powered district electricity and thermal networks with monsoon-resilient islanding.",
        detailBn: "দুর্যোগ-সহনশীল ফুয়েল-সেল মাইক্রোগ্রিড ও বিকেন্দ্রীভূত নগর জ্বালানি ব্যবস্থা।",
      },
      {
        label: "Low-Embodied-Carbon Materials",
        detail: "Substitution protocols utilizing geopolymers, slag-blended binders, and hydrogen-reduced green structural steel.",
        detailBn: "জিওপলিমার ও হাইড্রোজেন-ভিত্তিক ইস্পাত ব্যবহারের নির্মাণ প্রটোকল।",
      },
      {
        label: "Sovereign Green Sukuk & Transition Bonds",
        detail: "Legal structuring for transparent, audit-verified urban infrastructure debt backed by verified emissions avoidance.",
        detailBn: "স্বচ্ছ ও নিরীক্ষিত গ্রিন বন্ড এবং টেকসই নগর অবকাঠামো অর্থায়নের আইনি কাঠামো।",
      },
    ],
    metrics: [
      { value: "-64%", label: "Embodied Carbon" },
      { value: "40+ Yr", label: "Asset Horizon" },
      { value: "Tier-1", label: "Urban Resilience" },
    ],
    diagramType: "infrastructure",
    citationsCount: "Adopted as conceptual framework in municipal resilience dialogues",
    status: "Architecture & Policy Blueprint",
  },
  {
    id: "advanced-mineral-processing",
    code: "FRAMEWORK V · NANOMATERIALS & METALLURGY",
    title: "Nanomaterials, Catalysts & Circular Metallurgy",
    titleBn: "ন্যানোম্যাটেরিয়ালস, ক্যাটালিস্ট ও চক্রাকার ধাতুবিদ্যা",
    subtitle: "Overcoming Critical Mineral Bottlenecks in the Green & Pink Hydrogen Economy",
    subtitleBn: "হাইড্রোজেন অর্থনীতিতে ক্রিটিক্যাল খনিজ সীমাবদ্ধতা উত্তরণ ও পরিচ্ছন্ন ধাতুবিদ্যা",
    domain: "Metallurgy & Resource Law",
    domainBn: "ধাতুবিদ্যা ও খনিজ আইন",
    image: "/images/russell/nanomaterials-metallurgy.jpg",
    summary:
      "Unites 2D graphene nanomaterials, earth-abundant hydrogen catalysts, closed-loop hydrometallurgy, and ethical host-state mineral treaties to break platinum-group metal bottlenecks.",
    summaryBn:
      "টু-ডি গ্রাফিন ন্যানোম্যাটেরিয়াল, বিকল্প হাইড্রোজেন ক্যাটালিস্ট, ক্লোজড-লুপ হাইড্রোমেটালার্জি এবং নৈতিক খনিজ চুক্তির সমন্বয়ে প্লাটিনাম-নির্ভরতা দূর করার বৈজ্ঞানিক ও আইনি মডেল।",
    coreThesis:
      "Scaling both Green and Pink Hydrogen to terawatt levels requires nanomaterials that replace scarce iridium and platinum—paired with fair mineral sovereignty laws.",
    coreThesisBn:
      "গ্রিন ও পিংক হাইড্রোজেনকে টেরাওয়াট পর্যায়ে নিতে হলে বিরল প্লাটিনাম-ইরিডিয়ামের বিকল্প ন্যানো-ক্যাটালিস্ট এবং ন্যায্য খনিজ সার্বভৌমত্ব আইন অপরিহার্য।",
    keyPillars: [
      {
        label: "Non-Precious Nanostructured Catalysts & Graphene",
        detail: "2D graphene-supported transition-metal catalysts slashing electrolyzer precious-metal loadings by over 80%.",
        detailBn: "গ্রাফিন-ভিত্তিক ন্যানো-ক্যাটালিস্টের মাধ্যমে ব্যয়বহুল ধাতুর ব্যবহার ৮০% এর বেশি হ্রাস।",
      },
      {
        label: "Zero-Liquid-Discharge Hydrometallurgy",
        detail: "Selective solvent and bio-leaching pathways reducing freshwater consumption by over 70% in mineral beneficiation.",
        detailBn: "খনিজ পরিশোধনে ৭০% এর বেশি মিঠা পানি সাশ্রয়কারী ক্লোজড-লুপ হাইড্রোমেটালার্জি।",
      },
      {
        label: "Resource Sovereignty Contract Clauses",
        detail: "Model stabilization, domestic value-addition, and environmental escrow clauses for developing-world mining treaties.",
        detailBn: "উন্নয়নশীল দেশের খনিজ চুক্তিতে পরিবেশগত সুরক্ষা ও দেশীয় মূল্যসংযোজন ধারা।",
      },
    ],
    metrics: [
      { value: "-80%", label: "PGM Catalyst Cut" },
      { value: "94%", label: "Metal Recovery" },
      { value: "ISO-Ready", label: "Traceability Model" },
    ],
    diagramType: "metallurgy",
    citationsCount: "Companion framework to 'Advanced Mineral Processing and Metallurgy'",
    status: "Engineering & Legal Treatise",
  },
];

export const policyWhitepapers: PolicyWhitepaper[] = [
  {
    id: "wp-2026-01",
    refCode: "WP-2026-01",
    title: "Sovereign Energy Transition in Emerging Deltas: From LNG Volatility to Green Hydrogen Corridors",
    titleBn: "উদীয়মান বদ্বীপ অর্থনীতিতে সার্বভৌম জ্বালানি রূপান্তর: এলএনজি অস্থিরতা থেকে গ্রিন হাইড্রোজেন করিডোর",
    category: "Green Hydrogen & Macroeconomics",
    categoryBn: "গ্রিন হাইড্রোজেন ও সামষ্টিক অর্থনীতি",
    publishedDate: "October 2026",
    pages: 28,
    readTime: "18 min brief",
    abstract:
      "Examines the balance-of-payments vulnerability caused by imported fossil fuels in South Asian delta economies and lays out a staged 15-year statutory and engineering pathway toward domestic renewable base-load and coastal Green Hydrogen hubs (including the 200 MW Rupsha River model).",
    abstractBn:
      "দক্ষিণ এশিয়ার বদ্বীপ অর্থনীতিতে আমদানিকৃত জীবাশ্ম জ্বালানিজনিত বৈদেশিক মুদ্রার ঝুঁকি বিশ্লেষণ করে এবং ১৫ বছর মেয়াদী নবায়নযোগ্য গ্রিড ও উপকূলীয় গ্রিন হাইড্রোজেন হাবের আইনি ও কারিগরি রোডম্যাপ তুলে ধরে।",
    keyRecommendations: [
      "Replace unconditional fossil capacity-charge contracts with performance-indexed clean dispatch agreements.",
      "Establish a Sovereign Energy Transition Fund seeded by phased carbon border adjustment alignment.",
      "Designate coastal Special Green Hydrogen Economic Zones with unified single-window regulatory clearance.",
      "Mandate open-access wheeling frameworks for industrial solar and green ammonia self-generation.",
    ],
    sections: [
      {
        heading: "1. Executive Diagnosis: The Imported Hydrocarbon Trap",
        body: "Between 2021 and 2026, spot LNG volatility exposed a structural flaw across rapidly industrializing Asian economies: fiscal sovereignty cannot coexist with unhedged dependence on imported thermal fuels. Every 15% upward shock in global gas prices drains foreign exchange reserves, inflates domestic power tariffs, and suppresses industrial competitiveness.",
      },
      {
        heading: "2. The Three-Phase Technical Architecture (2026–2040)",
        body: "Phase I (2026–2030) focuses on grid digitization, utility-scale solar-plus-BESS integration, and renegotiating inflexible power purchase clauses. Phase II (2030–2035) commissions modular riverine and coastal Green Hydrogen electrolysis clusters (such as the 200 MW Rupsha River facility) to decarbonize domestic urea/ammonia and steel production.",
      },
      {
        heading: "3. Legal & Treaty Instruments for Investors",
        body: "Supplies model statutory language for Clean Power Purchase Agreements (C-PPAs), sovereign guarantee caps, international arbitration neutrality, and transparent tariff indexation.",
      },
    ],
    citationApa:
      "Russell, M. M. K. (2026). Sovereign Energy Transition in Emerging Deltas: From LNG Volatility to Green Hydrogen Corridors (Policy Brief No. WP-2026-01). Power Energy International Research Centre.",
    citationBibtex: `@techreport{russell2026sovereign,\n  author = {Russell, Mohammad Mostafa Kamal},\n  title = {Sovereign Energy Transition in Emerging Deltas: From LNG Volatility to Green Hydrogen Corridors},\n  institution = {Power Energy International Research Centre},\n  number = {WP-2026-01},\n  year = {2026}\n}`,
    audience: ["Energy Ministries", "Development Banks", "Policy Journalists", "Energy Researchers"],
  },
  {
    id: "wp-2026-05",
    refCode: "WP-2026-05",
    title: "Pink Hydrogen & Nuclear-Hydrogen Synergy: Statutory & Engineering Blueprint for SMR-Coupled HTSE",
    titleBn: "পিংক হাইড্রোজেন ও পারমাণবিক-হাইড্রোজেন সমন্বয়: SMR-সংযুক্ত HTSE-এর আইনি ও প্রকৌশল রূপরেখা",
    category: "Pink Hydrogen & Nuclear Governance",
    categoryBn: "পিংক হাইড্রোজেন ও পারমাণবিক শাসনব্যবস্থা",
    publishedDate: "November 2026",
    pages: 32,
    readTime: "20 min brief",
    abstract:
      "Articulates the dual-track hydrogen policy imperative—demonstrating how Pink Hydrogen produced via Small Modular Reactors (SMRs) and High-Temperature Steam Electrolysis complements renewable Green Hydrogen by delivering 24/7 baseload industrial hydrogen.",
    abstractBn:
      "দ্বৈত হাইড্রোজেন নীতির অপরিহার্যতা ব্যাখ্যা করে দেখায় যে কীভাবে স্মল মডুলার রিঅ্যাক্টর (SMR) ও উচ্চ-তাপমাত্রার বাষ্প ইলেকট্রোলাইসিসের মাধ্যমে উৎপাদিত পিংক হাইড্রোজেন গ্রিন হাইড্রোজেনের পরিপূরক হিসেবে ২৪/৭ নিরবচ্ছিন্ন শিল্প শক্তি নিশ্চিত করে।",
    keyRecommendations: [
      "Formally classify Green Hydrogen and Pink Hydrogen as co-equal zero-carbon industrial carriers in national hydrogen statutes.",
      "Co-locate High-Temperature Steam Electrolysis (HTSE) modules adjacent to existing and planned nuclear thermal power parks.",
      "Adopt harmonized IAEA-aligned dual safety licensing for nuclear process-heat transfer loops.",
      "Deploy Pink Hydrogen output directly into continuous 24/7 green steel (H2-DRI) and synthetic aviation fuel refineries.",
    ],
    sections: [
      {
        heading: "1. Why a Dual Hydrogen Strategy (Green + Pink) Is Essential",
        body: "Land-constrained, densely populated economies cannot rely exclusively on vast solar fields to meet 24/7 heavy industrial hydrogen loads. Pairing renewable Green Hydrogen with high-capacity-factor nuclear Pink Hydrogen solves seasonal intermittency while minimizing land competition with agriculture.",
      },
      {
        heading: "2. Thermodynamic Advantage of Nuclear-Coupled HTSE",
        body: "By feeding 750–850°C reactor steam directly into Solid Oxide Electrolyzer Cells (SOECs), part of the water-splitting Gibbs free energy is supplied thermally rather than electrically—slashing electricity demand per kilogram of hydrogen by up to 28% and achieving 90%+ annual plant utilization.",
      },
      {
        heading: "3. Regulatory & Nuclear Liability Harmonization",
        body: "Establishes a clear statutory perimeter separating nuclear island safety governance under IAEA protocols from downstream industrial hydrogen purification, compression, and pipeline transport.",
      },
    ],
    citationApa:
      "Russell, M. M. K. (2026). Pink Hydrogen & Nuclear-Hydrogen Synergy: Statutory & Engineering Blueprint for SMR-Coupled HTSE (Policy Brief No. WP-2026-05). Power Energy International Research Centre.",
    citationBibtex: `@techreport{russell2026pinkhydrogen,\n  author = {Russell, Mohammad Mostafa Kamal},\n  title = {Pink Hydrogen \\& Nuclear-Hydrogen Synergy: Statutory \\& Engineering Blueprint for SMR-Coupled HTSE},\n  institution = {Power Energy International Research Centre},\n  number = {WP-2026-05},\n  year = {2026}\n}`,
    audience: ["Nuclear & Energy Regulators", "Heavy Industry", "SMR Developers", "Policy Scholars"],
  },
  {
    id: "wp-2026-02",
    refCode: "WP-2026-02",
    title: "Architecture of a Domestic Carbon Economy: Pricing, CBAM Readiness & Industrial Competitiveness",
    titleBn: "জাতীয় কার্বন অর্থনীতির কাঠামো: কার্বন মূল্য নির্ধারণ, সিবিএএম প্রস্তুতি ও শিল্প প্রতিযোগিতা",
    category: "Carbon Economy & Trade Law",
    categoryBn: "কার্বন অর্থনীতি ও বাণিজ্য আইন",
    publishedDate: "August 2026",
    pages: 34,
    readTime: "22 min brief",
    abstract:
      "Analyzes the impact of the European Union's Carbon Border Adjustment Mechanism (CBAM) and global carbon disclosure mandates on export-oriented manufacturing, proposing a calibrated national carbon registry and MRV statute.",
    abstractBn:
      "ইউরোপীয় ইউনিয়নের সিবিএএম (CBAM) এবং বৈশ্বিক কার্বন নীতিমালার প্রভাবে রপ্তানিমুখী শিল্পের চ্যালেঞ্জ ও একটি জাতীয় কার্বন রেজিস্ট্রি আইনের পূর্ণাঙ্গ রূপরেখা উপস্থাপন করে।",
    keyRecommendations: [
      "Enact a National Carbon Accounting & MRV Act aligned with ISO 14064 and GHG Protocol Scope 1–3 standards.",
      "Capture carbon revenue domestically through a graduated industrial carbon levy rather than surrendering tariffs abroad at EU borders.",
      "Recycle 80% of domestic carbon receipts into concessional green retooling grants for SMEs, textiles, and metallurgy.",
    ],
    sections: [
      {
        heading: "1. The New Geopolitics of Carbon Tariffs",
        body: "Carbon is no longer an externality; it has become a border-enforced trade currency. Exporters from developing nations must establish credible domestic carbon pricing and decarbonization registries that retain fiscal value at home.",
      },
      {
        heading: "2. Designing a Credible National Carbon Registry",
        body: "A trustworthy carbon market rests on verifiable MRV, immutable digital registry auditing under Article 6 of the Paris Agreement, and independent judicial oversight.",
      },
    ],
    citationApa:
      "Russell, M. M. K. (2026). Architecture of a Domestic Carbon Economy: Pricing, CBAM Readiness & Industrial Competitiveness (Policy Brief No. WP-2026-02). Power Energy International Research Centre.",
    citationBibtex: `@techreport{russell2026carbon,\n  author = {Russell, Mohammad Mostafa Kamal},\n  title = {Architecture of a Domestic Carbon Economy: Pricing, CBAM Readiness \\& Industrial Competitiveness},\n  institution = {Power Energy International Research Centre},\n  number = {WP-2026-02},\n  year = {2026}\n}`,
    audience: ["Trade Ministries", "Export Industries", "Climate Economists", "ESG Analysts"],
  },
  {
    id: "wp-2026-03",
    refCode: "WP-2026-03",
    title: "Reforming International Energy Law: Equitable Stabilization Clauses & Post-ECT Dispute Governance",
    titleBn: "আন্তর্জাতিক জ্বালানি আইনের সংস্কার: ন্যায্য স্থিতিশীলতা ধারা ও বিরোধ নিষ্পত্তি কাঠামো",
    category: "International Energy Law",
    categoryBn: "আন্তর্জাতিক জ্বালানি আইন",
    publishedDate: "May 2026",
    pages: 31,
    readTime: "20 min brief",
    abstract:
      "Evaluates the crisis of legacy Investor-State Dispute Settlement (ISDS) and the Energy Charter Treaty (ECT), proposing next-generation clean energy investment treaties that protect legitimate investors while safeguarding sovereign climate legislation.",
    abstractBn:
      "প্রচলিত আন্তর্জাতিক জ্বালানি বিনিয়োগ বিরোধ নিষ্পত্তি (ISDS) ও এনার্জি চার্টার ট্রিটির সীমাবদ্ধতা বিশ্লেষণ করে পরিবেশবান্ধব বিনিয়োগ সুরক্ষা ও রাষ্ট্রীয় জলবায়ু সার্বভৌমত্বের ভারসাম্যপূর্ণ চুক্তি মডেল প্রস্তাব করে।",
    keyRecommendations: [
      "Replace freezing stabilization clauses with dynamic economic-equilibrium clauses that explicitly carve out bona fide climate regulations.",
      "Establish specialized Regional Clean Energy Arbitration Chambers with technical-engineering assessors alongside jurists.",
      "Introduce binding environmental performance covenants as a precondition for treaty protection.",
    ],
    sections: [
      {
        heading: "1. The Asymmetric Legacy of 20th-Century Energy Treaties",
        body: "Rigid freezing stabilization clauses drafted decades ago are increasingly invoked to deter sovereign states from phasing out coal or revising inequitable power tariffs.",
      },
      {
        heading: "2. Principles of Balanced Post-Fossil Energy Jurisprudence",
        body: "Distinguishing opportunistic expropriation from transparent, scientifically grounded decarbonization policy lowers green capital costs without compromising public welfare.",
      },
    ],
    citationApa:
      "Russell, M. M. K. (2026). Reforming International Energy Law: Equitable Stabilization Clauses & Post-ECT Dispute Governance (Policy Brief No. WP-2026-03). Power Energy International Research Centre.",
    citationBibtex: `@techreport{russell2026energylaw,\n  author = {Russell, Mohammad Mostafa Kamal},\n  title = {Reforming International Energy Law: Equitable Stabilization Clauses \\& Post-ECT Dispute Governance},\n  institution = {Power Energy International Research Centre},\n  number = {WP-2026-03},\n  year = {2026}\n}`,
    audience: ["International Arbitrators", "Legal Scholars", "Sovereign Negotiators", "Law Faculties"],
  },
];
