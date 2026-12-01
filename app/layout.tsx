import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Punit Kanwar Rathore | Senior Full-Stack Software Engineer",
  description:
    "Senior Full-Stack Software Engineer specializing in React, TypeScript, Node.js, HubSpot CRM, n8n automation, Zuper FSM integrations, REST APIs, and scalable software systems.",
  keywords: [
    "Punit Kanwar Rathore",
    "Senior Full-Stack Software Engineer",
    "React",
    "TypeScript",
    "Node.js",
    "HubSpot CRM",
    "n8n automation",
    "Zuper FSM",
    "API integrations",
  ],
  authors: [{ name: "Punit Kanwar Rathore" }],
  openGraph: {
    title: "Punit Kanwar Rathore | Senior Full-Stack Software Engineer",
    description:
      "Building scalable web applications, CRM integrations, and reliable workflow automation.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Punit Kanwar Rathore | Senior Full-Stack Software Engineer",
    description:
      "Full-stack development, HubSpot CRM, n8n automation, Zuper FSM, and API integrations.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
