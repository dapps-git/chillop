import type { Metadata, Viewport } from "next";
import { Poppins, Playfair_Display } from "next/font/google";
import "./globals.css";
import { business } from "@/lib/data";

const body = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
});
const display = Playfair_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-display-face",
});

export const metadata: Metadata = {
  title: `${business.name} | ${business.location}`,
  description: `Menu, WhatsApp, call, directions and Instagram for ${business.name}, ${business.location}. Fresh juices, shakes, mojitos, burgers, wraps and more.`,
  icons: { icon: "/chillop-logo.png" },
  openGraph: {
    title: `${business.name} | ${business.location}`,
    description: "Fresh juices, shakes, mojitos, burgers, wraps and desserts at Bekal Fort.",
    images: ["/chillop-logo.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0b3d22",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${body.variable} ${display.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
