import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Harshit Garg | Portfolio",
  description: "Software Development Engineer & AI Researcher",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body 
        className="bg-black text-slate-200 antialiased selection:bg-blue-500/30"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}