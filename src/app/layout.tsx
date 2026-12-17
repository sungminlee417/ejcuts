import type { Metadata } from "next";
import type { ReactNode } from "react";

import "./globals.css";

export const metadata: Metadata = {
  title: "EJ Cuts | Licensed hair stylist — I come to your home",
  description:
    "EJ Cuts by EJ, licensed hair stylist in Austin. I come to your home. Services, prices, and online booking.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
