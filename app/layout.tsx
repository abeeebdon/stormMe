import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Suspense } from "react";
import "./globals.css";
import { ReactQueryProvider } from "@/lib/providers/react-query";
import ReduxProvider from "@/lib/providers/redux-provider";
import ReduxPersistGate from "@/lib/providers/persist-gate";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "stormMe",
  description: "Lets Chat and Brainstorm Ideas",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ReduxProvider>
          <ReduxPersistGate>
            <ReactQueryProvider>
              <Suspense
                fallback={
                  <div className="flex min-h-dvh items-center justify-center text-sm text-muted-foreground">
                    Loading stormMe…
                  </div>
                }
              >
                {children}
              </Suspense>
            </ReactQueryProvider>
          </ReduxPersistGate>
        </ReduxProvider>
      </body>
    </html>
  );
}
