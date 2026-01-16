import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "@/components/ui/sonner"
import { AuthProvider } from "@/components/auth/auth-provider"
import { QueryProvider } from "@/components/query-provider"
import { ErrorBoundary } from "@/components/error-boundary"
import { AppSessionTimeout } from "@/components/app-session-timeout"
import { LanguageProvider } from "@/components/language-provider"
import { NationalLoader } from "@/components/national-loader"
import { PortalSuppressionLayer } from "@/components/portal-suppression-layer"
import { GlobalUI } from "@/components/global-ui"
import { Suspense } from "react"
import { RetryButton } from "@/components/retry-button"

const geist = Geist({
  subsets: ["latin"],
  display: "swap",
  preload: true,
  variable: "--font-geist",
})

const geistMono = Geist_Mono({
  subsets: ["latin"],
  display: "swap",
  preload: true,
  variable: "--font-geist-mono",
})

export const metadata: Metadata = {
  title: "HealthNet | National Electronic Health Records Ethiopia",
  description: "Secure, accessible healthcare records for all Ethiopian citizens.",
  viewport: "width=device-width, initial-scale=1, maximum-scale=1",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geist.variable} ${geistMono.variable}`}
    >
      <body className={`${geist.className} antialiased bg-background text-foreground min-h-screen`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <ErrorBoundary
            fallback={
              <div className="flex min-h-screen flex-col items-center justify-center p-4 text-center">
                <h2 className="text-2xl font-bold mb-4">Something went wrong</h2>
                <RetryButton />
              </div>
            }
          >
            <Suspense fallback={<NationalLoader />}>
              <AuthProvider>
                <LanguageProvider defaultLanguage="en" supportedLanguages={["en", "am", "om", "ti"]}>
                  <QueryProvider>
                    <AppSessionTimeout>
                      {children}
                    </AppSessionTimeout>
                  </QueryProvider>
                </LanguageProvider>
              </AuthProvider>
            </Suspense>
          </ErrorBoundary>

          <GlobalUI />
        </ThemeProvider>

        <Toaster position="top-right" closeButton richColors />

        <PortalSuppressionLayer />
      </body>
    </html>
  )
}
