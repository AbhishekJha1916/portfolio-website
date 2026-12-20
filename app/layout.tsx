import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Abhishek Kumar Jha | Software Engineer",
  description:
    "Portfolio of Abhishek Kumar Jha, a software engineering enthusiast focused on full-stack development, modern web technologies, and building meaningful digital products.",

  keywords: [
    "Abhishek Kumar Jha",
    "Software Engineer",
    "Full Stack Developer",
    "React Developer",
    "Next.js Developer",
    "Web Development",
    "Portfolio",
  ],

  authors: [
    {
      name: "Abhishek Kumar Jha",
    },
  ],

  openGraph: {
    title: "Abhishek Kumar Jha | Software Engineer",
    description:
      "Explore my projects, technical skills, education, and software development journey.",
    siteName: "Abhishek Kumar Jha Portfolio",
    type: "website",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
