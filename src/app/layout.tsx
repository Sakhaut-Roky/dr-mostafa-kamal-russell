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
import { SITE_URL, buildGlobalGraphSchema } from "@/lib/seoSchema";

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
    "Official website of Dr. Engineer Advocate Mohammad Mostafa Kamal Russell (Mostafa Kamal Russell) — Energy Scientist (BUET, NUS, Stanford), International Energy Law Specialist (UCL), Founder of Power–Energy International Research Centre, Green & Pink Hydrogen Pioneer, Keynote Speaker at GFCLIMATE2027 Zurich, and Author.",
  keywords: [
    "Dr. Mohammad Mostafa Kamal Russell",
    "Dr. Engineer Advocate Mohammad Mostafa Kamal Russell",
    "Mostafa Kamal Russell",
    "Mohammad Mostafa Kamal Russell",
    "Dr. M. K. Russell",
    "ড. প্রকৌশলী অ্যাডভোকেট মোহাম্মদ মোস্তফা কামাল রাসেল",
    "ড. মোহাম্মদ মোস্তফা কামাল রাসেল",
    "মোস্তফা কামাল রাসেল",
    "Power Energy International Research Centre",
    "Green Hydrogen",
    "Pink Hydrogen",
    "Hydrogen Plasma Cell",
    "REMN H2EM",
    "Sovereign Ammonia",
    "International Energy Law",
    "Principia Energetica",
    "GFCLIMATE2027 Keynote Speaker",
    "Carbon Economy of Bangladesh",
    "The Global Polymath",
    "The Russell Civilizations Review",
  ],
  authors: [
    {
      name: "Dr. Engineer Advocate Mohammad Mostafa Kamal Russell",
      url: SITE_URL,
    },
  ],
  creator: "Dr. Engineer Advocate Mohammad Mostafa Kamal Russell",
  publisher: "Dr. Engineer Advocate Mohammad Mostafa Kamal Russell",
  category: "Energy Science, International Energy Law, Policy & Literature",
  alternates: {
    canonical: "/",
    types: {
      "application/rss+xml": `${SITE_URL}/feed.xml`,
    },
  },
  openGraph: {
    type: "profile",
    locale: "en_US",
    alternateLocale: ["bn_BD"],
    url: SITE_URL,
    siteName: "Dr. Mohammad Mostafa Kamal Russell",
    firstName: "Mohammad Mostafa Kamal",
    lastName: "Russell",
    username: "mostafakamalrussell",
    title:
      "Dr. Engineer Advocate Mohammad Mostafa Kamal Russell — Official Platform, Research & Publications",
    description:
      "Official intellectual platform, Green & Pink Hydrogen research archive, international energy law policy whitepapers, bilingual essays, published monographs, and GFCLIMATE2027 Zurich Keynote profile.",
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
      "Energy Scientist (BUET, NUS, Stanford), International Energy Law Specialist (UCL), Green & Pink Hydrogen Pioneer, Keynote Speaker (GFCLIMATE2027 Zurich) & Author.",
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

const STRUCTURED_DATA = buildGlobalGraphSchema();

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
      <head>
        <link
          rel="alternate"
          type="text/markdown"
          href={`${SITE_URL}/llms.txt`}
          title="Dr. Mohammad Mostafa Kamal Russell — AI & Citation Profile (llms.txt)"
        />
      </head>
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
