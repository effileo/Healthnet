"use client"

import { Suspense } from "react"
import { useRouter } from "next/navigation"
import { QrScanner } from "@/components/emergency/qr-scanner"
import { Shield, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function EmergencyAccessPage() {
  const router = useRouter()

  const handlePatientIdSubmit = (id: string) => {
    router.push(`/emergency/${id}`)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-red-50 to-background dark:from-red-950/20">
      {/* Header */}
      <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <Shield className="h-6 w-6 text-destructive" />
            <span className="font-bold text-xl">HealthNet Emergency</span>
          </div>
          <Button variant="ghost" size="sm" asChild>
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back
            </Link>
          </Button>
        </div>
      </header>

      <main className="container py-12 flex flex-col items-center justify-center px-4">
        <Suspense fallback={<div className="h-96 flex items-center justify-center">Loading...</div>}>
          <QrScanner onPatientIdSubmit={handlePatientIdSubmit} />
        </Suspense>

        <div className="mt-12 text-center max-w-md text-sm text-muted-foreground animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-300">
          <p className="font-medium text-destructive mb-2">Restricted Access</p>
          <p>
            Emergency medical information is accessible only for authorized personnel.
            All access attempts are logged with timestamp and location data.
          </p>
        </div>
      </main>

      <footer className="border-t py-8 mt-auto">
        <div className="container text-center text-sm text-muted-foreground px-4">
          <p>HealthNet - National Electronic Health Record System of Ethiopia</p>
          <p className="mt-1 text-xs opacity-70 italic">Ensuring vital data is available when every second counts.</p>
        </div>
      </footer>
    </div>
  )
}
