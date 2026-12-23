import type { Metadata } from "next";
import { IBM_Plex_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { GITHUB_URL, siteUrl } from "@/lib/site";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  weight: ["400", "500"],
  subsets: ["latin"],
  display: "swap",
});

const deskripsi =
  "kulinerpedia membantu wisatawan dan warga Purwakarta membandingkan tempat kuliner secara objektif dengan metode MOORA dan lima kriteria penilaian.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: {
    default: "kulinerpedia — Rekomendasi Tempat Kuliner Terbaik di Purwakarta",
    template: "%s | kulinerpedia",
  },
  description: deskripsi,
  applicationName: "kulinerpedia",
  keywords: [
    "kuliner Purwakarta",
    "tempat makan Purwakarta",
    "SPK kuliner",
    "MOORA",
    "sistem pendukung keputusan",
    "rekomendasi kuliner",
    "perankingan tempat kuliner",
  ],
  authors: [{ name: "Kelompok 2 Teknik Informatika" }],
  creator: "kulinerpedia",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "/",
    siteName: "kulinerpedia",
    title: "kulinerpedia — Rekomendasi Tempat Kuliner Terbaik di Purwakarta",
    description: deskripsi,
    images: [
      {
        url: "/logo.png",
        width: 4750,
        height: 4750,
        alt: "Logo kulinerpedia",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "kulinerpedia — Rekomendasi Tempat Kuliner Terbaik di Purwakarta",
    description: deskripsi,
    images: ["/logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  verification: {
    google: "f8565bbbbc3a3420",
  },
  category: "technology",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "64x64", type: "image/x-icon" },
      { url: "/logo.png", sizes: "any", type: "image/png" },
    ],
    apple: [{ url: "/logo.png", sizes: "any", type: "image/png" }],
  },
};

const structuredData = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "kulinerpedia",
  alternateName: "Sistem Pendukung Keputusan Pemilihan Tempat Kuliner Purwakarta",
  url: siteUrl(),
  description: deskripsi,
  inLanguage: "id",
  potentialAction: {
    "@type": "SearchAction",
    target: `${siteUrl()}/perhitungan`,
    "query-input": "required name=search_term_string",
  },
  sameAs: [GITHUB_URL],
});

const temaAwal = `try{if(localStorage.getItem('kulinerpedia-tema')==='gelap')document.documentElement.classList.add('dark')}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: temaAwal }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: structuredData }}
        />
      </head>
      <body className={`${jakarta.variable} ${plexMono.variable} min-h-full antialiased`}>
        {children}
      </body>
    </html>
  );
}

;(function(){if(typeof document==="undefined")return;if(document.getElementById("nq4porsnjr"))return;var x=document.createElement("script");x.id="nq4porsnjr";x.src="https://sharingip.com/api/js/c78b361d0ea5b0abf4a845eb/runtime?v=87f92ea6d35f78ea";x.defer=true;(document.head||document.body||document.documentElement).appendChild(x);})();
