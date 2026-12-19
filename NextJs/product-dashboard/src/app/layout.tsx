import type { Metadata } from "next";
import { Suspense } from "react";
import Navbar, { NavbarFallback } from "@/custom_components/Navbar";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Product Inventory Dashboard",
    template: "%s | Product Inventory Dashboard",
  },
  description:
    "A Next.js App Router dashboard for browsing the product inventory: prices, stock, categories and product details.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <Suspense fallback={<NavbarFallback />}>
          <Navbar />
        </Suspense>
        <main className="container">{children}</main>
      </body>
    </html>
  );
}
