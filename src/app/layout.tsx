import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const familjen = localFont({
  src: [{ path: "./fonts/FamiljenGrotesk-Variable.woff2", weight: "400 700", style: "normal" }],
  variable: "--font-familjen",
  display: "swap",
});

const title = "Mehdi Khochman, web developer";
const description =
  "Immersive brand websites and online shops, designed and built by Mehdi Khochman. Projects: OR IVOIRE and Cerise.";

export const metadata: Metadata = {
  // set NEXT_PUBLIC_SITE_URL to the live address so shared links show og.jpg
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title,
  description,
  openGraph: { title, description, images: ["/og.jpg"], type: "website" },
  twitter: { card: "summary_large_image", title, description, images: ["/og.jpg"] },
};

export const viewport: Viewport = {
  themeColor: "#14100D",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={familjen.variable}>
      <body>{children}</body>
    </html>
  );
}
