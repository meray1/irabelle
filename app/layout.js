import "./globals.css";
import { Caveat, Quicksand } from "next/font/google";

const display = Caveat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const body = Quicksand({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

// On Vercel, VERCEL_URL is set automatically to the deployment URL.
// You can override by setting NEXT_PUBLIC_SITE_URL in your env vars
// (e.g. "https://forher.lol") so the OG image resolves correctly.
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: "for hillary",
  description: "Pssst… open me. I have something to ask you.",
  openGraph: {
    title: "A special question for you... 💖",
    description: "Pssst… open me. I have something to ask you.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "A special question for you... 💖",
    description: "Pssst… open me. I have something to ask you.",
  },
  themeColor: "#FFE3EC",
  icons: {
    icon: [
      {
        url: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ctext y='.9em' font-size='90'%3E%F0%9F%92%96%3C/text%3E%3C/svg%3E",
      },
    ],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
