export interface KeynoteEvent {
  id: string;
  event: string;
  eventBn: string;
  location: string;
  date: string;
  role: string;
  roleBn: string;
  image: string;
  title: string;
  titleBn: string;
  summary: string;
  summaryBn: string;
  duration: string;
  slideOutline: string[];
  keyQuote: string;
}

export interface AdvisoryProject {
  id: string;
  code: string;
  title: string;
  titleBn: string;
  scope: string;
  region: string;
  scale: string;
  image: string;
  summary: string;
  summaryBn: string;
  deliverables: string[];
  impactMetric: string;
}

export const keynoteEvents: KeynoteEvent[] = [
  {
    id: "beijing-energy-congress",
    event: "Global H2 Hydrogen Summit & Beijing Energy Congress",
    eventBn: "গ্লোবাল হাইড্রোজেন সামিট ও বেইজিং এনার্জি কংগ্রেস",
    location: "Beijing, China",
    date: "September 2026",
    role: "Plenary Keynote Address",
    roleBn: "প্লেনারি মূল প্রবন্ধ উপস্থাপক",
    image: "/images/russell/global-hydrogen-summit.jpg",
    title: "Dual Hydrogen Architecture: Synchronizing Green & Pink Hydrogen Across Eurasian-Asian Corridors",
    titleBn: "দ্বৈত হাইড্রোজেন কাঠামো: ইউরেশিয়া-এশিয়া করিডোরে গ্রিন ও পিংক হাইড্রোজেনের সমন্বয়",
    summary:
      "Addressed 1,400+ ministers, energy scientists, and grid architects on synchronizing renewable Green Hydrogen hubs and nuclear-coupled Pink Hydrogen SMRs with enforceable cross-border clean energy treaties.",
    summaryBn:
      "১,৪০০-এর বেশি নীতিনির্ধারক, জ্বালানি বিজ্ঞানী ও গ্রিড স্থপতিদের সামনে গ্রিন হাইড্রোজেন হাব এবং পারমাণবিক-সংযুক্ত পিংক হাইড্রোজেন SMR-এর সমন্বয় নিয়ে মূল বক্তব্য প্রদান।",
    duration: "42 min Keynote + Q&A",
    slideOutline: [
      "01 · Why the 2030s Belong to Thermodynamic Sovereignty",
      "02 · Green Hydrogen vs. Pink Hydrogen: Complementary Industrial Roles",
      "03 · Hydrogen Plasma Cell & HTSE Modularization for Steel & Ammonia",
      "04 · Harmonizing Maritime H2 Carriage Law Across Asian Ports",
      "05 · Blueprint for a Joint Clean Infrastructure Financing Facility",
    ],
    keyQuote:
      "Clean technology without sovereign legal architecture is an orphan; legal treaties without thermodynamic realism are ink on sand.",
  },
  {
    id: "geneva-energy-law-symposium",
    event: "Geneva International Energy Law & Arbitration Symposium",
    eventBn: "জেনেভা আন্তর্জাতিক জ্বালানি আইন ও সালিশি সিম্পোজিয়াম",
    location: "Geneva, Switzerland",
    date: "June 2026",
    role: "Distinguished Jurist Speaker",
    roleBn: "বিশিষ্ট আইনজ্ঞ ও মূল বক্তা",
    image: "/images/russell/speaking-library.jpg",
    title: "Beyond Legacy ISDS: Rewriting Stabilization Clauses for the Net-Zero Century",
    titleBn: "প্রচলিত আইএসডিএস-এর বাইরে: নেট-জিরো শতাব্দীর জন্য জ্বালানি চুক্তি সংস্কার",
    summary:
      "Presented a reform framework reconciling sovereign climate obligations under the Paris Agreement with fair, bankable protections for renewable and hydrogen infrastructure investors.",
    summaryBn:
      "প্যারিস জলবায়ু চুক্তির অধীনে রাষ্ট্রীয় দায়বদ্ধতা এবং নবায়নযোগ্য ও হাইড্রোজেন বিনিয়োগকারীদের ন্যায্য সুরক্ষার ভারসাম্যপূর্ণ আইনি সংস্কার কাঠামো উপস্থাপন।",
    duration: "38 min Lecture",
    slideOutline: [
      "01 · The Regulatory Chill Crisis in Legacy Energy Treaties",
      "02 · Anatomy of Unbalanced Capacity-Charge Contracts",
      "03 · Model Dynamic Equilibrium Clauses for Clean PPAs",
      "04 · Technical Assessors in International Energy Arbitration",
    ],
    keyQuote:
      "Justice in international energy law requires protecting both the capital that builds the grid and the republic that must breathe beneath it.",
  },
  {
    id: "oxford-mineral-governance",
    event: "Oxford Symposium on Critical Minerals & Civilization",
    eventBn: "অক্সফোর্ড ক্রিটিক্যাল মিনারেলস ও সভ্যতা সিম্পোজিয়াম",
    location: "Oxford, United Kingdom",
    date: "March 2026",
    role: "Invited Colloquium Lead",
    roleBn: "আমন্ত্রিত কলোকিয়াম বক্তা",
    image: "/images/russell/nanomaterials-metallurgy.jpg",
    title: "Nanomaterials & Circular Metallurgy: Preventing a New Colonialism of Critical Minerals",
    titleBn: "ন্যানোম্যাটেরিয়াল ও চক্রাকার ধাতুবিদ্যা: ক্রিটিক্যাল খনিজ নিয়ে নতুন উপনিবেশবাদ প্রতিরোধ",
    summary:
      "Explored graphene-supported non-precious catalysts, closed-loop hydrometallurgy, and host-state beneficiation treaties as dual safeguards for the global clean-tech supply chain.",
    summaryBn:
      "গ্রাফিন ন্যানো-ক্যাটালিস্ট, ক্লোজড-লুপ হাইড্রোমেটালার্জি এবং খনিজসমৃদ্ধ রাষ্ট্রের ন্যায্য অংশীদারিত্ব নিয়ে বিশ্লেষণ।",
    duration: "45 min Colloquium",
    slideOutline: [
      "01 · Mineral Intensity of the Net-Zero Transition",
      "02 · 2D Nanomaterials Cutting Platinum/Iridium Bottlenecks",
      "03 · Value-Addition Clauses for Resource-Rich Developing Nations",
      "04 · Urban Mining & Transformer/Battery Circularity by 2040",
    ],
    keyQuote:
      "If we extract clean-energy minerals with dirty methods and unfair treaties, we merely relocate the ecological debt.",
  },
  {
    id: "dhaka-global-energy-forum",
    event: "South Asia Zero-Carbon & Civilization Forum",
    eventBn: "দক্ষিণ এশিয়া জিরো-কার্বন ও সভ্যতা ফোরাম",
    location: "Dhaka, Bangladesh",
    date: "January 2026",
    role: "Chair & Opening Address",
    roleBn: "সভাপতি ও উদ্বোধনী বক্তা",
    image: "/images/russell/bangladesh-sovereign.jpg",
    title: "Carbon Economy of Bangladesh: 200 MW Green Hydrogen & Pink Hydrogen Industrial Roadmap",
    titleBn: "বাংলাদেশের কার্বন অর্থনীতি: ২০০ মেগাওয়াট গ্রিন ও পিংক হাইড্রোজেন শিল্প রোডম্যাপ",
    summary:
      "Convened industrialists, legal scholars, and engineers to outline an actionable CBAM compliance roadmap, the 200 MW Rupsha River Green Hydrogen Plant, and SMR-coupled Pink Hydrogen baseload strategy.",
    summaryBn:
      "শিল্পোদ্যোক্তা, আইনজ্ঞ ও প্রকৌশলীদের সমন্বয়ে সিবিএএম প্রস্তুতি, ২০০ মেগাওয়াট রূপসা নদী গ্রিন হাইড্রোজেন প্ল্যান্ট এবং পিংক হাইড্রোজেন কৌশল নির্ধারণ।",
    duration: "50 min Address",
    slideOutline: [
      "01 · Macroeconomic Cost of Fossil Import Dependence",
      "02 · Turning CBAM from Threat into Industrial Catalyst",
      "03 · 200 MW Rupsha River Green Hydrogen & Nuclear Pink Hydrogen Synergy",
      "04 · Legal Roadmap for a National Carbon Registry",
    ],
    keyQuote:
      "Bangladesh stands at the front line of climate impact; it must now stand at the front line of climate engineering and carbon jurisprudence.",
  },
];

export const advisoryProjects: AdvisoryProject[] = [
  {
    id: "mega-green-hydrogen-hub",
    code: "PORTFOLIO 01 · GREEN HYDROGEN DIVISION",
    title: "200 MW Green Hydrogen Energy Power Plant — Rupsha River, Khulna",
    titleBn: "২০০ মেগাওয়াট গ্রিন হাইড্রোজেন এনার্জি পাওয়ার প্ল্যান্ট — রূপসা নদী, খুলনা",
    scope: "Master Engineering Design & Regulatory Structuring",
    region: "Rupsha River Corridor, Khulna, Bangladesh",
    scale: "200 MW Utility-Scale Green H2 Plant",
    image: "/images/russell/green-hydrogen-plant-200mw.jpg",
    summary:
      "Full conceptual plant masterplan integrating riverine intake purification, modular PEM/Alkaline electrolysis halls, spherical pressurized hydrogen storage tanks, solar PV buffer fields, and high-voltage grid export.",
    summaryBn:
      "রূপসা নদীর পানি পরিশোধন, মডুলার ইলেকট্রোলাইসিস হল, স্ফেরিক্যাল হাইড্রোজেন স্টোরেজ ট্যাংক, সোলার পিভি এবং হাই-ভোল্টেজ গ্রিড সংযোগসহ ২০০ মেগাওয়াট গ্রিন হাইড্রোজেন পাওয়ার প্ল্যান্টের পূর্ণাঙ্গ নকশা।",
    deliverables: [
      "Full 3D site layout, process flow diagram & water-footprint architecture",
      "Single-window statutory & hydrogen safety regulatory protocol",
      "Off-take bankability model for fertilizer, steel & grid dispatch",
    ],
    impactMetric: "Scalable 200 MW zero-carbon baseload & green ammonia hub",
  },
  {
    id: "pink-hydrogen-smr-corridor",
    code: "PORTFOLIO 02 · PINK HYDROGEN DIVISION",
    title: "Pink Hydrogen Nuclear-Coupled HTSE Industrial Corridor",
    titleBn: "পিংক হাইড্রোজেন পারমাণবিক-সংযুক্ত HTSE শিল্প করিডোর",
    scope: "Nuclear-Hydrogen Process Coupling & IAEA Legal Protocol",
    region: "High-Density Asian Industrial Belts",
    scale: "92%+ Baseload SMR-HTSE Architecture",
    image: "/images/russell/pink-hydrogen.jpg",
    summary:
      "Engineering and statutory blueprint coupling Small Modular Reactor (SMR) electricity and high-temperature process steam with Solid Oxide Electrolyzer Cells for 24/7 uninterrupted industrial hydrogen.",
    summaryBn:
      "স্মল মডুলার রিঅ্যাক্টরের (SMR) বিদ্যুৎ ও উচ্চ-তাপমাত্রার বাষ্পকে সলিড-অক্সাইড ইলেকট্রোলাইজারের সাথে যুক্ত করে ২৪/৭ নিরবচ্ছিন্ন পিংক হাইড্রোজেন উৎপাদনের কারিগরি ও আইনি রূপরেখা।",
    deliverables: [
      "Thermal steam-extraction & SOEC balance-of-plant specification",
      "Dual nuclear-industrial safety boundary & IAEA compliance charter",
      "24/7 H2-DRI green steel & e-SAF industrial cluster integration",
    ],
    impactMetric: "Up to 28% lower electrical consumption with 24/7 availability",
  },
  {
    id: "zero-carbon-civic-district",
    code: "PORTFOLIO 03 · ZERO-CARBON URBAN SYSTEMS",
    title: "Hydrogen Smart Cities: Residential, Commercial & Urban Microgrids",
    titleBn: "হাইড্রোজেন স্মার্ট সিটি: আবাসিক, বাণিজ্যিক ও নগর মাইক্রোগ্রিড",
    scope: "Net-Zero Urban Systems & Hydrogen Heating/CHP Design",
    region: "Tropical & Asian High-Density Metropolises",
    scale: "District-Scale Hydrogen Microgrid",
    image: "/images/russell/urban-hydrogen-cities.jpg",
    summary:
      "Demonstrates how dense cities can integrate fuel-cell microgrids, CHP thermal loops, passive monsoon-responsive architecture, and zero-carbon municipal building standards.",
    summaryBn:
      "ফুয়েল-সেল মাইক্রোগ্রিড, সিএইচপি (CHP) এবং জিরো-কার্বন নগর অবকাঠামোর মাধ্যমে আধুনিক ও পরিবেশবান্ধব স্মার্ট সিটি গড়ে তোলার পূর্ণাঙ্গ পরিকল্পনা।",
    deliverables: [
      "Fuel-cell microgrid & combined heat-and-power (CHP) urban model",
      "Municipal hydrogen pipeline safety & building bylaw draft",
      "Blended green municipal finance & carbon-credit framework",
    ],
    impactMetric: "48% reduction in urban cooling & peak-grid carbon load",
  },
  {
    id: "circular-mineral-refinery",
    code: "PORTFOLIO 04 · INDUSTRIAL CAD & CLEAN METALLURGY",
    title: "Integrated Clean Hydrogen & Critical Mineral Refinery Complex",
    titleBn: "সমন্বিত ক্লিন হাইড্রোজেন ও ক্রিটিক্যাল খনিজ রিফাইনারি কমপ্লেক্স",
    scope: "Process Engineering CAD Blueprint & Environmental Law",
    region: "Indo-Pacific Coastal & Riverine Industrial Zones",
    scale: "Modular Zero-Effluent Industrial Standard",
    image: "/images/russell/hydrogen-plant-blueprint.jpg",
    summary:
      "Pairs detailed modular process-plant engineering blueprints with closed-loop hydrometallurgical recovery, catalyst recycling, and legally binding ecological escrow covenants.",
    summaryBn:
      "মডুলার ইন্ডাস্ট্রিয়াল রিফাইনারি ব্লুপ্রিন্টের সাথে ক্লোজড-লুপ হাইড্রোমেটালার্জি, ক্যাটালিস্ট পুনর্ব্যবহার এবং আইনগত পরিবেশ সুরক্ষা কাঠামোর সমন্বয়।",
    deliverables: [
      "Complete modular industrial complex CAD layout & utility flowsheet",
      "Digital mineral traceability & zero-liquid-discharge audit standard",
      "Host-community ecological escrow legal deed",
    ],
    impactMetric: "94% mineral recovery with zero toxic liquid discharge",
  },
];
