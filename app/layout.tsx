import type { Metadata } from "next";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "SAHJANAND Home Furnishings | Custom Sofas & Furniture",
  description: "A route-based furniture catalogue for custom sofas, sectionals, chairs and complete living-room sets.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        {children}
      </body>
    </html>
  );
}
