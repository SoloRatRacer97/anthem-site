import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Anthem Air Conditioning & Plumbing | Coachella Valley, CA",
  description:
    "Reliable heating, AC, and plumbing contractor in Coachella Valley. Anthem provides AC repair and installation, plumbing service, drain cleaning, water heater work, and 24/7 emergency response.",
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
          href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
