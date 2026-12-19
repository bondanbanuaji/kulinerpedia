import type { Metadata } from "next";
import { IBM_Plex_Mono, Plus_Jakarta_Sans } from "next/font/google";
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

export const metadata: Metadata = {
  title: {
    default: "kulinerpedia — Temukan Kuliner Terbaik di Purwakarta",
    template: "%s | kulinerpedia",
  },
  description:
    "Bandingkan tempat kuliner di Purwakarta pakai lima kriteria dan metode MOORA.",
};

const temaAwal = `try{var t=localStorage.getItem('kulinerpedia-tema');if(t==='gelap'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark')}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: temaAwal }} />
      </head>
      <body className={`${jakarta.variable} ${plexMono.variable} min-h-full antialiased`}>
        {children}
      </body>
    </html>
  );
}
