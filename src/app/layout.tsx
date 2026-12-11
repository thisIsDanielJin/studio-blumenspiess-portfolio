import type { Metadata } from "next";
import "./globals.scss";

export const metadata: Metadata = {
  title: {
    default: "studio.blumenspiess",
    template: "%s | studio.blumenspiess",
  },
  description: "Portfolio website for Studio Blumenspiess",
  openGraph: {
    title: "studio.blumenspiess",
    description: "Portfolio website for Studio Blumenspiess",
    type: "website",
    locale: "de_DE",
  },
  twitter: {
    card: "summary_large_image",
    title: "studio.blumenspiess",
    description: "Portfolio website for Studio Blumenspiess",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  );
}
