import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Chaithanya Are — Creative Developer",
  description:
    "Computer Science student specializing in C++ programming and algorithmic problem solving. Building digital experiences at the intersection of design and engineering.",
  keywords: ["Chaithanya Are", "developer", "C++", "algorithms", "portfolio"],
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
