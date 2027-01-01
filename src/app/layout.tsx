import type { Metadata } from "next";
import type { ReactNode } from "react";

import "./globals.css";
import { EJ_FAVICON } from "@/lib/ejLogo";

export const metadata: Metadata = {
  title: "EJ Cuts | EJ at Mary's Hair Studio",
  description:
    "EJ at Mary's Hair Studio, 1508 Lavaca St, Austin, TX 78701. Haircuts, shampoo & blow dry, perm, color, facial with Aveda products, manicure, pedicure, and waxing. Book on Google Calendar or call Mary's.",
  icons: {
    icon: EJ_FAVICON,
    apple: EJ_FAVICON,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
