
import type { Metadata } from "next";
import "../globals.css";

export const metadata: Metadata = {
  title: "LIS UPLOAD METHOD",
  description: "Independent video processing platform powered by LIS Engine.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-[#0d0b0d] text-white">
        {children}
      </body>
    </html>
  );
}
