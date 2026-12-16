import "./globals.css";
import { Barlow_Condensed, Inter } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
const display = Barlow_Condensed({ subsets: ["latin"], weight: ["600", "700"], variable: "--font-display" });
const body = Inter({ subsets: ["latin"], variable: "--font-body" });
export const metadata = { title: "QuickConnect | AI revenue engine for B2B teams", description: "QuickConnect analyzes sales conversations, predicts which accounts will advance and decides the next action." };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en" className={`${display.variable} ${body.variable}`}><body><Header />{children}<Footer /></body></html>);
}
