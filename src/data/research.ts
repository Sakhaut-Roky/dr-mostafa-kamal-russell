export interface ResearchFramework {
  id: string;
  code: string;
  title: string;
  titleBn: string;
  subtitle: string;
  subtitleBn: string;
  domain: string;
  domainBn: string;
  summary: string;
  summaryBn: string;
  coreThesis: string;
  coreThesisBn: string;
  keyPillars: { label: string; detail: string; detailBn: string }[];
  metrics: { value: string; label: string }[];
  diagramType: "principia" | "proton" | "infrastructure" | "metallurgy";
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

export const researchFrameworks: ResearchFramework[] = [
  {
    id: "principia-energetica",
    code: "FRAMEWORK I · THERMODYNAMIC GOVERNANCE",
    title: "Principia Energetica",
    titleBn: "প্রিন্সিপিয়া এনার্জেটিকা",
    subtitle: "A Unified Law of Energy Density, Economic Sovereignty, and Post-Carbon Civilization",
    subtitleBn: "শক্তির ঘনত্ব, অর্থনৈতিক সার্বভৌমত্ব ও জীবাশ্ম-পরবর্তী সভ্যতার একীভূত তত্ত্ব",
    domain: "Civilizational Energy Theory",
    domainBn: "সভ্যতা ও জ্বালানি তত্ত্ব",
    summary:
      "Formulates three foundational axioms connecting civilizational complexity to net energy return (EROI), arguing that sovereign law and macroeconomics must transition from hydrocarbon extraction rents to continuous thermodynamic stewardship.",
    summaryBn:
      "সভ্যতার বিকাশ ও নিট শক্তি-উৎপাদনের (EROI) মধ্যে তিনটি মৌলিক সূত্র স্থাপন করে, যা প্রমাণ করে যে আধুনিক অর্থনীতি ও আন্তর্জাতিক আইনকে জীবাশ্ম জ্বালানি নির্ভরতা থেকে টেকসই তাপগতিবিদ্যার কাঠামোয় রূপান্তর করতে হবে।",
    coreThesis:
      "Every epoch of human jurisprudence is downstream of its primary energy carrier. Coal produced industrial contract law; petroleum produced Bretton Woods geopolitics; green hydrogen and zero-carbon grids demand a planetary law of shared thermodynamic commons.",
    coreThesisBn:
      "মানবসভ্যতার প্রতিটি আইনি যুগ তার প্রধান জ্বালানি উৎসের ওপর দাঁড়িয়ে আছে। কয়লা শিল্পযুগের চুক্তি আইন সৃষ্টি করেছে, পেট্রোলিয়াম আধুনিক ভূ-রাজনীতি তৈরি করেছে; আর গ্রিন হাইড্রোজেন ও জিরো-কার্বন অবকাঠামো দাবি করে এক নতুন বৈশ্বিক জ্বালানি আইন।",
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
    id: "the-proton-paradigm",
    code: "FRAMEWORK II · ELECTROCHEMICAL SYSTEMS",
    title: "The Proton Paradigm",
    titleBn: "দ্য প্রোটন প্যারাডাইম",
    subtitle: "Green Hydrogen & Hydrogen Plasma Cell Architecture for Heavy Industry Decarbonization",
    subtitleBn: "ভারী শিল্পের কার্বনমুক্তকরণের জন্য গ্রিন হাইড্রোজেন ও হাইড্রোজেন প্লাজমা সেল মডেল",
    domain: "Green Hydrogen & Plasma Cells",
    domainBn: "গ্রিন হাইড্রোজেন ও প্লাজমা সেল",
    summary:
      "A technical and thermodynamic blueprint exploring high-efficiency proton exchange catalysis, modular Hydrogen Plasma Cell stacks, and seawater-tolerant electrolysis for coastal industrial belts in emerging economies.",
    summaryBn:
      "উন্নয়নশীল উপকূলীয় শিল্পাঞ্চলের জন্য উচ্চ-দক্ষতার প্রোটন এক্সচেঞ্জ ক্যাটালাইসিস, মডুলার হাইড্রোজেন প্লাজমা সেল স্ট্যাক এবং লবণাক্ত পানি-সহনশীল ইলেকট্রোলাইসিসের কারিগরি ও তাপগতিবিদ্যাগত রূপকল্প।",
    coreThesis:
      "Electrification alone cannot decarbonize steel, maritime shipping, ammonia, or long-duration seasonal storage. Molecular hydrogen—elevated via low-loss plasma-assisted conversion—forms the chemical backbone of the zero-carbon century.",
    coreThesisBn:
      "শুধুমাত্র বিদ্যুতায়ন ইস্পাত, সমুদ্র পরিবহন বা সার শিল্পকে কার্বনমুক্ত করতে পারবে না। প্লাজমা-সহায়িত উচ্চ দক্ষতার গ্রিন হাইড্রোজেনই হবে জিরো-কার্বন শতাব্দীর রাসায়নিক মেরুদণ্ড।",
    keyPillars: [
      {
        label: "Hydrogen Plasma Cell Stack Efficiency",
        detail: "Hybrid thermal-electrochemical recovery targeting 74–79% round-trip cogeneration efficiency for industrial clusters.",
        detailBn: "শিল্প ক্লাস্টারের জন্য ৭৪–৭৯% সমন্বিত তাপ ও তড়িৎ দক্ষতার লক্ষ্যমাত্রা।",
      },
      {
        label: "Deltaic Coastal Electrolyzer Hubs",
        detail: "Modular desalination-coupled green hydrogen architecture tailored for Bay of Bengal & tropical maritime corridors.",
        detailBn: "বঙ্গোপসাগর ও উপকূলীয় অঞ্চলের উপযোগী লবণমুক্তকরণ-সংযুক্ত গ্রিন হাইড্রোজেন হাব।",
      },
      {
        label: "Standardized H2 Safety & Custody Law",
        detail: "Draft international protocol for maritime liquid hydrogen carriage, pipeline metallurgy, and liability allocation.",
        detailBn: "সমুদ্রপথে হাইড্রোজেন পরিবহন ও পাইপলাইন নিরাপত্তার জন্য আন্তর্জাতিক প্রটোকল।",
      },
    ],
    metrics: [
      { value: "78%", label: "Target Cogeneration" },
      { value: "<$1.8/kg", label: "2035 Levelized Goal" },
      { value: "Zero CO2", label: "Direct Process Output" },
    ],
    diagramType: "proton",
    citationsCount: "Presented at International Hydrogen & Clean Fuel Symposia",
    status: "Technical Model & Engineering Paper",
  },
  {
    id: "zero-carbon-infrastructure",
    code: "FRAMEWORK III · CIVIC & GRID SYSTEMS",
    title: "Zero-Carbon Civic Infrastructure",
    titleBn: "জিরো-কার্বন নাগরিক অবকাঠামো",
    subtitle: "Post-Fossil Urban Grids, Passive Thermal Architecture, and Sovereign Transition Finance",
    subtitleBn: "জীবাশ্ম-পরবর্তী নগর গ্রিড, প্যাসিভ থার্মাল স্থাপত্য ও টেকসই রূপান্তর অর্থায়ন",
    domain: "Decarbonized Infrastructure",
    domainBn: "জিরো-কার্বন অবকাঠামো",
    summary:
      "Integrates utility-scale renewable microgrids, low-clinker green cement metallurgy, and blended sovereign climate finance into an actionable urban blueprint for densely populated Asian metropolises.",
    summaryBn:
      "ঘনবসতিপূর্ণ এশীয় মহানগরগুলোর জন্য নবায়নযোগ্য মাইক্রোগ্রিড, গ্রিন সিমেন্ট ও রাষ্ট্রীয় জলবায়ু অর্থায়নের সমন্বিত নগর অবকাঠামো নকশা।",
    coreThesis:
      "Developing nations must not replicate the 20th-century carbon-heavy concrete sprawl only to retrofit it at triple cost. Leapfrogging directly to circular zero-carbon civic infrastructure is both economically cheaper and climatically imperative.",
    coreThesisBn:
      "উন্নয়নশীল দেশগুলোর উচিত নয় বিংশ শতাব্দীর কার্বন-ভারী নগর কাঠামো অনুকরণ করা; বরং সরাসরি জিরো-কার্বন ও চক্রাকার নাগরিক অবকাঠামোয় উত্তরণই অর্থনৈতিক ও পরিবেশগতভাবে শ্রেষ্ঠ।",
    keyPillars: [
      {
        label: "Bi-Directional Municipal Microgrids",
        detail: "AI-balanced neighborhood storage pools with islanding resilience against extreme monsoon and cyclone disruptions.",
        detailBn: "দুর্যোগ-সহনশীল দ্বিমুখী নগর মাইক্রোগ্রিড ও স্থানীয় শক্তি সংরক্ষণ ব্যবস্থা।",
      },
      {
        label: "Low-Embodied-Carbon Materials",
        detail: "Substitution protocols utilizing geopolymers, slag-blended binders, and hydrogen-reduced green structural steel.",
        detailBn: "জিওপলিমার ও গ্রিন হাইড্রোজেন-ভিত্তিক ইস্পাত ব্যবহারের নির্মাণ প্রটোকল।",
      },
      {
        label: "Sovereign Green Sukuk & Transition Bonds",
        detail: "Legal structuring for transparent, audit-verified infrastructure debt backed by verified emissions avoidance.",
        detailBn: "স্বচ্ছ ও নিরীক্ষিত গ্রিন বন্ড এবং টেকসই অবকাঠামো অর্থায়নের আইনি কাঠামো।",
      },
    ],
    metrics: [
      { value: "-64%", label: "Embodied Carbon" },
      { value: "40+ Yr", label: "Asset Horizon" },
      { value: "Tier-1", label: "Climate Resilience" },
    ],
    diagramType: "infrastructure",
    citationsCount: "Adopted as conceptual framework in municipal resilience dialogues",
    status: "Architecture & Policy Blueprint",
  },
  {
    id: "advanced-mineral-processing",
    code: "FRAMEWORK IV · CRITICAL METALLURGY",
    title: "Advanced Mineral Processing & Circular Metallurgy",
    titleBn: "উন্নত খনিজ প্রক্রিয়াজাতকরণ ও চক্রাকার ধাতুবিদ্যা",
    subtitle: "Clean Hydrometallurgy, Rare-Earth Stewardship, and Ethical Resource Sovereignty",
    subtitleBn: "পরিচ্ছন্ন হাইড্রোমেটালার্জি, বিরল খনিজ ব্যবস্থাপনা ও নৈতিক সম্পদ সার্বভৌমত্ব",
    domain: "Metallurgy & Resource Law",
    domainBn: "ধাতুবিদ্যা ও খনিজ আইন",
    summary:
      "Bridges metallurgical engineering with international mineral law—proposing closed-loop bio-hydrometallurgical extraction and transparent host-state royalty treaties for lithium, cobalt, rare earths, and coastal heavy mineral sands.",
    summaryBn:
      "ধাতুবিদ্যা প্রকৌশল ও আন্তর্জাতিক খনিজ আইনের মেলবন্ধন—যা লিথিয়াম, কোবাল্ট, বিরল খনিজ এবং উপকূলীয় ভারী খনিজ বালির পরিবেশবান্ধব নিষ্কাশন ও ন্যায্য রাষ্ট্রীয় রয়্যালটি চুক্তির রূপরেখা দেয়।",
    coreThesis:
      "The green transition risks trading fossil colonialism for critical-mineral colonialism unless metallurgical innovation is paired with enforceable host-country beneficiation law.",
    coreThesisBn:
      "খনিজ প্রক্রিয়াজাতকরণ প্রযুক্তি ও ন্যায্য জাতীয় আইনি সুরক্ষা ছাড়া সবুজ জ্বালানি রূপান্তর নতুন ধরনের 'খনিজ উপনিবেশবাদ' তৈরি করতে পারে।",
    keyPillars: [
      {
        label: "Zero-Liquid-Discharge Hydrometallurgy",
        detail: "Selective solvent and bio-leaching pathways reducing freshwater consumption by over 70% in mineral beneficiation.",
        detailBn: "খনিজ পরিশোধনে ৭০% এর বেশি মিঠা পানি সাশ্রয়কারী ক্লোজড-লুপ হাইড্রোমেটালার্জি।",
      },
      {
        label: "Coastal Heavy Mineral Sands Valorization",
        detail: "High-purity separation of ilmenite, rutile, zircon, and monazite without coastal ecological degradation.",
        detailBn: "উপকূলীয় বাস্তুতন্ত্র রক্ষা করে ইলমেনাইট, রুটাইল ও জিরকন পরিশোধন মডেল।",
      },
      {
        label: "Resource Sovereignty Contract Clauses",
        detail: "Model stabilization, domestic value-addition, and environmental escrow clauses for developing-world mining treaties.",
        detailBn: "উন্নয়নশীল দেশের খনিজ চুক্তিতে পরিবেশগত সুরক্ষা ও দেশীয় মূল্যসংযোজন ধারা।",
      },
    ],
    metrics: [
      { value: "72%", label: "Water Reduction" },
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
    category: "Energy Transition & Macroeconomics",
    categoryBn: "জ্বালানি রূপান্তর ও সামষ্টিক অর্থনীতি",
    publishedDate: "October 2026",
    pages: 28,
    readTime: "18 min brief",
    abstract:
      "Examines the balance-of-payments vulnerability caused by imported fossil fuels in South Asian delta economies and lays out a staged 15-year statutory and engineering pathway toward domestic renewable base-load, grid modernization, and coastal green hydrogen hubs.",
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
        body: "Between 2021 and 2026, spot LNG volatility exposed a structural flaw across rapidly industrializing Asian economies: fiscal sovereignty cannot coexist with unhedged dependence on imported thermal fuels. Every 15% upward shock in global gas prices drains foreign exchange reserves, inflates domestic power tariffs, and suppresses industrial competitiveness. A genuine transition is therefore not merely an environmental obligation—it is a macroeconomic survival imperative.",
      },
      {
        heading: "2. The Three-Phase Technical Architecture (2026–2040)",
        body: "Phase I (2026–2030) focuses on grid digitization, transmission loss elimination, utility-scale solar-plus-BESS integration, and renegotiating inflexible power purchase clauses. Phase II (2030–2035) commissions modular coastal electrolysis clusters powered by hybrid offshore wind and solar corridors to decarbonize domestic fertilizer (urea/ammonia) and steel production. Phase III (2035–2040) links regional HVDC cross-border transmission lines with Bhutanese and Nepalese hydropower to form a resilient South Asian Clean Energy Pool.",
      },
      {
        heading: "3. Legal & Treaty Instruments for Investors",
        body: "Private global capital does not hesitate because of technology risk; it hesitates because of regulatory ambiguity. This policy brief supplies model statutory language for Clean Power Purchase Agreements (C-PPAs), sovereign guarantee caps, international arbitration neutrality (UNCITRAL / ICSID balanced clauses), and transparent tariff indexation.",
      },
    ],
    citationApa:
      "Russell, M. M. K. (2026). Sovereign Energy Transition in Emerging Deltas: From LNG Volatility to Green Hydrogen Corridors (Policy Brief No. WP-2026-01). Russell Institute of Energy Law & Civilization.",
    citationBibtex: `@techreport{russell2026sovereign,\n  author = {Russell, Mohammad Mostafa Kamal},\n  title = {Sovereign Energy Transition in Emerging Deltas: From LNG Volatility to Green Hydrogen Corridors},\n  institution = {Russell Institute of Energy Law \\& Civilization},\n  number = {WP-2026-01},\n  year = {2026}\n}`,
    audience: ["Energy Ministries", "Development Banks", "Policy Journalists", "Energy Researchers"],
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
        body: "Carbon is no longer an externality; it has become a border-enforced trade currency. Under the EU CBAM and emerging UK, Japanese, and North American equivalents, exporters from developing nations face an unprecedented choice: either pay carbon border tariffs into foreign treasuries, or establish credible domestic carbon pricing and decarbonization registries that retain fiscal value at home.",
      },
      {
        heading: "2. Designing a Credible National Carbon Registry",
        body: "A trustworthy carbon market rests on three pillars: verifiable Measurement, Reporting, and Verification (MRV), immutable digital registry auditing to prevent double-counting under Article 6 of the Paris Agreement, and independent judicial oversight to adjudicate credit disputes.",
      },
      {
        heading: "3. Protecting Industrial Employment During Decarbonization",
        body: "A socially just carbon economy must pair price signals with transition rebates. By channeling revenues into rooftop industrial solar, waste-heat recovery, and energy-efficiency upgrades, exporting factories lower both their carbon intensity and their unit operating costs.",
      },
    ],
    citationApa:
      "Russell, M. M. K. (2026). Architecture of a Domestic Carbon Economy: Pricing, CBAM Readiness & Industrial Competitiveness (Policy Brief No. WP-2026-02). Russell Institute of Energy Law & Civilization.",
    citationBibtex: `@techreport{russell2026carbon,\n  author = {Russell, Mohammad Mostafa Kamal},\n  title = {Architecture of a Domestic Carbon Economy: Pricing, CBAM Readiness \\& Industrial Competitiveness},\n  institution = {Russell Institute of Energy Law \\& Civilization},\n  number = {WP-2026-02},\n  year = {2026}\n}`,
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
        body: "Mid-20th-century petroleum concessions and bilateral investment treaties were drafted to shield extractive multinational capital from sudden nationalization. In the 21st century, those same rigid stabilization clauses are increasingly weaponized to deter states from phasing out coal or revising unjust power tariffs—creating a 'regulatory chill' across the Global South.",
      },
      {
        heading: "2. Principles of Balanced Post-Fossil Energy Jurisprudence",
        body: "True legal predictability benefits both sovereign states and conscientious clean-energy investors. By distinguishing opportunistic expropriation from transparent, scientifically grounded decarbonization policy, modern energy treaties can lower the cost of green capital without compromising public welfare.",
      },
      {
        heading: "3. Model Dispute Resolution Protocol",
        body: "Provides an annex of five model treaty articles covering force majeure in extreme climate events, technology transfer obligations, local content transparency, and tiered mediation prior to international arbitration.",
      },
    ],
    citationApa:
      "Russell, M. M. K. (2026). Reforming International Energy Law: Equitable Stabilization Clauses & Post-ECT Dispute Governance (Policy Brief No. WP-2026-03). Russell Institute of Energy Law & Civilization.",
    citationBibtex: `@techreport{russell2026energylaw,\n  author = {Russell, Mohammad Mostafa Kamal},\n  title = {Reforming International Energy Law: Equitable Stabilization Clauses \\& Post-ECT Dispute Governance},\n  institution = {Russell Institute of Energy Law \\& Civilization},\n  number = {WP-2026-03},\n  year = {2026}\n}`,
    audience: ["International Arbitrators", "Legal Scholars", "Sovereign Negotiators", "Law Faculties"],
  },
  {
    id: "wp-2025-04",
    refCode: "WP-2025-04",
    title: "Critical Minerals, Circular Metallurgy & Strategic Resource Governance for the Net-Zero Era",
    titleBn: "নেট-জিরো যুগে ক্রিটিক্যাল মিনারেলস, চক্রাকার ধাতুবিদ্যা ও কৌশলগত সম্পদ শাসন",
    category: "Mineral Policy & Metallurgy",
    categoryBn: "খনিজ নীতি ও ধাতুবিদ্যা",
    publishedDate: "December 2025",
    pages: 26,
    readTime: "16 min brief",
    abstract:
      "Maps global supply bottlenecks in rare earths, copper, lithium, and titanium-bearing sands, pairing clean hydrometallurgical recovery with enforceable resource-governance compacts.",
    abstractBn:
      "বিরল খনিজ, কপার ও লিথিয়ামের বৈশ্বিক সরবরাহ সংকট বিশ্লেষণ করে পরিচ্ছন্ন হাইড্রোমেটালার্জি ও স্বচ্ছ খনিজ শাসনব্যবস্থার সুপারিশমালা তুলে ধরে।",
    keyRecommendations: [
      "Mandate minimum 35% secondary urban-mining recycling targets for batteries and grid transformers by 2035.",
      "Require domestic intermediate refining milestones in all new mineral licensing agreements.",
      "Deploy digital chain-of-custody passports verifying zero toxic tailings discharge.",
    ],
    sections: [
      {
        heading: "1. The Material Reality of Decarbonization",
        body: "A renewable civilization is not dematerialized; it shifts civilizational dependence from continuous fossil fuel combustion to durable mineral capital. Wind turbines, electrolyzers, HVDC cables, and solid-state storage demand unprecedented quantities of refined critical metals.",
      },
      {
        heading: "2. Metallurgical Innovation as Geopolitical De-Risking",
        body: "Closed-loop hydrometallurgy and selective bio-extraction allow low-grade ores and industrial waste streams to yield high-purity metals without acid-mine drainage or thermal smelting emissions.",
      },
    ],
    citationApa:
      "Russell, M. M. K. (2025). Critical Minerals, Circular Metallurgy & Strategic Resource Governance for the Net-Zero Era (Policy Brief No. WP-2025-04). Russell Institute of Energy Law & Civilization.",
    citationBibtex: `@techreport{russell2025minerals,\n  author = {Russell, Mohammad Mostafa Kamal},\n  title = {Critical Minerals, Circular Metallurgy \\& Strategic Resource Governance for the Net-Zero Era},\n  institution = {Russell Institute of Energy Law \\& Civilization},\n  number = {WP-2025-04},\n  year = {2025}\n}`,
    audience: ["Metallurgical Engineers", "Mining Regulators", "Industrial Strategists"],
  },
];
