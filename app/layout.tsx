import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "./components/Providers";

export const metadata: Metadata = {
  title: "Froggy Runner - Jump, Risk, Win on Base",
  description: "A high-stakes 1D runner where precise jumps and daring risks win big on Base.",
  openGraph: {
    title: "Froggy Runner",
    description: "Challenge friends in real-time. Play instantly on Base.",
    images: ["/assets/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
