
import type { Metadata, Viewport } from "next";
import "./globals.css";
import "lenis/dist/lenis.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0c0c0c",
};

export const metadata: Metadata = {
  metadataBase: new URL(
    "https:" + "/" + "/alok-portfolio1.vercel.app"
  ),

  title: "Alok Chaubey | AI & Full Stack Developer",

  description:
    "Alok Chaubey is a Computer Science student at Invertis University and aspiring AI & Full Stack Developer. Explore his portfolio, projects, technical skills, GitHub and professional journey.",

  alternates: {
    canonical: "/",
  },

  verification: {
    google: "1t0GcLS_X9EDcFq7AhSmCV7-e1hmOllDMeukOXOrSvg",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },

  openGraph: {
    title: "Alok Chaubey | AI & Full Stack Developer",
    description:
      "Explore Alok Chaubey's portfolio, AI experiments, full-stack projects, CampusFix, IoT and robotics work.",
    url: "https:" + "/" + "/alok-portfolio1.vercel.app/",
    siteName: "Alok Chaubey",
    type: "website",
    images: [
      {
        url: "/images/alok.png",
        alt: "Alok Chaubey - AI and Full Stack Developer",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Alok Chaubey | AI & Full Stack Developer",
    description:
      "Computer Science student building modern web applications, AI-powered solutions and innovative projects.",
    images: ["/images/alok.png"],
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
        <link
          rel="preconnect"
          href="https://fonts.googleapis.com"
        />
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

