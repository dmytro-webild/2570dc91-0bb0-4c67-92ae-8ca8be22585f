import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";

const halant = Halant({
  variable: "--font-halant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = { title: 'EJ Bartolazo DMD, PC | Premium Dental Care in New York, NY', description: 'Expert dental care at EJ Bartolazo DMD, PC. Providing professional teeth cleaning, whitening, and restorative dentistry in a modern, trusted NYC practice.', openGraph: { title: 'EJ Bartolazo DMD, PC | Premium Dental Care in New York, NY', description: 'Expert dental services in Columbus Circle, NYC. Book your appointment today for professional, patient-centered care.', type: 'website', url: 'https://webild-components-2.vercel.app/components/templates/dentist' } };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body
          className={`${halant.variable} ${inter.variable} antialiased`}
        >
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
