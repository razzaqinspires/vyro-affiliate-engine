import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "VYRO Affiliate Engine", description: "AI-assisted affiliate content operations" };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="id"><body>{children}</body></html>; }
