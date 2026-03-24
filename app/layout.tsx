import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Groundsmen Landscaping | Concord, NC",
  description:
    "Professional landscaping services in Concord, NC. Mowing, mulching, hardscaping, landscape design, tree removal, and more. Free quotes available.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
