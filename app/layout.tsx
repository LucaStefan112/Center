"use client";

import "@/styles/globals.css";
import { Inter, Roboto } from "next/font/google";
import { Toaster } from "react-hot-toast";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { Providers } from "./providers";

import { GlobalStateProvider } from "@/components/global-state";
import { AuthRedirect } from "@/components/auth-redirect";
import SideMenu from "@/components/side-menu";

const metadata = {
  title: "Center",
  description: "Center is a tool for managing your processes.",
};

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "700"], // Adjust weights as needed
  variable: "--font-roboto", // Custom CSS variable
});

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  adjustFontFallback: false,
  preload: false,
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [isAuth, setIsAuth] = useState(true);

  useEffect(() => {
    setIsAuth(pathname.startsWith("/auth"));
  }, [pathname]);

  return (
    <html className={`custom-theme ${roboto.variable}`} lang="en">
      <head>
        <title>{metadata.title}</title>
        <meta content={metadata.description} name="description" />
        <link href="/images/center/icon_white.png" rel="icon" sizes="any" />
        <link href="/images/center/icon_white.png" rel="apple-touch-icon" />
        <link href="/images/center/icon_white.png" rel="manifest" />
      </head>
      <body className={inter.className}>
        <Providers>
          <Toaster />
          <GlobalStateProvider>
            <AuthRedirect>
              <div className="flex min-h-screen w-screen relative bg-primary-100">
                {!isAuth && <SideMenu />}
                <main className="flex-1 overflow-y-auto">{children}</main>
              </div>
            </AuthRedirect>
          </GlobalStateProvider>
        </Providers>
      </body>
    </html>
  );
}
