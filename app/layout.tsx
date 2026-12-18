import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Smart Bookmark",
    template: "%s · Smart Bookmark",
  },
  description: "A focused workspace to save, organize, search, and manage your important links.",
  applicationName: "Smart Bookmark",
  keywords: ["bookmarks", "link manager", "productivity", "SaaS"],
  robots: { index: false, follow: false },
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
