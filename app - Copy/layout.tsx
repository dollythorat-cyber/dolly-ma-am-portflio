import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dolly Thorat | Forensic Science Educator",
  description: "Academic portfolio of Dolly Thorat, Assistant Professor of Forensic Science.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
