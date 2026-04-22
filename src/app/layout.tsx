import type { Metadata } from "next";
import { FloatingWhatsApp } from "@/components/floating-whatsapp";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://stefano-portfolio.vercel.app"),
  title: "Stefano Indra Wibowo | Fullstack Developer",
  description:
    "Premium developer portfolio for Stefano Indra Wibowo, a fullstack developer building performant, elegant, and scalable digital products.",
  keywords: [
    "Stefano Indra Wibowo",
    "Fullstack Developer",
    "Next.js portfolio",
    "Laravel developer",
    "React developer",
  ],
  openGraph: {
    title: "Stefano Indra Wibowo | Fullstack Developer",
    description:
      "Modern developer portfolio featuring selected work, tech stack, and experience.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Stefano Indra Wibowo | Fullstack Developer",
    description:
      "Modern developer portfolio featuring selected work, tech stack, and experience.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth antialiased">
      <body className="min-h-full bg-[var(--background)] font-sans text-[var(--foreground)]">
        {children}
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
