import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Life Dashboard",
  description: "Track your daily life",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-gray-50 text-gray-900`}>
        <div className="max-w-5xl mx-auto px-4 py-8">
          <header className="mb-8">
            <h1 className="text-2xl font-bold">📓 Life Dashboard</h1>
            <p className="text-gray-500 text-sm">Track. Review. Improve.</p>
          </header>
          {children}
        </div>
      </body>
    </html>
  );
}
