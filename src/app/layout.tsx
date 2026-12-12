import type { Metadata, Viewport } from "next";
import { Anton, Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { LanguageProvider } from "@/components/language-provider";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { resolveSiteUrl } from "@/lib/site-url";
import "./globals.css";

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "600"],
  style: ["italic"],
  variable: "--font-cormorant",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a0a0a",
};

export const metadata: Metadata = {
  metadataBase: resolveSiteUrl(),
  title: {
    default: "Rifa Zam Zami | Software Developer & Product Builder",
    template: "%s | Rifa Zam Zami",
  },
  description:
    "Portfolio of Rifa Zam Zami (Weinssy), Information Systems student and Software Developer in South Jakarta building web apps, UMKM information systems, and local-first Android tools.",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Rifa Zam Zami | Software Developer & Product Builder",
    description:
      "Selected web applications, UMKM information systems, native Android apps, and developer tools built by Rifa Zam Zami (Weinssy).",
    siteName: "Rifa Zam Zami Portfolio",
    images: [
      {
        url: "/images/footer-laptop.png",
        width: 1280,
        height: 800,
        alt: "Rifa Zam Zami dark editorial developer portfolio preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rifa Zam Zami | Software Developer & Product Builder",
    description:
      "Selected web applications, UMKM information systems, native Android apps, and developer tools built by Rifa Zam Zami.",
    images: ["/images/footer-laptop.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${plusJakarta.variable} ${cormorant.variable}`}
    >
      <body className="min-h-screen bg-[#0a0a0a] text-[#f4f2ee] antialiased">
        <LanguageProvider>
          <div className="flex min-h-screen flex-col">
            <SiteHeader />
            <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
              {children}
            </main>
            <SiteFooter />
          </div>
        </LanguageProvider>
      </body>
    </html>
  );
}
