import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Summit Builds | Custom Home Construction & Renovation",
  description:
    "From custom new construction to whole-home renovations, we transform your vision into expertly crafted living spaces that stand the test of time.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="h-full font-body text-[var(--color-text-primary)] bg-[var(--color-cream)]">
        {children}
      </body>
    </html>
  );
}
