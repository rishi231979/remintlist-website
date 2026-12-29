import type { Metadata } from "next";
import "@fontsource/barlow-condensed/600.css";
import "@fontsource/barlow-condensed/700.css";
import "@fontsource/instrument-sans/400.css";
import "@fontsource/instrument-sans/500.css";
import "@fontsource/instrument-sans/600.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Cursor from "@/components/Cursor";
import PostHogInit from "@/components/PostHogInit";
import { site } from "@/lib/siteConfig";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Remintlist: qualified leads, closed deals", template: "%s | Remintlist" },
  description:
    "Remintlist is a sales and lead generation partner for B2B companies. Pay per lead, per closed deal, or on a monthly retainer.",
  icons: { icon: "/logo.png", apple: "/logo.png" },
  openGraph: {
    title: "Remintlist: qualified leads, closed deals",
    description: "A sales and lead generation partner for B2B companies.",
    url: site.url,
    siteName: "Remintlist",
    type: "website",
    images: ["/banner.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <PostHogInit />
        <Cursor />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
