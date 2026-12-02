export interface BookItem {
  id: string;
  title: string;
  titleBn: string;
  subtitle: string;
  subtitleBn: string;
  year: string;
  edition: string;
  publisher: string;
  isbn: string;
  pages: number;
  category: string;
  categoryBn: string;
  coverTheme: {
    bg: string;
    spine: string;
    accent: string;
    text: string;
    emblem: "carbon" | "civilization" | "metallurgy" | "law";
  };
  synopsis: string;
  synopsisBn: string;
  tableOfContents: { chapter: string; title: string; titleBn: string }[];
  sampleExcerpt: string;
  platforms: { name: string; url: string }[];
}

export interface ForthcomingWork {
  id: string;
  title: string;
  titleBn: string;
  subtitle: string;
  subtitleBn: string;
  expectedRelease: string;
  progress: number;
  stage: string;
  stageBn: string;
  description: string;
  descriptionBn: string;
}

export const publishedBooks: BookItem[] = [
  {
    id: "carbon-economy-of-bangladesh",
    title: "Carbon Economy of Bangladesh",
    titleBn: "কার্বন ইকোনমি অব বাংলাদেশ",
    subtitle: "Transition Architecture, Climate Finance, and Sovereign Industrial Resilience",
    subtitleBn: "জ্বালানি রূপান্তর, জলবায়ু অর্থায়ন এবং সার্বভৌম শিল্প সক্ষমতার রূপরেখা",
    year: "2025",
    edition: "First Hardcover & International Academic Edition",
    publisher: "Sovereign Policy & Energy Press",
    isbn: "978-984-9912-40-1",
    pages: 384,
    category: "Carbon Economics & Policy",
    categoryBn: "কার্বন অর্থনীতি ও নীতিমালা",
    coverTheme: {
      bg: "linear-gradient(155deg, #0A192F 0%, #132C4E 65%, #081222 100%)",
      spine: "#071222",
      accent: "#D4AF61",
      text: "#FAF8F3",
      emblem: "carbon",
    },
    synopsis:
      "A landmark macroeconomic and legal treatise analyzing how a climate-vulnerable, rapidly industrializing delta nation can turn decarbonization into competitive strength. Covers domestic carbon pricing, EU CBAM compliance, green industrialization, Article 6 carbon markets, and sovereign energy financing.",
    synopsisBn:
      "জলবায়ু ঝুঁকিপূর্ণ ও দ্রুত শিল্পায়নশীল বদ্বীপ রাষ্ট্র বাংলাদেশ কীভাবে ডিকার্বনাইজেশনকে অর্থনৈতিক শক্তিতে রূপান্তর করতে পারে—তার ওপর এক যুগান্তকারী অর্থনৈতিক ও আইনি গ্রন্থ। এতে জাতীয় কার্বন মার্কেট, সিবিএএম (CBAM) প্রস্তুতি, সবুজ শিল্পায়ন এবং জ্বালানি অর্থায়নের বিস্তারিত রূপরেখা দেওয়া হয়েছে।",
    tableOfContents: [
      { chapter: "Ch. 01", title: "The Delta Paradox: High Vulnerability, Rising Energy Demand", titleBn: "বদ্বীপ প্যারাডক্স: জলবায়ু ঝুঁকি ও ক্রমবর্ধমান জ্বালানি চাহিদা" },
      { chapter: "Ch. 02", title: "Anatomy of National Emissions Across Power, Steel & Textiles", titleBn: "বিদ্যুৎ, ইস্পাত ও বস্ত্র খাতে জাতীয় কার্বন নিঃসরণের বিশ্লেষণ" },
      { chapter: "Ch. 03", title: "Global Carbon Borders (CBAM) and Export Competitiveness", titleBn: "বৈশ্বিক কার্বন শুল্ক (CBAM) ও রপ্তানি সক্ষমতা" },
      { chapter: "Ch. 04", title: "Designing a Statutory Carbon Registry & MRV Architecture", titleBn: "আইনগত কার্বন রেজিস্ট্রি ও এমআরভি কাঠামোর নকশা" },
      { chapter: "Ch. 05", title: "Green Hydrogen & Coastal Renewable Hubs in the Bay of Bengal", titleBn: "বঙ্গোপসাগরীয় উপকূলে গ্রিন হাইড্রোজেন ও নবায়নযোগ্য হাব" },
      { chapter: "Ch. 06", title: "Sovereign Green Finance, Sukuk, and Just Transition Law", titleBn: "গ্রিন ফাইন্যান্স, সুকুক ও ন্যায্য জ্বালানি রূপান্তর আইন" },
    ],
    sampleExcerpt:
      "A nation of one hundred and seventy million enterprising citizens cannot afford to treat carbon merely as an environmental footnote. In the emerging trade order of the 2030s, carbon accounting is currency accounting—and the countries that master its law early will command the next industrial cycle.",
    platforms: [
      { name: "Amazon International", url: "https://www.amazon.com" },
      { name: "Google Books Preview", url: "https://books.google.com" },
      { name: "Institutional Library Request", url: "#newsletter" },
    ],
  },
  {
    id: "natural-resources-and-human-civilization",
    title: "Natural Resources and Human Civilization",
    titleBn: "প্রাকৃতিক সম্পদ ও মানবসভ্যতা",
    subtitle: "From Bronze & Coal to the Post-Fossil Planetary Order",
    subtitleBn: "ব্রোঞ্জ ও কয়লা যুগ থেকে জীবাশ্ম-পরবর্তী বৈশ্বিক সভ্যতার বিবর্তন",
    year: "2024",
    edition: "Second Revised Monograph Edition",
    publisher: "Global Humanities & Science Monograph Series",
    isbn: "978-984-9912-28-9",
    pages: 462,
    category: "Civilizational History & Energy",
    categoryBn: "সভ্যতার ইতিহাস ও জ্বালানি",
    coverTheme: {
      bg: "linear-gradient(155deg, #1B2A22 0%, #10201A 65%, #091310 100%)",
      spine: "#0A1410",
      accent: "#D8B467",
      text: "#FAF8F3",
      emblem: "civilization",
    },
    synopsis:
      "A sweeping interdisciplinary work tracing five millennia of human civilization through the lens of energy, minerals, water, and law. Demonstrates how empires rose on thermodynamic surpluses, collapsed through ecological overreach, and why the 21st century demands an ethic of scientific stewardship.",
    synopsisBn:
      "জ্বালানি, খনিজ, পানি এবং আইনের দৃষ্টিভঙ্গিতে পাঁচ হাজার বছরের মানবসভ্যতার এক বিশাল আন্তঃবিষয়ক ইতিহাস। সাম্রাজ্যের উত্থান-পতন কীভাবে শক্তির উদ্বৃত্ত ও প্রাকৃতিক সম্পদের ব্যবস্থাপনার সাথে যুক্ত—তার গভীর দার্শনিক ও বৈজ্ঞানিক অনুসন্ধান।",
    tableOfContents: [
      { chapter: "Ch. 01", title: "Thermodynamics of Antiquity: Agrarian Rivers & Metallurgy", titleBn: "প্রাচীন যুগের তাপগতিবিদ্যা: নদীমাতৃক কৃষি ও ধাতুবিদ্যা" },
      { chapter: "Ch. 02", title: "The Coal Imperium and the Invention of Industrial Law", titleBn: "কয়লা সাম্রাজ্য ও আধুনিক শিল্প আইনের উদ্ভব" },
      { chapter: "Ch. 03", title: "Petroleum Geopolitics and the Architecture of the 20th Century", titleBn: "পেট্রোলিয়াম ভূ-রাজনীতি ও বিংশ শতাব্দীর বিশ্বব্যবস্থা" },
      { chapter: "Ch. 04", title: "Resource Curse vs. Sovereign Resource Wisdom", titleBn: "সম্পদের অভিশাপ বনাম সার্বভৌম সম্পদ প্রজ্ঞা" },
      { chapter: "Ch. 05", title: "The Moral Philosophy of Planetary Stewardship", titleBn: "বৈশ্বিক প্রকৃতি রক্ষার নৈতিক দর্শন" },
    ],
    sampleExcerpt:
      "Civilizations rarely fall solely to armies at the gate; they falter when the complexity of their institutions outruns the thermodynamic and ethical foundations of the resources sustaining them.",
    platforms: [
      { name: "Amazon International", url: "https://www.amazon.com" },
      { name: "WorldCat Academic", url: "https://www.worldcat.org" },
      { name: "Institutional Library Request", url: "#newsletter" },
    ],
  },
  {
    id: "advanced-mineral-processing-and-metallurgy",
    title: "Advanced Mineral Processing and Metallurgy",
    titleBn: "অ্যাডভান্সড মিনারেল প্রসেসিং অ্যান্ড মেটালার্জি",
    subtitle: "Clean Extraction, Hydrometallurgical Optimization & Critical Minerals Engineering",
    subtitleBn: "পরিচ্ছন্ন নিষ্কাশন, হাইড্রোমেটালার্জি ও ক্রিটিক্যাল খনিজ প্রকৌশল",
    year: "2023",
    edition: "University Textbook & Reference Volume",
    publisher: "Engineering & Applied Sciences Academic Press",
    isbn: "978-984-9912-15-9",
    pages: 528,
    category: "Metallurgical Engineering",
    categoryBn: "ধাতুবিদ্যা প্রকৌশল",
    coverTheme: {
      bg: "linear-gradient(155deg, #2D1E1B 0%, #1C1414 65%, #110C0C 100%)",
      spine: "#140E0D",
      accent: "#CFA55B",
      text: "#FAF8F3",
      emblem: "metallurgy",
    },
    synopsis:
      "An authoritative engineering reference bridging classical comminution, flotation, and pyrometallurgy with next-generation zero-waste hydrometallurgy, hydrogen-based direct steel reduction, and heavy mineral sand beneficiation.",
    synopsisBn:
      "প্রচলিত খনিজ পরিশোধন ও ধাতুবিদ্যার সাথে আধুনিক জিরো-ওয়েস্ট হাইড্রোমেটালার্জি, হাইড্রোজেন-ভিত্তিক ইস্পাত উৎপাদন এবং ভারী খনিজ বালি পৃথকীকরণ প্রযুক্তির প্রামাণ্য একাডেমিক টেক্সটবুক ও রেফারেন্স গ্রন্থ।",
    tableOfContents: [
      { chapter: "Ch. 01", title: "Mineralogy, Liberation Mechanics & Energy-Efficient Comminution", titleBn: "খনিজবিজ্ঞান ও শক্তি-সাশ্রয়ী আকরিক প্রক্রিয়াকরণ" },
      { chapter: "Ch. 02", title: "Surface Chemistry, Selective Flotation & Magnetic Separation", titleBn: "সারফেস কেমিস্ট্রি, ফ্লোটেশন ও ম্যাগনেটিক সেপারেশন" },
      { chapter: "Ch. 03", title: "Green Hydrometallurgy & Closed-Loop Bio-Leaching", titleBn: "গ্রিন হাইড্রোমেটালার্জি ও ক্লোজড-লুপ বায়ো-লিচিং" },
      { chapter: "Ch. 04", title: "Hydrogen Direct Reduced Iron (H2-DRI) & Low-Carbon Smelting", titleBn: "হাইড্রোজেন-ভিত্তিক ইস্পাত ও লো-কার্বন স্মেল্টিং" },
      { chapter: "Ch. 05", title: "Rare Earths, Battery Minerals & Tailings Circularity", titleBn: "বিরল খনিজ, ব্যাটারি ধাতু ও বর্জ্য পুনর্ব্যবহার" },
    ],
    sampleExcerpt:
      "True metallurgical mastery in the twenty-first century is measured not merely by grade and recovery, but by what leaves the plant untouched: clean watersheds, zero toxic tailings, and minimal exergy loss.",
    platforms: [
      { name: "Springer / Academic Index", url: "https://scholar.google.com" },
      { name: "Amazon International", url: "https://www.amazon.com" },
      { name: "Institutional Library Request", url: "#newsletter" },
    ],
  },
  {
    id: "international-energy-law-sovereign-contracts",
    title: "International Energy Law & Sovereign Contracts",
    titleBn: "আন্তর্জাতিক জ্বালানি আইন ও সার্বভৌম চুক্তি",
    subtitle: "Jurisprudence of Concessions, Cross-Border Grids & Climate Arbitration",
    subtitleBn: "জ্বালানি কনসেশন, আন্তঃসীমান্ত গ্রিড ও জলবায়ু সালিশি আইনের ভাষ্য",
    year: "2024",
    edition: "Practitioner & Postgraduate Legal Treatise",
    publisher: "Lex Energetica Publishing",
    isbn: "978-984-9912-33-3",
    pages: 416,
    category: "International Law",
    categoryBn: "আন্তর্জাতিক আইন",
    coverTheme: {
      bg: "linear-gradient(155deg, #1E182B 0%, #110F21 65%, #090814 100%)",
      spine: "#0A0814",
      accent: "#D4AF61",
      text: "#FAF8F3",
      emblem: "law",
    },
    synopsis:
      "Combines courtroom advocacy with international treaty scholarship to demystify Production Sharing Contracts (PSCs), Power Purchase Agreements (PPAs), maritime energy boundaries, and investor-state energy arbitration.",
    synopsisBn:
      "আন্তর্জাতিক জ্বালানি চুক্তি (PSC ও PPA), সমুদ্রসীমার জ্বালানি অধিকার এবং আন্তর্জাতিক জ্বালানি সালিশি বিচারের তাত্ত্বিক ও ব্যবহারিক আইনি বিশ্লেষণ।",
    tableOfContents: [
      { chapter: "Ch. 01", title: "Permanent Sovereignty Over Natural Resources in Modern Law", titleBn: "আধুনিক আইনে প্রাকৃতিক সম্পদের ওপর স্থায়ী সার্বভৌমত্ব" },
      { chapter: "Ch. 02", title: "Anatomy of Production Sharing & Power Purchase Agreements", titleBn: "উৎপাদন বণ্টন ও বিদ্যুৎ ক্রয় চুক্তির (PPA) গঠন" },
      { chapter: "Ch. 03", title: "Stabilization Clauses, Force Majeure & Renegotiation Doctrine", titleBn: "স্থিতিশীলতা ধারা, ফোর্স ম্যাজিউর ও পুনঃআলোচনা নীতি" },
      { chapter: "Ch. 04", title: "Cross-Border Pipelines, Offshore Wind & UNCLOS Interfaces", titleBn: "আন্তঃসীমান্ত পাইপলাইন ও সমুদ্র আইন (UNCLOS)" },
      { chapter: "Ch. 05", title: "Clean Energy Arbitration & Climate Treaty Harmonization", titleBn: "ক্লিন এনার্জি সালিশি ও জলবায়ু চুক্তির সমন্বয়" },
    ],
    sampleExcerpt:
      "An inequitable energy contract signed in haste is not merely a commercial error—it becomes a generational fiscal tax imposed upon citizens who were never seated at the negotiating table.",
    platforms: [
      { name: "Oxford / Legal Catalog", url: "https://scholar.google.com" },
      { name: "Amazon International", url: "https://www.amazon.com" },
      { name: "Institutional Library Request", url: "#newsletter" },
    ],
  },
];

export const forthcomingWorks: ForthcomingWork[] = [
  {
    id: "principia-energetica-book",
    title: "Principia Energetica: Laws of the Post-Carbon Century",
    titleBn: "প্রিন্সিপিয়া এনার্জেটিকা: কার্বন-পরবর্তী শতাব্দীর সূত্রাবলি",
    subtitle: "A Synthesis of Thermodynamics, Sovereign Law, and Human Flourishing",
    subtitleBn: "তাপগতিবিদ্যা, সার্বভৌম আইন ও মানবিক বিকাশের একীভূত গ্রন্থ",
    expectedRelease: "Autumn 2027",
    progress: 82,
    stage: "Final Manuscript Revision",
    stageBn: "চূড়ান্ত পাণ্ডুলিপি সম্পাদনা",
    description:
      "The definitive book-length exposition of Dr. Russell's flagship civilizational framework—expanding the mathematical, economic, and juridical principles governing humanity's exit from the fossil era.",
    descriptionBn:
      "ড. রাসেলের ফ্ল্যাগশিপ তত্ত্বের পূর্ণাঙ্গ গ্রন্থরূপ—যেখানে জীবাশ্ম জ্বালানি-পরবর্তী মানবসভ্যতার বৈজ্ঞানিক, অর্থনৈতিক ও আইনি ভিত্তি বিশদভাবে আলোচিত হয়েছে।",
  },
  {
    id: "the-proton-paradigm-book",
    title: "The Proton Paradigm: Hydrogen Plasma & Molecular Energy",
    titleBn: "দ্য প্রোটন প্যারাডাইম: হাইড্রোজেন প্লাজমা ও আণবিক শক্তি",
    subtitle: "Engineering and Policy Architecture for the Hydrogen Age",
    subtitleBn: "হাইড্রোজেন যুগের প্রকৌশল ও নীতিনির্ধারণী কাঠামো",
    expectedRelease: "Spring 2027",
    progress: 68,
    stage: "Technical Peer Review",
    stageBn: "কারিগরি পিয়ার রিভিউ পর্যায়",
    description:
      "Bridges plasma electrochemistry, materials science, and international maritime safety law to chart the practical deployment of green hydrogen across Asian and global heavy industry.",
    descriptionBn:
      "প্লাজমা ইলেকট্রোকেমিস্ট্রি, ম্যাটেরিয়ালস সায়েন্স এবং আন্তর্জাতিক সমুদ্র আইনের সমন্বয়ে এশিয়া ও বিশ্বের ভারী শিল্পে গ্রিন হাইড্রোজেন প্রয়োগের পূর্ণাঙ্গ রোডম্যাপ।",
  },
  {
    id: "reason-and-mystic-lamp",
    title: "The Jurist and the Mystic Lamp",
    titleBn: "যুক্তি, আইন ও মরমি প্রদীপ",
    subtitle: "Selected Essays on Philosophy, Psychology, Sufism & Satire",
    subtitleBn: "দর্শন, মনস্তত্ত্ব, সুফিবাদ ও সমাজ-বিশ্লেষণধর্মী নির্বাচিত প্রবন্ধ",
    expectedRelease: "Winter 2027",
    progress: 54,
    stage: "Bilingual Editorial Assembly",
    stageBn: "দ্বিভাষিক সংকলন প্রস্তুতি",
    description:
      "A dual-language literary collection uniting Dr. Russell's essays on Ibn Sina, Rumi, Tagore, modern psychological alienation, and incisive sociological satire.",
    descriptionBn:
      "ইবনে সিনা, রুমি, রবীন্দ্রনাথ, আধুনিক মানুষের মনস্তাত্ত্বিক নিঃসঙ্গতা এবং তীক্ষ্ণ সমাজতাত্ত্বিক রম্যরচনার এক দ্বিভাষিক সাহিত্য সংকলন।",
  },
];
