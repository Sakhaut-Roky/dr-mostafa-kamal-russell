export interface KeynoteEvent {
  id: string;
  event: string;
  eventBn: string;
  location: string;
  date: string;
  role: string;
  roleBn: string;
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
  summary: string;
  summaryBn: string;
  deliverables: string[];
  impactMetric: string;
}

export const keynoteEvents: KeynoteEvent[] = [
  {
    id: "beijing-energy-congress",
    event: "Beijing Global Energy Transition Congress",
    eventBn: "বেইজিং গ্লোবাল এনার্জি ট্রানজিশন কংগ্রেস",
    location: "Beijing, China",
    date: "September 2026",
    role: "Plenary Keynote Address",
    roleBn: "প্লেনারি মূল প্রবন্ধ উপস্থাপক",
    title: "The Proton Paradigm & Post-Fossil Eurasian-South Asian Energy Corridors",
    titleBn: "দ্য প্রোটন প্যারাডাইম ও ইউরেশিয়া-দক্ষিণ এশিয়া জীবাশ্ম-পরবর্তী জ্বালানি করিডোর",
    summary:
      "Addressed 1,400+ ministers, energy scientists, and grid architects on synchronizing green hydrogen industrial clusters with enforceable cross-border clean energy treaties.",
    summaryBn:
      "১,৪০০-এর বেশি নীতিনির্ধারক, জ্বালানি বিজ্ঞানী ও গ্রিড স্থপতিদের সামনে গ্রিন হাইড্রোজেন শিল্প ক্লাস্টার এবং আন্তঃসীমান্ত ক্লিন এনার্জি চুক্তির সমন্বয় নিয়ে মূল বক্তব্য প্রদান।",
    duration: "42 min Keynote + Q&A",
    slideOutline: [
      "01 · Why the 2030s Belong to Thermodynamic Sovereignty",
      "02 · Comparative EROI: Imported LNG vs. Coastal Green Hydrogen",
      "03 · Hydrogen Plasma Cell Modularization for Steel & Ammonia",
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
    title: "Beyond Legacy ISDS: Rewriting Stabilization Clauses for the Net-Zero Century",
    titleBn: "প্রচলিত আইএসডিএস-এর বাইরে: নেট-জিরো শতাব্দীর জন্য জ্বালানি চুক্তি সংস্কার",
    summary:
      "Presented a reform framework reconciling sovereign climate obligations under the Paris Agreement with fair, bankable protections for renewable infrastructure investors.",
    summaryBn:
      "প্যারিস জলবায়ু চুক্তির অধীনে রাষ্ট্রীয় দায়বদ্ধতা এবং নবায়নযোগ্য জ্বালানি বিনিয়োগকারীদের ন্যায্য সুরক্ষার ভারসাম্যপূর্ণ আইনি সংস্কার কাঠামো উপস্থাপন।",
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
    title: "Circular Metallurgy: Preventing a New Colonialism of Critical Minerals",
    titleBn: "চক্রাকার ধাতুবিদ্যা: ক্রিটিক্যাল খনিজ নিয়ে নতুন উপনিবেশবাদ প্রতিরোধ",
    summary:
      "Explored closed-loop hydrometallurgy and host-state beneficiation treaties as dual safeguards for the global clean-tech supply chain.",
    summaryBn:
      "বৈশ্বিক ক্লিন-টেক সাপ্লাই চেইনের সুরক্ষায় ক্লোজড-লুপ হাইড্রোমেটালার্জি এবং খনিজসমৃদ্ধ রাষ্ট্রের ন্যায্য অংশীদারিত্ব নিয়ে বিশ্লেষণ।",
    duration: "45 min Colloquium",
    slideOutline: [
      "01 · Mineral Intensity of the Net-Zero Transition",
      "02 · Zero-Liquid-Discharge Hydrometallurgical Circuits",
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
    title: "Carbon Economy of Bangladesh: Designing a Sovereign Green Industrial Decade",
    titleBn: "বাংলাদেশের কার্বন অর্থনীতি: সার্বভৌম সবুজ শিল্প দশকের রূপরেখা",
    summary:
      "Convened industrialists, legal scholars, and engineers to outline an actionable CBAM compliance roadmap and domestic green hydrogen pilot strategy.",
    summaryBn:
      "শিল্পোদ্যোক্তা, আইনজ্ঞ ও প্রকৌশলীদের সমন্বয়ে সিবিএএম প্রস্তুতি এবং দেশীয় গ্রিন হাইড্রোজেন পাইলট প্রকল্পের কর্মকৌশল নির্ধারণ।",
    duration: "50 min Address",
    slideOutline: [
      "01 · Macroeconomic Cost of Fossil Import Dependence",
      "02 · Turning CBAM from Threat into Industrial Catalyst",
      "03 · Bay of Bengal Offshore Wind & Electrolyzer Synergy",
      "04 · Legal Roadmap for a National Carbon Registry",
    ],
    keyQuote:
      "Bangladesh stands at the front line of climate impact; it must now stand at the front line of climate engineering and carbon jurisprudence.",
  },
];

export const advisoryProjects: AdvisoryProject[] = [
  {
    id: "mega-green-hydrogen-hub",
    code: "PORTFOLIO 01 · HYDROGEN INFRASTRUCTURE",
    title: "Mega-Scale Coastal Green Hydrogen & Green Ammonia Hub",
    titleBn: "মেগা-স্কেল উপকূলীয় গ্রিন হাইড্রোজেন ও গ্রিন অ্যামোনিয়া হাব",
    scope: "Conceptual Engineering & Regulatory Structuring",
    region: "Bay of Bengal & South Asian Maritime Corridor",
    scale: "1.2 GW Electrolyzer Masterplan",
    summary:
      "Comprehensive conceptual blueprint integrating coastal utility-scale solar/wind, seawater reverse-osmosis desalination, modular PEM/Plasma electrolyzer arrays, and green ammonia synthesis for domestic fertilizer sovereignty and maritime bunkering.",
    summaryBn:
      "উপকূলীয় সৌর ও বায়ু বিদ্যুৎ, সমুদ্রের পানি লবণমুক্তকরণ এবং মডুলার ইলেকট্রোলাইজার সমন্বয়ে দেশীয় সার শিল্প ও সমুদ্র পরিবহনের জন্য ১.২ গিগাওয়াট গ্রিন হাইড্রোজেন হাবের পূর্ণাঙ্গ কনসেপচুয়াল মাস্টারপ্ল্যান।",
    deliverables: [
      "Thermodynamic balance-of-plant & water-footprint architecture",
      "Single-window statutory & safety regulatory protocol",
      "Off-take bankability model for fertilizer & maritime buyers",
    ],
    impactMetric: "Est. 1.6M tonnes CO2e avoided annually at full buildout",
  },
  {
    id: "zero-carbon-civic-district",
    code: "PORTFOLIO 02 · ZERO-CARBON ARCHITECTURE",
    title: "Zero-Carbon Civic & Knowledge District Blueprint",
    titleBn: "জিরো-কার্বন নাগরিক ও জ্ঞান-নগরী স্থাপত্য রূপকল্প",
    scope: "Net-Zero Urban Systems & Passive Climate Design",
    region: "Tropical High-Density Metropolis Model",
    scale: "450-Hectare Master Framework",
    summary:
      "Demonstrates how tropical cities can cut cooling loads by 48% through monsoon-responsive vernacular passive architecture, district cooling loops, solar-glass facades, and low-clinker geopolymer concrete standards.",
    summaryBn:
      "মৌসুমি বায়ু-বান্ধব প্যাসিভ স্থাপত্য, ডিস্ট্রিক্ট কুলিং, সোলার ফ্যাসাদ এবং লো-কার্বন জিওপলিমার নির্মাণশৈলীর মাধ্যমে ক্রান্তীয় মহানগরীতে বিদ্যুৎ সাশ্রয়ের ৪৫০-হেক্টর আদর্শ নগর পরিকল্পনা।",
    deliverables: [
      "Passive airflow & thermal-mass architectural guidelines",
      "Community microgrid & bi-directional EV storage charter",
      "Municipal green building bylaw draft",
    ],
    impactMetric: "48% reduction in operational cooling energy demand",
  },
  {
    id: "sovereign-energy-treaty-advisory",
    code: "PORTFOLIO 03 · INTERNATIONAL LAW ADVISORY",
    title: "Cross-Border Clean Power & Sovereign PPA Reform Framework",
    titleBn: "আন্তর্জাতিক ক্লিন পাওয়ার ও সার্বভৌম পিপিএ সংস্কার কাঠামো",
    scope: "International Energy Law & Treaty Advisory",
    region: "South & Southeast Asia",
    scale: "Multi-Jurisdictional Legal Protocol",
    summary:
      "Advisory framework for energy ministries and multilateral lenders to modernize legacy power purchase agreements, eliminate predatory capacity-charge clauses, and enable transparent regional clean-power wheeling.",
    summaryBn:
      "জ্বালানি মন্ত্রণালয় ও আন্তর্জাতিক ঋণদাতা সংস্থার জন্য অসামঞ্জস্যপূর্ণ ক্যাপাসিটি-চার্জ চুক্তি সংস্কার এবং স্বচ্ছ আঞ্চলিক নবায়নযোগ্য বিদ্যুৎ সঞ্চালন চুক্তির আইনি কাঠামো।",
    deliverables: [
      "Model Clean Power Purchase Agreement (C-PPA)",
      "Cross-border grid wheeling & settlement treaty annex",
      "Dispute prevention & technical mediation protocol",
    ],
    impactMetric: "Designed to cut sovereign fiscal exposure by 22–30%",
  },
  {
    id: "circular-mineral-refinery",
    code: "PORTFOLIO 04 · CLEAN METALLURGY",
    title: "Zero-Effluent Heavy Mineral & Critical Metal Processing Protocol",
    titleBn: "জিরো-এফ্লুয়েন্ট ভারী খনিজ ও ক্রিটিক্যাল মেটাল পরিশোধন প্রটোকল",
    scope: "Metallurgical Process Design & Environmental Law",
    region: "Indo-Pacific Coastal & Industrial Belts",
    scale: "Modular Industrial Refinery Standard",
    summary:
      "Pairs dry magnetic/electrostatic separation and closed-loop hydrometallurgical circuits with legally binding environmental escrow and community benefit-sharing covenants.",
    summaryBn:
      "ড্রাই ম্যাগনেটিক সেপারেশন ও ক্লোজড-লুপ হাইড্রোমেটালার্জির সাথে আইনগত পরিবেশগত সুরক্ষা ও স্থানীয় জনগোষ্ঠীর ন্যায্য অংশীদারিত্বের সমন্বিত শিল্প মানদণ্ড।",
    deliverables: [
      "Closed-loop water & reagent recycling flowsheet",
      "Digital mineral traceability & ESG audit standard",
      "Host-community ecological escrow legal deed",
    ],
    impactMetric: "94% mineral recovery with zero toxic liquid discharge",
  },
];
