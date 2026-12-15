import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
export const metadata = { title: "QuickConnect — AI sales dialer", description: "AI sales dialer with a crew of agents behind every rep." };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body><Header />{children}<Footer /></body></html>);
}
