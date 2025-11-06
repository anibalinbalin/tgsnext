import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

// Poppins font - STYLE_GUIDE: weights 300 (body), 400 (meta), 500 (headings)
const poppins = Poppins({
  weight: ["300", "400", "500"],
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Garzón School",
  description: "Fall in love with learning at The Garzón School",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${poppins.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
