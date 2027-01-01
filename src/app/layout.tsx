import type { Metadata } from "next";
import type { ReactNode } from "react";

import "./globals.css";

export const metadata: Metadata = {
  title: "EJ Cuts | EJ at Mary's Hair Studio",
  description:
    "EJ at Mary's Hair Studio, 1508 Lavaca St, Austin, TX 78701. Haircuts, perm, color, facial with Aveda products, manicure, pedicure, and waxing. Book on Google Calendar or call Mary's.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
