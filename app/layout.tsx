import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "@/styles/globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://aadiportfolio.com"),
  title: "Aadi Jain | Software Development Engineer",
  description:
    "Portfolio of Aadi Jain showcasing software engineering, backend development, machine learning projects, technical skills, and academic achievements.",
  keywords: [
    "software engineer",
    "backend developer",
    "AI/ML engineer",
    "portfolio",
    "full-stack",
    "Python",
    "FastAPI",
    "machine learning",
  ],
  authors: [{ name: "Aadi Jain" }],
  creator: "Aadi Jain",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://aadiportfolio.com",
    siteName: "Aadi Jain Portfolio",
    title: "Aadi Jain | Software Development Engineer",
    description:
      "Portfolio of Aadi Jain showcasing software engineering, backend development, machine learning projects, technical skills, and academic achievements.",
    images: [
      {
        url: "https://aadiportfolio.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "Aadi Jain Portfolio",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  twitter: {
    card: "summary_large_image",
    title: "Aadi Jain | Software Development Engineer",
    description:
      "Portfolio of Aadi Jain showcasing software engineering, backend development, machine learning projects, technical skills, and academic achievements.",
    images: ["https://aadiportfolio.com/og-image.png"],
  },
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
    userScalable: true,
  },
  formatDetection: {
    telephone: false,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={poppins.variable}>
      <head>
        <meta charSet="utf-8" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#0f172a" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                document.documentElement.classList.add('dark')
              } else {
                document.documentElement.classList.remove('dark')
              }
            `,
          }}
        />
      </head>
      <body className="bg-slate-50 text-slate-900">
        <main>{children}</main>
      </body>
    </html>
  );
}
