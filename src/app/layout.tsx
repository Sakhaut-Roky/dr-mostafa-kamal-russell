import type { Metadata } from "next";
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

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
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
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-bengali",
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "Dr. Engineer Advocate Mohammad Mostafa Kamal Russell — Energy Scientist, International Energy Law Specialist, Policymaker & Author",
  description:
    "The official intellectual platform, flagship research archive, policy whitepapers, evergreen essays, books, and global engagements of Dr. Engineer Advocate Mohammad Mostafa Kamal Russell.",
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
        <SiteProvider>
          <CmsProvider>
            <EssaysProvider>
              <SiteHeader />
              <SearchModal />
              <main className="flex-1">{children}</main>
              <SiteFooter />
              <ScrollToTopButton />
            </EssaysProvider>
          </CmsProvider>
        </SiteProvider>
      </body>
    </html>
  );
}
