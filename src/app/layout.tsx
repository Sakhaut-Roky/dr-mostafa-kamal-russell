import type { Metadata, Viewport } from "next";
import {
  Cormorant_Garamond,
  Newsreader,
  Plus_Jakarta_Sans,
  Noto_Serif_Bengali,
} from "next/font/google";
import "./globals.css";
import { SiteProvider } from "@/context/SiteContext";
import { CmsProvider } from "@/context/CmsContext";
import { EssaysProvider } from "@/context/EssaysContext";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SearchModal } from "@/components/SearchModal";
import { ScrollToTopButton } from "@/components/ScrollToTopButton";
import { KeynoteAnnouncementPopup } from "@/components/KeynoteAnnouncementPopup";

const SITE_URL = "https://www.mostafakamalrussell.com";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const notoBengali = Noto_Serif_Bengali({
  subsets: ["bengali"],
  weight: ["400", "600", "700"],
  variable: "--font-noto-bengali",
  display: "swap",
  preload: false,
});

export const viewport: Viewport = {
  themeColor: "#071324",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Dr. Engineer Advocate Mohammad Mostafa Kamal Russell — Energy Scientist, International Energy Law Specialist, Policymaker & Author",
    template: "%s | Dr. Mohammad Mostafa Kamal Russell",
  },
  description:
    "The official intellectual platform, Green & Pink Hydrogen research archive, international energy law whitepapers, bilingual evergreen essays, published books, and global engagements of Dr. Engineer Advocate Mohammad Mostafa Kamal Russell.",
  keywords: [
    "Dr. Mohammad Mostafa Kamal Russell",
    "Mostafa Kamal Russell",
    "Green Hydrogen",
    "Pink Hydrogen",
    "International Energy Law",
    "Principia Energetica",
    "Energy Scientist Bangladesh",
    "Post-Fossil Civilization",
    "Carbon Economy",
    "Sufism and Philosophy",
  ],
  authors: [{ name: "Dr. Engineer Advocate Mohammad Mostafa Kamal Russell", url: SITE_URL }],
  creator: "Dr. Engineer Advocate Mohammad Mostafa Kamal Russell",
  publisher: "DEV SOLUTIONS BD",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["bn_BD"],
    url: SITE_URL,
    siteName: "Dr. Engineer Advocate Mohammad Mostafa Kamal Russell",
    title:
      "Dr. Engineer Advocate Mohammad Mostafa Kamal Russell — Energy Scientist, International Energy Law Specialist & Author",
    description:
      "Official intellectual platform, Green & Pink Hydrogen research frameworks, downloadable policy whitepapers, bilingual essays, and published books.",
    images: [
      {
        url: "/images/russell/hero-portrait.jpg",
        width: 1024,
        height: 1280,
        alt: "Dr. Engineer Advocate Mohammad Mostafa Kamal Russell — Official Executive Portrait",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dr. Engineer Advocate Mohammad Mostafa Kamal Russell",
    description:
      "Energy Scientist, International Energy Law Specialist, Policymaker & Author — Green & Pink Hydrogen, Law, Philosophy & Literature.",
    images: ["/images/russell/hero-portrait.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Dr. Engineer Advocate Mohammad Mostafa Kamal Russell",
      alternateName: [
        "Mostafa Kamal Russell",
        "ড. প্রকৌশলী অ্যাডভোকেট মোহাম্মদ মোস্তফা কামাল রাসেল",
      ],
      url: SITE_URL,
      image: `${SITE_URL}/images/russell/hero-portrait.jpg`,
      jobTitle:
        "Energy Scientist, International Energy Law Specialist, Policymaker & Author",
      knowsAbout: [
        "Green Hydrogen",
        "Pink Hydrogen",
        "International Energy Law",
        "Carbon Economy",
        "Nanomaterials & Metallurgy",
        "Philosophy & Sufism",
        "Bengali Literature",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Dr. Engineer Advocate Mohammad Mostafa Kamal Russell",
      inLanguage: ["en", "bn"],
      publisher: { "@id": `${SITE_URL}/#person` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${newsreader.variable} ${jakarta.variable} ${notoBengali.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream text-navy-deep selection:bg-gold-sovereign/25">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
        />
        <SiteProvider>
          <CmsProvider>
            <EssaysProvider>
              <SiteHeader />
              <SearchModal />
              <main className="flex-1">{children}</main>
              <SiteFooter />
              <ScrollToTopButton />
              <KeynoteAnnouncementPopup />
            </EssaysProvider>
          </CmsProvider>
        </SiteProvider>
      </body>
    </html>
  );
}
