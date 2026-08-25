import type { Metadata, Viewport } from "next";
import { Space_Grotesk, DM_Sans, Comfortaa } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const comfortaa = Comfortaa({
  subsets: ["latin"],
  variable: "--font-comfortaa",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nnadi Joseph | Web Developer & Creative Technologist",
  description:
    "Portfolio of Nnadi Joseph. Frontend React & Next.js developer building responsive interfaces paired with modern AI workflows.",
  keywords: [
    "Nnadi Joseph",
    "Frontend Developer",
    "React Developer",
    "Next.js Developer",
    "Portfolio",
    "Tailwind CSS",
    "TypeScript",
  ],
  authors: [{ name: "Nnadi Joseph" }],
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: "Nnadi Joseph | Portfolio",
    description: "I build software, AI, robotics and intelligent systems that turn ideas into reality.",
    type: "website",
    locale: "en_US",
  },
};

export const viewport: Viewport = {
  themeColor: "#2E2E2E",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${dmSans.variable} ${comfortaa.variable}`}
    >
      <head>
        <link
          href="https://cdn.jsdelivr.net/npm/remixicon@4.5.0/fonts/remixicon.css"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased selection:bg-white selection:text-black">
        {children}
      </body>
    </html>
  );
}
