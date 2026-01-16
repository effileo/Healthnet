"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { QrCode, Search, AlertTriangle, Loader2 } from "lucide-react"
import { getMe } from "@/lib/actions/doctor"
import { toast } from "sonner"
import { QRCodeSVG } from "qrcode.react"

interface QrScannerProps {
  onPatientIdSubmit: (id: string, isToken?: boolean) => void
}

export function QrScanner({ onPatientIdSubmit }: QrScannerProps) {
  const [patientId, setPatientId] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [origin, setOrigin] = useState("")
  const [networkUrl, setNetworkUrl] = useState("")
  const [userProfile, setUserProfile] = useState<any>(null)

  useEffect(() => {
    const currentOrigin = window.location.origin
    setOrigin(currentOrigin)

    // Detect if we're on localhost and suggest network IP
    if (currentOrigin.includes("localhost") || currentOrigin.includes("127.0.0.1")) {
      // Show a helpful message about accessing via network IP
      const port = window.location.port || "3000"
      setNetworkUrl(`http://[YOUR-COMPUTER-IP]:${port}/emergency`)

      toast.info("📱 Mobile QR Scanning", {
        description: "To scan from your phone, access this page using your computer's network IP address instead of localhost.",
        duration: 15000,
      })
    }

    // Check for logged in user to make QR dynamic
    async function fetchUser() {
      try {
        const profile = await getMe()
        if (profile) {
          setUserProfile(profile)
          if (profile.patient?.upi) {
            // Save last patient identity to device memory for smart QR
            localStorage.setItem("healthnet_last_patient_upi", profile.patient.upi)
          }
        }
      } catch (e) {
        // Not logged in or error, silent fail for public page
      }
    }
    fetchUser()
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (patientId.trim()) {
      onPatientIdSubmit(patientId.trim(), false)
    }
  }

  // Use the logged in patient UPI if available, else check device memory, else fallback to Lemi
  const scannableUpi = userProfile?.patient?.upi ||
    (typeof window !== "undefined" ? localStorage.getItem("healthnet_last_patient_upi") : null) ||
    "P14B5EE3B"
  const scanUrl = `${origin}/emergency/${scannableUpi}`

  return (
    <Card className="max-w-md mx-auto border-none shadow-2xl bg-gradient-to-b from-white to-slate-50 dark:from-slate-900 dark:to-slate-950 overflow-hidden ring-1 ring-border/50">
      <div className="h-2 w-full bg-destructive" />
      <CardHeader className="text-center pb-2">
        <div className="mx-auto mb-4 h-20 w-20 rounded-2xl bg-destructive/10 flex items-center justify-center border-2 border-destructive/20 shadow-inner">
          <QrCode className="h-10 w-10 text-destructive" />
        </div>
        <CardTitle className="text-3xl font-black tracking-tight text-foreground">Emergency Access</CardTitle>
        <CardDescription className="text-base font-medium text-muted-foreground px-4 mt-2">
          Scan a patient's medical QR code for instant records
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-8 p-8">
        <div className="flex flex-col items-center justify-center gap-6">
          <div className="relative group">
            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-destructive to-red-600 opacity-20 blur group-hover:opacity-30 transition duration-500" />
            <div className="relative rounded-2xl border-4 border-white dark:border-slate-800 bg-white p-6 shadow-xl">
              {origin ? (
                <QRCodeSVG
                  value={scanUrl}
                  size={192}
                  level="H"
                  includeMargin={true}
                  imageSettings={{
                    src: "/logo.png",
                    height: 24,
                    width: 24,
                    excavate: true,
                  }}
                />
              ) : (
                <div className="h-48 w-48 bg-muted animate-pulse rounded-lg" />
              )}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="bg-white p-1 rounded-full shadow-sm">
                  <div className="bg-destructive/10 p-1.5 rounded-full">
                    <div className="bg-destructive text-white rounded-full p-1 flex items-center justify-center">
                      <span className="text-[12px] font-bold">+</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="text-center space-y-1">
            <p className="font-bold text-foreground">Scan with Camera App</p>
            <p className="text-xs text-muted-foreground max-w-[200px] mx-auto">
              This code automatically reflects the last patient identity logged into this device.
            </p>
          </div>
        </div>

        {networkUrl && (
          <Alert className="bg-blue-50/50 dark:bg-blue-900/10 border-blue-200/50">
            <QrCode className="h-4 w-4 text-blue-500" />
            <AlertDescription className="text-sm">
              <p className="font-semibold mb-2">📱 Scan from Phone?</p>
              <p className="text-xs mb-2">Access this page using your computer's IP address:</p>
              <ol className="text-xs space-y-1 ml-4 list-decimal">
                <li>Find your computer's IP: Open Command Prompt → Type <code className="bg-muted px-1 rounded">ipconfig</code></li>
                <li>Look for "IPv4 Address" (e.g., 192.168.1.5)</li>
                <li>In browser: <code className="bg-muted px-1 rounded">http://[YOUR-IP]:3000/emergency</code></li>
              </ol>
            </AlertDescription>
          </Alert>
        )}

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t border-dashed" />
          </div>
          <div className="relative flex justify-center text-[10px] font-black uppercase tracking-widest">
            <span className="bg-slate-50 dark:bg-slate-950 px-4 text-muted-foreground/60 leading-none">Or enter ID manually</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="patientId" className="text-xs font-bold uppercase tracking-wider text-muted-foreground ml-1">Patient UPI / ID</Label>
            <div className="relative">
              <Input
                id="patientId"
                placeholder="e.g., PWFU5415"
                className="h-14 pl-12 text-lg font-mono font-bold tracking-widest border-2 focus-visible:ring-destructive focus-visible:border-destructive rounded-xl transition-all"
                value={patientId}
                onChange={(e) => setPatientId(e.target.value.toUpperCase())}
              />
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            </div>
          </div>
          <Button
            type="submit"
            size="lg"
            className="w-full h-14 rounded-xl font-bold bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-slate-200 dark:text-slate-900 shadow-xl transition-all"
            disabled={!patientId.trim() || isLoading}
          >
            {isLoading ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : <Search className="mr-2 h-5 w-5" />}
            Retrieve Records
          </Button>
        </form>

        <Alert className="bg-amber-50/50 dark:bg-amber-900/10 border-amber-200/50 text-amber-900/80 dark:text-amber-200/80 text-[11px] leading-relaxed py-3 rounded-xl border-dashed">
          <AlertTriangle className="h-3.5 w-3.5 text-amber-500 mt-0.5" />
          <AlertDescription>
            Emergency access events are strictly logged for compliance.
          </AlertDescription>
        </Alert>
      </CardContent>
    </Card>
  )
}
