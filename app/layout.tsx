import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://hartley-solicitors.vercel.app"),
  title: { default: "Hartley & Associates Solicitors | Manchester", template: "%s | Hartley & Associates" },
  description: "SRA regulated solicitors in Manchester. Family law, conveyancing, wills, employment. Lexcel accredited. 25 years experience.",
  openGraph: { siteName: "Hartley & Associates Solicitors", locale: "en_GB", type: "website" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <a href="#main" className="skip-link">Skip to main content</a>
        <Nav />
        <main id="main" className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
