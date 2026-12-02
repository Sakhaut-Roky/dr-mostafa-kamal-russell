export type ReadingDiscipline =
  | "Science & Energy"
  | "Law & Statecraft"
  | "Philosophy & Sufism"
  | "World Literature";

export interface CuratedBook {
  id: string;
  title: string;
  author: string;
  year: string;
  discipline: ReadingDiscipline;
  disciplineBn: string;
  spineColor: string;
  russellReview: string;
  russellReviewBn: string;
  keyQuote: string;
  whyRead: string;
}

export const curatedReadingList: CuratedBook[] = [
  {
    id: "smil-energy-and-civilization",
    title: "Energy and Civilization: A History",
    author: "Vaclav Smil",
    year: "2017",
    discipline: "Science & Energy",
    disciplineBn: "বিজ্ঞান ও জ্বালানি",
    spineColor: "#143054",
    russellReview:
      "The indispensable quantitative corrective to every romantic illusion about energy transitions. Smil reminds engineers and policymakers alike that civilizations are thermodynamic engines—and transitions happen on the timescale of steel, concrete, and grid physics, not press releases.",
    russellReviewBn:
      "জ্বালানি রূপান্তর সম্পর্কে যেকোনো কল্পনাপ্রসূত ধারণার বিপরীতে এটি সবচেয়ে নির্ভরযোগ্য বৈজ্ঞানিক ভিত্তি। স্মিল আমাদের মনে করিয়ে দেন যে সভ্যতা মূলত তাপগতিবিদ্যার ইঞ্জিন—এবং বাস্তব পরিবর্তন ঘটে পদার্থবিজ্ঞান ও অবকাঠামোর নিয়মে।",
    keyQuote: "Energy is the only universal currency: one of its many forms must be transformed to get anything done.",
    whyRead: "Essential grounding in real-world energy density and historical transition rates.",
  },
  {
    id: "ibn-khaldun-muqaddimah",
    title: "The Muqaddimah: An Introduction to History",
    author: "Ibn Khaldun",
    year: "1377",
    discipline: "Law & Statecraft",
    disciplineBn: "আইন ও রাষ্ট্রচিন্তা",
    spineColor: "#233529",
    russellReview:
      "Six centuries before modern sociology and institutional economics, Ibn Khaldun diagnosed why dynasties decay: excessive taxation, luxury detachment, and the erosion of social solidarity (Asabiyyah). Every policymaker drafting a national budget should keep a copy on their desk.",
    russellReviewBn:
      "আধুনিক সমাজবিজ্ঞান ও অর্থনীতির ছয় শতাব্দী আগেই ইবনে খালদুন রাষ্ট্রের উত্থান-পতনের মৌলিক সূত্র—আসাবিয়্যাহ (সামাজিক সংহতি), ন্যায়বিচার ও করনীতির ভারসাম্য—নির্ণয় করেছিলেন। প্রত্যেক নীতিনির্ধারকের অবশ্যপাঠ্য।",
    keyQuote: "Injustice brings about the ruin of civilization.",
    whyRead: "Timeless masterwork on institutional rise, fiscal justice, and civilizational longevity.",
  },
  {
    id: "rumi-masnavi",
    title: "The Masnavi (Selected Books I–VI)",
    author: "Jalal ad-Din Rumi",
    year: "1258–1273",
    discipline: "Philosophy & Sufism",
    disciplineBn: "দর্শন ও সুফিবাদ",
    spineColor: "#4A2525",
    russellReview:
      "In an age obsessed with algorithmic optimization and external velocity, Rumi restores interior spaciousness. His dialectic between intellect (Aql) and transcendent love (Ishq) is not anti-rational; it shows where analytical reason reaches its horizon and wisdom begins.",
    russellReviewBn:
      "অ্যালগরিদম ও যান্ত্রিক গতির এই যুগে রুমি মানুষের অন্তর্জগতের বিশালতা ফিরিয়ে দেন। তাঁর যুক্তি (আকল) ও প্রেমের (ইশক) সংলাপ যুক্তিবিরোধী নয়; বরং তা দেখায় কোথায় বিশ্লেষণী বুদ্ধির সীমা শেষ হয় আর প্রজ্ঞার শুরু।",
    keyQuote: "Sell your cleverness and buy bewilderment; cleverness is mere opinion, bewilderment is intuition.",
    whyRead: "Antidote to technocratic hubris; profound psychology of the human soul.",
  },
  {
    id: "hart-concept-of-law",
    title: "The Concept of Law",
    author: "H. L. A. Hart",
    year: "1961",
    discipline: "Law & Statecraft",
    disciplineBn: "আইন ও রাষ্ট্রচিন্তা",
    spineColor: "#1F2640",
    russellReview:
      "Hart's distinction between primary rules of obligation and secondary rules of recognition remains the cleanest analytical lens for understanding international treaties—especially in energy law, where sovereign consent and enforceability continually test each other.",
    russellReviewBn:
      "আইনের প্রাথমিক ও মাধ্যমিক নিয়মের পার্থক্য নির্ণয়ে হার্টের বিশ্লেষণ আন্তর্জাতিক জ্বালানি চুক্তি ও সার্বভৌমত্বের সীমারেখা বোঝার জন্য আজও সবচেয়ে স্পষ্ট কাঠামো।",
    keyQuote: "Law is not merely the gunman situation writ large; it rests upon an internal point of view.",
    whyRead: "Sharpens legal precision for anyone working with treaties, constitutions, or regulation.",
  },
  {
    id: "tagore-sadhana",
    title: "Sadhana: The Realisation of Life",
    author: "Rabindranath Tagore",
    year: "1913",
    discipline: "Philosophy & Sufism",
    disciplineBn: "দর্শন ও সুফিবাদ",
    spineColor: "#5C421C",
    russellReview:
      "Tagore articulated ecological harmony a century before 'sustainability' became corporate jargon. His distinction between conquering nature and dwelling in kinship with the cosmos speaks directly to the ethical crisis of climate change.",
    russellReviewBn:
      "'সাসটেইনেবিলিটি' শব্দটি প্রচলিত হওয়ার এক শতাব্দী আগেই রবীন্দ্রনাথ প্রকৃতির সাথে মানুষের আত্মীয়তার দর্শন দিয়েছেন। প্রকৃতিকে জয় নয়, বরং মহাবিশ্বের সাথে সামঞ্জস্যে বাঁচার এই বাণী আজকের জলবায়ু সংকটে সবচেয়ে প্রাসঙ্গিক।",
    keyQuote: "Man's history is the history of his journey to the unknown in quest of the realisation of his immortal self.",
    whyRead: "Bridges Eastern contemplative humanism with modern ecological ethics.",
  },
  {
    id: "feynman-physical-law",
    title: "The Character of Physical Law",
    author: "Richard P. Feynman",
    year: "1965",
    discipline: "Science & Energy",
    disciplineBn: "বিজ্ঞান ও জ্বালানি",
    spineColor: "#0F3847",
    russellReview:
      "A masterclass in intellectual honesty. Feynman's insistence that nature cannot be fooled by eloquent rhetoric is the golden rule of both physics and public energy policy.",
    russellReviewBn:
      "বুদ্ধিবৃত্তিক সততার এক অনন্য দলিল। ফাইনম্যানের এই চিরন্তন সত্য—'বাকচাতুর্য দিয়ে প্রকৃতিকে প্রতারিত করা যায় না'—পদার্থবিজ্ঞান ও জাতীয় জ্বালানি নীতি উভয়েরই মূলমন্ত্র।",
    keyQuote: "If it disagrees with experiment, it is wrong. In that simple statement is the key to science.",
    whyRead: "Pure clarity of scientific reasoning stripped of academic pretension.",
  },
  {
    id: "dostoevsky-brothers-karamazov",
    title: "The Brothers Karamazov",
    author: "Fyodor Dostoevsky",
    year: "1880",
    discipline: "World Literature",
    disciplineBn: "বিশ্বসাহিত্য",
    spineColor: "#3B1E2E",
    russellReview:
      "No treatise in clinical psychology probes human freedom, guilt, skepticism, and moral responsibility more deeply than Ivan's Grand Inquisitor. Literature at this altitude is a laboratory of the human conscience.",
    russellReviewBn:
      "মানুষের স্বাধীনতা, সংশয়, অপরাধবোধ ও নৈতিক দায়বদ্ধতার এত গভীর মনস্তাত্ত্বিক অনুসন্ধান বিশ্বসাহিত্যে বিরল। এই মানের সাহিত্য মূলত মানব বিবেকের এক জীবন্ত গবেষণাগার।",
    keyQuote: "Beauty is mysterious as well as terrible. God and the devil are fighting there, and the battlefield is the heart of man.",
    whyRead: "Unmatched psychological depth on ethics, faith, and modern alienation.",
  },
  {
    id: "syed-mujtaba-ali-deshe-bideshe",
    title: "Deshe Bideshe & Chacha Kahini (Collected Essays)",
    author: "Syed Mujtaba Ali",
    year: "1948",
    discipline: "World Literature",
    disciplineBn: "বিশ্বসাহিত্য",
    spineColor: "#3D311E",
    russellReview:
      "Cosmopolitan erudition wearing the lightest possible smile. Mujtaba Ali proves that Bengali prose can carry encyclopedic scholarship, cross-cultural warmth, and razor-sharp satire without ever turning pedantic.",
    russellReviewBn:
      "অগাধ পাণ্ডিত্যকে কীভাবে অনাবিল হাস্যরস ও বিশ্বজনীন উদারতায় রূপ দেওয়া যায়, সৈয়দ মুজতবা আলী তার শ্রেষ্ঠ দৃষ্টান্ত। বাংলা গদ্যে মননশীল রম্যরচনার চিরকালীন আদর্শ।",
    keyQuote: "True cosmopolitanism is loving one's own soil deeply enough to delight in the gardens of the whole world.",
    whyRead: "Mastery of erudite wit, cultural empathy, and razor-sharp Bengali literary satire.",
  },
];
