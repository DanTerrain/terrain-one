import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Terrain One",
  description: "Terrain Timber Flooring business management system",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-NZ">
      <body>{children}</body>
    </html>
  );
}
