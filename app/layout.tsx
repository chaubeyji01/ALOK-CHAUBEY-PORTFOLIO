import type { Metadata, Viewport } from "next";
import "./globals.css";
import "lenis/dist/lenis.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0c0c0c",
};

export const metadata: Metadata = {
  title: "Alok Chaubey — Aspiring AI Engineer & Creative Developer",
  description:
    "Portfolio of Alok Chaubey, B.Tech CSE student at Invertis University exploring AI, web development, IoT, and robotics.",

  verification: {
    google: "1t0GcLS_X9EDcFq7AhSmCV7-e1hmOllDMeukOXOrSvg",
  },

  icons: { icon: "data:," },

  openGraph: {
    title: "Alok Chaubey — Aspiring AI Engineer & Creative Developer",
    description:
      "B.Tech CSE student at Invertis University building web apps, AI experiments, IoT prototypes, and robotics projects.",
    type: "website",
  },
};

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Kanit:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}