import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://zinom-energies.experttrail32.chatgpt.site"),
  title: "Zinom Energies Ltd | Integrated Energy & Logistics in Nigeria",
  description:
    "Discover Zinom Energies Ltd, an integrated Nigerian energy and logistics company providing petroleum haulage, retail fuel supply, LPG and CNG infrastructure, and energy consulting.",
  openGraph: {
    type: "website",
    locale: "en_NG",
    title: "Zinom Energies Ltd | Powering Progress",
    description:
      "Integrated energy transportation, retail, gas infrastructure and advisory for Nigeria.",
    siteName: "Zinom Energies Ltd",
    images: [{ url: "/images/zinom-hero-logistics.png", width: 1792, height: 1024, alt: "Energy logistics trucks moving through an industrial corridor at dusk" }],
  },
  icons: {
    icon: "/zinom-logo.svg",
    shortcut: "/zinom-logo.svg",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#080b09",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${manrope.className} antialiased`}>{children}</body>
    </html>
  );
}
