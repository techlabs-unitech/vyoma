import type { Metadata } from "next";
import { Sora, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import { Header, Footer } from "./components";
import { SITE_URL } from "./data";
import { Schema, organization } from "./Schema";

const sora = Sora({ subsets: ["latin"], variable: "--font-sans" });
const serif = Source_Serif_4({ subsets: ["latin"], variable: "--font-serif" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Vyoma Eduventures | Learning, Skills & Partnerships",
  description:
    "Vyoma connects learners, institutions, educators and industry through practical skills and education partnerships. Enquire today.",
};

// Sets the theme before first paint (saved choice, else system preference) to avoid a flash.
const themeScript = `try{var t=localStorage.getItem("theme");if(!t){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" suppressHydrationWarning className={`${sora.variable} ${serif.variable}`}>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body><Schema data={organization} /><Header />{children}<Footer /></body>
    </html>
  );
}
