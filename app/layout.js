import { Geist } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { ExpenseProvider } from "@/context/ExpenseContext";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });

export const metadata = {
  title: "SpendWise: AI expense tracker",
  description: "Log expenses in plain words and get AI spending insights.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full font-sans">
        <ExpenseProvider>
          <Navbar />
          <main className="mx-auto max-w-4xl px-4 py-8">{children}</main>
        </ExpenseProvider>
      </body>
    </html>
  );
}
