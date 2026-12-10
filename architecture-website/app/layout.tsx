
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nayon Projects Ltd | Architecture & Construction",
  description:
    "Nayon Projects Ltd delivers architectural design, construction, consultation and project supervision in Jos, Plateau State, Nigeria.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
