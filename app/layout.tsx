import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Space_Grotesk } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const description =
  "Anuj Gupta — Backend Software Engineer Intern at Playto. Experienced in fintech payment infrastructure (9 gateways, payouts, reconciliation), Node.js/Django REST APIs, PostgreSQL analytics, and Vapi AI voice agents.";

export const metadata: Metadata = {
  title: {
    default: "Anuj Gupta — Backend Software Engineer",
    template: "%s — Anuj Gupta",
  },
  description,
  keywords: [
    "Anuj Gupta",
    "Backend Software Engineer",
    "Playto",
    "Django",
    "Django REST Framework",
    "Node.js",
    "Express.js",
    "PostgreSQL",
    "Payment Gateways",
    "Vapi",
    "Voice AI",
    "Next.js",
    "TypeScript",
  ],
  authors: [{ name: "Anuj Gupta" }],
  creator: "Anuj Gupta",
  openGraph: {
    type: "website",
    siteName: "Anuj Gupta",
    title: "Anuj Gupta — Backend Software Engineer",
    description,
    locale: "en_US",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0a1010",
};

/**
 * Prevents flash of un-themed content before first paint.
 * Dark theme is the unconditional default (independent of OS preference);
 * only an explicit "light" selection in localStorage switches to light mode.
 */
const fouchPreventionScript = `(function(){try{var s=localStorage.getItem("color-scheme");var t=s==="light"?"light":"dark";var m=document.querySelector('meta[name="color-scheme"]');if(m)m.setAttribute("content",t);document.documentElement.setAttribute("data-theme",t);}catch(e){}})()`;

const gaMeasurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim();

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${spaceGrotesk.variable} ${jetBrainsMono.variable} snap-y snap-proximity`}
      suppressHydrationWarning
    >
      <head>
        <meta name="color-scheme" content="dark" />
        <script dangerouslySetInnerHTML={{ __html: fouchPreventionScript }} />
      </head>
      <body className="min-h-screen font-sans transition-colors duration-300">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-accent focus:px-5 focus:py-2.5 focus:font-mono focus:text-xs focus:uppercase focus:tracking-widest focus:text-accent-foreground"
        >
          Skip to content
        </a>
        {children}
        {gaMeasurementId ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaMeasurementId}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaMeasurementId}');`}
            </Script>
          </>
        ) : null}
      </body>
    </html>
  );
}
