import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "./context/ThemeContext";
import { ToastProvider } from "./context/ToastContext";
import { AuthProvider } from "./context/AuthContext";
import { SidebarProvider } from "./context/SidebarContext";
import { Header } from "./components/Header";
import { Sidebar } from "./components/Sidebar";
import { AppContent } from "./components/AppContent";
import { ToastContainer } from "./components/ToastContainer";
import { GreenToastInterval } from "./components/GreenToastInterval";
import { ScrollProgress } from "./components/ScrollProgress";
import { FloatingActionButton } from "./components/FloatingActionButton";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SSA Motors | Premium Automotive by Shahzain Adnan",
  description: "Drive the future with SSA Motors. Luxury cars, sports, SUV, and trucks.",
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var t=localStorage.getItem('ssa-motors-theme');if(t==='dark'||t==='light')document.documentElement.setAttribute('data-theme',t);else if(window.matchMedia('(prefers-color-scheme: dark)').matches)document.documentElement.setAttribute('data-theme','dark');else document.documentElement.setAttribute('data-theme','light');})();`,
          }}
        />
      </head>
      <body className={`${inter.variable} font-sans antialiased min-h-screen flex flex-col`}>
        <ThemeProvider>
          <AuthProvider>
            <ToastProvider>
              <ScrollProgress />
              <Header />
              <SidebarProvider>
                <Sidebar />
                <AppContent>{children}</AppContent>
              </SidebarProvider>
              <ToastContainer />
              <GreenToastInterval />
              <FloatingActionButton />
            </ToastProvider>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
