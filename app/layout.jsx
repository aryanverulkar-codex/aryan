import { Anek_Latin, Inter, Inter_Tight, Sometype_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

// Anek is drawn by Ek Type in Mumbai. The width axis gives one family both the headlines and the text.
const anek = Anek_Latin({ subsets: ["latin", "latin-ext"], axes: ["wdth"], variable: "--font-anek", display: "swap" });
const ticket = Sometype_Mono({ subsets: ["latin"], variable: "--font-ticket", display: "swap" });
// Tastemaker's own typeface, for its section only.
const inter = Inter({ subsets: ["latin", "latin-ext"], variable: "--font-inter", display: "swap" });
// The nearest open fonts to the two on Breethr's site, for the Breethr section and page only.
const breethr = Inter_Tight({ subsets: ["latin", "latin-ext"], variable: "--font-breethr", display: "swap" });
const label = Space_Grotesk({ subsets: ["latin"], variable: "--font-label", display: "swap" });

const title = "Aryan Verulkar";
const description = "Who Aryan Verulkar is, what he has worked on, and how he fits this role.";

export const metadata = { title, description, openGraph: { title, description, type: "website" } };
export const viewport = { themeColor: "#22309c" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${anek.variable} ${ticket.variable} ${inter.variable} ${breethr.variable} ${label.variable}`}>
      <body>{children}</body>
    </html>
  );
}
