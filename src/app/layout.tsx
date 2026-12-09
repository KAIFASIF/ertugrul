
import type { ReactNode } from "react";
import type { Viewport } from "next";

import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";

import "./globals.css";
import MuiProvider from "@/providers/mui-provider";
import ServiceWorkerRegister from "./ServiceWorkerRegister";

export const metadata = {
  title: "Ertugrul",
  description:
    "Discover beautiful sarees, ladies suits, kurtis and ethnic wear.",

  applicationName: "Ertugrul",

  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Ertugrul",
  },

  icons: {
    icon: [
      {
        url: "/logo.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        url: "/logo.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
    apple: "/logo.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#0c6b63",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <ServiceWorkerRegister />

        <AppRouterCacheProvider>
          <MuiProvider>{children}</MuiProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
