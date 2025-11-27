import { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "My Dev Feed",
  description: "Personal tech/dev RSS aggregator",
  manifest: "/manifest.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
