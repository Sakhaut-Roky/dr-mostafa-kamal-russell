import type { Essay } from "@/data/essays";
import { publishedBooks } from "@/data/books";

export const SITE_URL = "https://www.mostafakamalrussell.com";
export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const ORG_ID = `${SITE_URL}/#research-centre`;

export interface FaqEntry {
  id: string;
  question: string;
  questionBn: string;
  answer: string;
  answerBn: string;
}

export const HOMEPAGE_FAQ_ITEMS: FaqEntry[] = [
  {
    id: "who-is-dr-russell",
    question: "Who is Dr. Engineer Advocate Mohammad Mostafa Kamal Russell?",
    questionBn: "ড. প্রকৌশলী অ্যাডভোকেট মোহাম্মদ মোস্তফা কামাল রাসেল কে?",
    answer:
      "Dr. Engineer Advocate Mohammad Mostafa Kamal Russell (also known as Mostafa Kamal Russell or Dr. M. K. Russell) is an Energy Scientist, International Energy Law Specialist, Policymaker, and Author. He is the Founder, Managing Director, and Principal Investigator of the Power–Energy International Research Centre (Singapore & UAE / Bangladesh), Chief Executive Editor of The Global Polymath, and publisher under The Russell Civilizations Review.",
    answerBn:
      "ড. প্রকৌশলী অ্যাডভোকেট মোহাম্মদ মোস্তফা কামাল রাসেল একজন আন্তর্জাতিক খ্যাতিসম্পন্ন জ্বালানি বিজ্ঞানী, আন্তর্জাতিক জ্বালানি আইন বিশেষজ্ঞ, নীতিনির্ধারক এবং লেখক। তিনি পাওয়ার–এনার্জি ইন্টারন্যাশনাল রিসার্চ সেন্টার (সিঙ্গাপুর ও ইউএই / বাংলাদেশ)-এর প্রতিষ্ঠাতা, ব্যবস্থাপনা পরিচালক ও প্রধান গবেষক, দ্য গ্লোবাল পলিম্যাথ-এর প্রধান নির্বাহী সম্পাদক এবং দ্য রাসেল সিভিলাইজেশনস রিভিউ-এর প্রকাশক।",
  },
  {
    id: "academic-legal-credentials",
    question:
      "What are Dr. Mohammad Mostafa Kamal Russell's academic degrees and legal credentials?",
    questionBn: "ড. মোহাম্মদ মোস্তফা কামাল রাসেলের শিক্ষাগত ও আইনগত যোগ্যতা কী?",
    answer:
      "Dr. Russell earned his B.Sc. and M.Sc. in Petroleum and Mining Engineering from Bangladesh University of Engineering and Technology (BUET), a Ph.D. in Energy and Georesource Systems and a Postdoctoral Research Fellowship at the National University of Singapore (NUS), a Ph.D. and D.Sc. in Petroleum, Mining and Mineral Resources Engineering from Stanford University, and an LL.B. and LL.M. in International Energy Law from University College London (UCL).",
    answerBn:
      "তিনি বাংলাদেশ প্রকৌশল বিশ্ববিদ্যালয় (বুয়েট) থেকে পেট্রোলিয়াম ও মাইনিং ইঞ্জিনিয়ারিংয়ে বি.এসসি. ও এম.এসসি., ন্যাশনাল ইউনিভার্সিটি অব সিঙ্গাপুর (NUS) থেকে এনার্জি অ্যান্ড জিওরিসোর্স সিস্টেমসে পিএইচডি ও পোস্টডক্টরাল ফেলোশিপ, স্ট্যানফোর্ড বিশ্ববিদ্যালয় থেকে পেট্রোলিয়াম, মাইনিং ও মিনারেল রিসোর্সেস ইঞ্জিনিয়ারিংয়ে পিএইচডি ও ডি.এসসি., এবং ইউনিভার্সিটি কলেজ লন্ডন (UCL) থেকে আন্তর্জাতিক জ্বালানি আইনে এলএল.বি. ও এলএল.এম. ডিগ্রি অর্জন করেন।",
  },
  {
    id: "hydrogen-research-focus",
    question:
      "What is Dr. Russell's flagship research on Green Hydrogen, Pink Hydrogen, and Zero-Carbon Energy?",
    questionBn: "গ্রিন হাইড্রোজেন, পিংক হাইড্রোজেন ও জিরো-কার্বন জ্বালানিতে তাঁর প্রধান গবেষণা কী?",
    answer:
      "His flagship research platform spans dual hydrogen pathways—renewable Green Hydrogen (solar, offshore wind, coastal electrolysis, and 200 MW Rupsha utility-scale concepts) and nuclear-coupled baseload Pink Hydrogen (Small Modular Reactors and High-Temperature Steam Electrolysis)—alongside Hydrogen Plasma Cell Power Generation, Griffiths Rotating Electromagnetic Nozzle (REMN) and H₂EM propulsion architectures, Sovereign Ammonia (NH₃) energy systems, and the Principia Energetica thermodynamic framework.",
    answerBn:
      "তাঁর গবেষণার মূল ক্ষেত্র হলো নবায়নযোগ্য গ্রিন হাইড্রোজেন (সৌর, বায়ু ও উপকূলীয় ইলেকট্রোলাইসিস এবং ২০০ মেগাওয়াট রূপসা প্ল্যান্ট মডেল) এবং পারমাণবিক-সংযুক্ত বেসলোড পিংক হাইড্রোজেন (SMR ও হাই-টেম্পারেচার স্টিম ইলেকট্রোলাইসিস), হাইড্রোজেন প্লাজমা সেল পাওয়ার জেনারেশন, REMN–H₂EM ইলেকট্রোম্যাগনেটিক প্রপালশন, সার্বভৌম অ্যামোনিয়া (NH₃) এবং প্রিন্সিপিয়া এনার্জেটিকা কাঠামো।",
  },
  {
    id: "books-and-whitepapers",
    question: "Which books and policy whitepapers has Dr. Mohammad Mostafa Kamal Russell written?",
    questionBn: "ড. মোহাম্মদ মোস্তফা কামাল রাসেলের উল্লেখযোগ্য বই ও নীতিপত্রগুলো কী কী?",
    answer:
      "His published monographs include Carbon Economy of Bangladesh (2025), Natural Resources and Human Civilization (2024), Advanced Mineral Processing and Metallurgy (2023), and International Energy Law and Sovereign Resource Governance. His downloadable policy whitepapers cover National Green Hydrogen Architecture (WP-2026-01), Sovereign Carbon Pricing & CBAM Strategy (WP-2026-02), Post-Carbon Investment Treaty Reform (WP-2026-03), and Nuclear-Coupled Pink Hydrogen Baseload Policy (WP-2026-05).",
    answerBn:
      "তাঁর প্রকাশিত গ্রন্থগুলোর মধ্যে রয়েছে কার্বন ইকোনমি অব বাংলাদেশ (২০২৫), প্রাকৃতিক সম্পদ ও মানবসভ্যতা (২০২৪), অ্যাডভান্সড মিনারেল প্রসেসিং অ্যান্ড মেটালার্জি (২০২৩) এবং ইন্টারন্যাশনাল এনার্জি ল। পাশাপাশি গ্রিন ও পিংক হাইড্রোজেন, কার্বন প্রাইসিং (CBAM) ও আন্তর্জাতিক জ্বালানি চুক্তি সংস্কারের ওপর ডাউনলোডযোগ্য পলিসি হোয়াইটপেপার রয়েছে।",
  },
  {
    id: "global-advisory-and-keynotes",
    question:
      "What international advisory roles and keynote appearances is Dr. Russell known for?",
    questionBn: "আন্তর্জাতিক পরামর্শক ভূমিকা ও বৈশ্বিক সম্মেলনে তাঁর অংশগ্রহণ কেমন?",
    answer:
      "A practising Advocate in international energy law, petroleum contracts, and mining regulation, Dr. Russell has held consultancy leadership roles with British Petroleum (London), Shell, Aramco (Saudi Arabia), and ADNOC (Dubai). He is featured as an Official Keynote Speaker at GFCLIMATE2027 (2nd Global Forum on Earth Science, Climate Change & Sustainability, Zurich, Switzerland, June 24–25, 2027, organized by VidKnox Group).",
    answerBn:
      "আন্তর্জাতিক জ্বালানি ও খনিজ আইনের একজন প্র্যাকটিসিং অ্যাডভোকেট হিসেবে তিনি ব্রিটিশ পেট্রোলিয়াম (লন্ডন), শেল, আরামকো (সৌদি আরব) এবং অ্যাডনক (দুবাই)-এর সাথে পরামর্শক নেতৃত্বে কাজ করেছেন। এছাড়া তিনি জুরিখ, সুইজারল্যান্ডে অনুষ্ঠিতব্য GFCLIMATE2027 (২৪–২৫ জুন ২০২৭, VidKnox Group)-এর অফিশিয়াল কিনোট স্পিকার।",
  },
];

export function buildGlobalGraphSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": PERSON_ID,
        name: "Dr. Engineer Advocate Mohammad Mostafa Kamal Russell",
        alternateName: [
          "Dr. Mohammad Mostafa Kamal Russell",
          "Mostafa Kamal Russell",
          "Mohammad Mostafa Kamal Russell",
          "Dr. M. K. Russell",
          "ড. প্রকৌশলী অ্যাডভোকেট মোহাম্মদ মোস্তফা কামাল রাসেল",
          "ড. মোহাম্মদ মোস্তফা কামাল রাসেল",
          "মোস্তফা কামাল রাসেল",
        ],
        honorificPrefix: "Dr. Engineer Advocate",
        givenName: "Mohammad Mostafa Kamal",
        familyName: "Russell",
        url: SITE_URL,
        mainEntityOfPage: SITE_URL,
        image: {
          "@type": "ImageObject",
          url: `${SITE_URL}/images/russell/hero-portrait.jpg`,
          width: 1024,
          height: 1280,
          caption:
            "Dr. Engineer Advocate Mohammad Mostafa Kamal Russell — Official Executive Portrait",
        },
        jobTitle:
          "Energy Scientist, International Energy Law Specialist, Policymaker & Author",
        description:
          "Zero-Carbon and Hydrogen Power Energy Specialist, International Energy Law Advocate, Policymaker, Author, and Founder & Principal Investigator of the Power–Energy International Research Centre (Singapore & UAE / Bangladesh).",
        nationality: {
          "@type": "Country",
          name: "Bangladesh",
        },
        worksFor: { "@id": ORG_ID },
        affiliation: [
          { "@id": ORG_ID },
          {
            "@type": "Organization",
            name: "The Global Polymath",
          },
          {
            "@type": "Organization",
            name: "The Russell Civilizations Review",
          },
        ],
        alumniOf: [
          {
            "@type": "CollegeOrUniversity",
            name: "Bangladesh University of Engineering and Technology (BUET)",
          },
          {
            "@type": "CollegeOrUniversity",
            name: "National University of Singapore (NUS)",
          },
          {
            "@type": "CollegeOrUniversity",
            name: "Stanford University",
          },
          {
            "@type": "CollegeOrUniversity",
            name: "University College London (UCL)",
          },
        ],
        hasCredential: [
          {
            "@type": "EducationalOccupationalCredential",
            credentialCategory: "degree",
            name: "B.Sc. & M.Sc. in Petroleum and Mining Engineering (BUET)",
          },
          {
            "@type": "EducationalOccupationalCredential",
            credentialCategory: "degree",
            name: "Ph.D. & Postdoctoral Research Fellowship in Energy and Georesources (NUS)",
          },
          {
            "@type": "EducationalOccupationalCredential",
            credentialCategory: "degree",
            name: "Ph.D. & D.Sc. in Petroleum, Mining and Mineral Resources Engineering (Stanford University)",
          },
          {
            "@type": "EducationalOccupationalCredential",
            credentialCategory: "degree",
            name: "LL.B. & LL.M. in International Energy Law (University College London)",
          },
        ],
        knowsAbout: [
          "Green Hydrogen",
          "Pink Hydrogen",
          "Hydrogen Plasma Cell Power Generation",
          "REMN–H₂EM Electromagnetic Propulsion",
          "Sovereign Ammonia (NH₃) Energy Systems",
          "Principia Energetica",
          "International Energy Law",
          "Petroleum Contracts & Mining Law",
          "Carbon Economy & EU CBAM",
          "Zero-Carbon Infrastructure",
          "Nanomaterials & Metallurgy",
          "Philosophy & Sufism",
          "Bengali Literature & Sociological Satire",
        ],
        knowsLanguage: ["English", "Bengali"],
        sameAs: [
          SITE_URL,
          "https://vidknoxgroup.com/gfclimate/speakers?category=Keynote+Speaker",
        ],
      },
      {
        "@type": "ResearchOrganization",
        "@id": ORG_ID,
        name: "Power–Energy International Research Centre",
        alternateName: "Power Energy International Center",
        url: SITE_URL,
        founder: { "@id": PERSON_ID },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Dhaka",
          addressRegion: "Dhaka Division",
          addressCountry: "BD",
        },
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "research, keynote and advisory inquiries",
            email: "office@mostafakamalrussell.com",
            url: `${SITE_URL}/contact`,
            availableLanguage: ["English", "Bengali"],
          },
        ],
        areaServed: ["Bangladesh", "Singapore", "United Arab Emirates", "Global"],
        knowsAbout: [
          "Green Hydrogen",
          "Pink Hydrogen",
          "Hydrogen Plasma Cells",
          "Sovereign Ammonia",
          "Zero-Carbon Energy Transitions",
        ],
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: SITE_URL,
        name: "Dr. Engineer Advocate Mohammad Mostafa Kamal Russell — Official Platform",
        alternateName: "Mostafa Kamal Russell Official Website",
        description:
          "Official intellectual platform, Green & Pink Hydrogen research archive, international energy law policy whitepapers, bilingual essays, and published books of Dr. Engineer Advocate Mohammad Mostafa Kamal Russell.",
        inLanguage: ["en", "bn"],
        publisher: { "@id": PERSON_ID },
        author: { "@id": PERSON_ID },
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${SITE_URL}/topics?q={search_term_string}`,
          },
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/#profilepage`,
        url: SITE_URL,
        name: "Dr. Engineer Advocate Mohammad Mostafa Kamal Russell — Official Profile & Archive",
        isPartOf: { "@id": WEBSITE_ID },
        mainEntity: { "@id": PERSON_ID },
        about: { "@id": PERSON_ID },
        dateModified: "2026-12-07",
      },
      {
        "@type": "Event",
        "@id": `${SITE_URL}/#gfclimate2027`,
        name: "GFCLIMATE2027 — 2nd Global Forum on Earth Science, Climate Change & Sustainability",
        description:
          "Official Keynote Address by Dr. Mohammad Mostafa Kamal Russell: Integrating Green Hydrogen, Hydrogen Plasma Cell Power Generation and REMN–H₂EM Electromagnetic Architectures: A Sovereign Ammonia Framework for Zero-Carbon Energy Systems.",
        startDate: "2027-06-24",
        endDate: "2027-06-25",
        eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
        eventStatus: "https://schema.org/EventScheduled",
        location: {
          "@type": "Place",
          name: "Opfikon, Zurich",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Thurgauerstrasse 116",
            addressLocality: "Opfikon, Zurich",
            postalCode: "8152",
            addressCountry: "CH",
          },
        },
        organizer: {
          "@type": "Organization",
          name: "VidKnox Group",
          url: "https://vidknoxgroup.com/gfclimate",
        },
        performer: { "@id": PERSON_ID },
        url: "https://vidknoxgroup.com/gfclimate/speakers?category=Keynote+Speaker",
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: HOMEPAGE_FAQ_ITEMS.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };
}

export function buildBreadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.path.startsWith("http") ? item.path : `${SITE_URL}${item.path}`,
    })),
  };
}

export function buildEssaySchema(essay: Essay) {
  const url = `${SITE_URL}/essays/${essay.slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ScholarlyArticle",
        "@id": `${url}#article`,
        headline: essay.title,
        alternativeHeadline: essay.titleBn,
        description: essay.excerpt,
        abstract: essay.excerpt,
        image: essay.coverImage.startsWith("http")
          ? essay.coverImage
          : `${SITE_URL}${essay.coverImage}`,
        url,
        mainEntityOfPage: url,
        datePublished: essay.publishedDate,
        dateModified: essay.publishedDate,
        inLanguage: ["en", "bn"],
        articleSection: essay.category,
        keywords: essay.tags.join(", "),
        author: { "@id": PERSON_ID },
        publisher: { "@id": PERSON_ID },
        isPartOf: { "@id": WEBSITE_ID },
      },
      buildBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Essays", path: "/essays" },
        { name: essay.title, path: `/essays/${essay.slug}` },
      ]),
    ],
  };
}

export function buildBooksPageSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ItemList",
        name: "Published Books & Academic Monographs by Dr. Mohammad Mostafa Kamal Russell",
        itemListElement: publishedBooks.map((book, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          item: {
            "@type": "Book",
            "@id": `${SITE_URL}/books#${book.id}`,
            name: book.title,
            alternateName: book.titleBn,
            description: book.synopsis,
            isbn: book.isbn,
            numberOfPages: book.pages,
            datePublished: book.year,
            bookEdition: book.edition,
            inLanguage: ["en", "bn"],
            genre: book.category,
            author: { "@id": PERSON_ID },
            publisher: {
              "@type": "Organization",
              name: book.publisher,
            },
            url: `${SITE_URL}/books#${book.id}`,
          },
        })),
      },
      buildBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Books & Monographs", path: "/books" },
      ]),
    ],
  };
}
