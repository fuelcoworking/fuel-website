import type { Metadata } from "next";
import "./globals.css";
import { LocalBusinessJsonLd, WebsiteJsonLd } from "@/components/JsonLd";
import { BUSINESS, SITE_URL } from "@/lib/site-config";

const defaultTitle = "Coworking Space in Downtown Spokane for Startups | FUEL Coworking";
const defaultDescription =
  "FUEL is a community-first coworking space in downtown Spokane, WA for startups, founders and entrepreneurs. Hot desks from $100/mo, dedicated desks, private offices and events. Try a free day.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: defaultTitle,
    template: "%s | FUEL Coworking Spokane",
  },
  description: defaultDescription,
  applicationName: BUSINESS.name,
  keywords: [
    "coworking Spokane",
    "coworking space Spokane",
    "downtown Spokane coworking",
    "startup office space Spokane",
    "private office Spokane",
    "hot desk Spokane",
    "shared office Spokane",
    "entrepreneurs Spokane",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: BUSINESS.name,
    locale: "en_US",
    url: "/",
    title: defaultTitle,
    description: defaultDescription,
    images: [{ url: "/images/hero.jpg", alt: "FUEL coworking open-plan workspace in downtown Spokane" }],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
    images: ["/images/hero.jpg"],
  },
  robots: { index: true, follow: true },
  verification: { google: "tBZCHkSgp3Tf5Jkntyroak1Y4o7d3RjFXeHz__BSqlg" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="font-body bg-cream text-dark antialiased">
        <LocalBusinessJsonLd />
        <WebsiteJsonLd />
        {children}
      </body>
    </html>
  );
}
