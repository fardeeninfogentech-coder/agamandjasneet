import DisableInspect from "@/app/components/DisableInspect";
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
  metadataBase: new URL("https://jasneetandagam.vercel.app/"),

  openGraph: {
    title: "Picture abhi baaki hai, mere dost! ",
    description: "With love, laughter & a lifetime of us. Agam & Jasneet ❤️",
    url: "https://jasneetandagam.vercel.app/",
    siteName: "InviteArc",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "Picture abhi baaki hai, mere dost! ",
      }, 
    ],
    type: "website",
  },


  twitter: {
    card: "summary_large_image",
    title: "Picture abhi baaki hai, mere dost! ",
    description: "With love, laughter & a lifetime of us. Agam & Jasneet ❤️",
    images: ["/og.jpg"],
  },

 other: {
    "og:image:secure_url": "https://jasneetandagam.vercel.app/og.jpg",
    "og:image:type": "image/jpg",
  },


};



export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body 
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
      {/* <DisableInspect />  */}
        {children}
        
      </body>
    </html>
  );
}