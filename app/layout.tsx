import type { Metadata, Viewport } from "next";
import { Inter, Onest } from "next/font/google";
import { site } from "@/content/site";
import "./globals.css";

const onest = Onest({
  variable: "--font-onest",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.titleSuffix,
    template: `%s | ${site.titleSuffix}`,
  },
  description: site.description,
  applicationName: site.name,
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: site.legalName,
  },
};

export const viewport: Viewport = {
  // TODO(02): match the final Ivory value.
  themeColor: "#faf7f0",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${onest.variable} ${inter.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <a href="#content" className="skip-link">
          Skip to content
        </a>
        {/* Step 2: <SiteNav /> */}
        <main id="content" className="flex-1">
          {children}
        </main>
        {/* Step 2: <SiteFooter /> and <ChatPill /> */}
      </body>
    </html>
  );
}
