import { IBM_Plex_Sans, Zilla_Slab } from "next/font/google";
import "./globals.css";

const plex = IBM_Plex_Sans({ subsets: ["latin"], variable: "--font-plex", display: "swap" });
const zilla = Zilla_Slab({ subsets: ["latin"], weight: ["600", "700"], variable: "--font-zilla", display: "swap" });

const title = "Aryan Verulkar";
const description =
  "Aryan Verulkar studies PPE at Ashoka University and works across investing, restaurants and product. Everything on one page, laid out on a basketball court.";

export const metadata = { title, description, openGraph: { title, description, type: "website" } };
export const viewport = { themeColor: "#2a4a20" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${plex.variable} ${zilla.variable}`}>
      <body>{children}</body>
    </html>
  );
}
