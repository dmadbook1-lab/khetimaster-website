import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Bricolage_Grotesque, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"] });
const bricolage = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"] });
const deva = Noto_Sans_Devanagari({ variable: "--font-deva", subsets: ["devanagari"], weight: ["400", "500", "600", "700", "800"] });

export const metadata: Metadata = {
  title: "KhetiMaster — खेती का स्मार्ट साथी | Labour, Vets, Machinery & Nursery",
  description:
    "KhetiMaster connects farmers with trusted farm labour, veterinary doctors, tractors & machinery on rent, and healthy nursery plants — booked in minutes, even by voice.",
  keywords: ["KhetiMaster", "farm labour booking", "tractor rental", "veterinary doctor", "nursery plants", "खेती", "मजूर", "शेती"],
  openGraph: {
    title: "KhetiMaster — खेती का स्मार्ट साथी",
    description: "Hire labour, book vets, rent machinery and order plants — all in one farming app.",
    type: "website",
    images: ["/img/banner-labour.png"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${jakarta.variable} ${bricolage.variable} ${deva.variable}`}>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
