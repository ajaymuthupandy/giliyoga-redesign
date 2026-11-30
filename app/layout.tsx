import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Gili Yoga | Daily yoga in tropical paradise",
  description:
    "Daily yoga classes and boutique accommodation in Gili Trawangan’s original yoga oasis. All levels are welcome.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
