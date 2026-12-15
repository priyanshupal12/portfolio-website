import type { Metadata } from "next";
import { Caveat, JetBrains_Mono, Plus_Jakarta_Sans, Unbounded } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

const unbounded = Unbounded({
  variable: "--font-unbounded",
  subsets: ["latin"],
  weight: ["600", "800"],
});

const mono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["500", "700"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["600", "700"],
});

export const metadata: Metadata = {
  title: "Priyanshu Pal · Full Stack Software Engineer",
  description:
    "Portfolio of Priyanshu Pal, a full stack software engineer in Mumbai working with React.js, Next.js, TypeScript, Node.js, MongoDB and AWS. Download the resume or get in touch.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${jakarta.variable} ${unbounded.variable} ${mono.variable} ${caveat.variable} antialiased`}>
      <body className="font-sans text-base leading-relaxed">{children}</body>
    </html>
  );
}
