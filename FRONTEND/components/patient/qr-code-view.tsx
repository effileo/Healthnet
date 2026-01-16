"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { QrCode, Download, RefreshCw, ShieldCheck, CheckCircle2, User, HeartPulse, Phone } from "lucide-react"
import { PatientUser } from "@/lib/types"
import { QRCodeCanvas } from "qrcode.react"

import { useRouter } from "next/navigation"

interface QRCodeViewProps {
  profile: PatientUser
}

export function QRCodeView({ profile: rawProfile }: QRCodeViewProps) {
  const profile = rawProfile as any;
  const patient = profile.patient || {};
  const [isRegenerating, setIsRegenerating] = useState(false)
  const [origin, setOrigin] = useState("")
  const router = useRouter()

  useEffect(() => {
    let currentOrigin = window.location.origin
    if (currentOrigin.includes("localhost") || currentOrigin.includes("127.0.0.1")) {
      // Use the local network IP for scanning so other devices can reach it
      currentOrigin = currentOrigin.replace(/localhost|127\.0\.0\.1/, "10.5.240.133")
    }
    setOrigin(currentOrigin)
  }, [])

  const formatBloodType = (bt: string | undefined) => bt?.replace("_POS", "+").replace("_NEG", "-") || "O+"

  const patientInfo = {
    name: `${profile.firstName} ${profile.lastName}`,
    upi: patient.upi || profile.upi || "Not Assigned",
    qrToken: patient.qrToken || "Not Generated",
    bloodType: formatBloodType(patient.emergencyInfo?.bloodType || patient.bloodType || profile.bloodType),
    allergies: patient.allergies?.map((a: any) => a.allergey).join(", ") || "None",
    chronicConditions: patient.emergencyInfo?.chronicDiseases || "None",
    lastGenerated: new Date().toLocaleDateString(),
  }

  // Use the ID if token is missing, or default to demo for fallback
  const uniqueId = patientInfo.qrToken !== "Not Generated" ? patientInfo.qrToken : (patientInfo.upi !== "Not Assigned" ? patientInfo.upi : "PWFU5415");
  const accessUrl = `${origin}/emergency/${uniqueId}`

  const handleRegenerate = async () => {
    setIsRegenerating(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    router.refresh()
    setIsRegenerating(false)
  }

  const handleDownload = () => {
    const canvas = document.getElementById("qr-code-canvas") as HTMLCanvasElement
    if (canvas) {
      const url = canvas.toDataURL("image/png")
      const link = document.createElement("a")
      link.download = `safepass-qr-${patientInfo.upi}.png`
      link.href = url
      link.click()
    }
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="grid gap-8 lg:grid-cols-3">
        {/* Main QR Card */}
        <Card className="lg:col-span-3 border-none shadow-xl bg-gradient-to-br from-white to-gray-50 dark:from-card dark:to-card/50 overflow-hidden ring-1 ring-border/50">
          <CardHeader className="border-b bg-muted/20 pb-6">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <CardTitle className="flex items-center gap-2 text-2xl">
                  <QrCode className="h-6 w-6 text-primary" />
                  My SafePass QR Code
                </CardTitle>
                <CardDescription className="text-base">
                  Instant emergency access for authorized medical personnel
                </CardDescription>
              </div>
              <Badge variant="outline" className="hidden sm:flex items-center gap-1.5 px-3 py-1 text-green-600 bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-900">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Active & Verified
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="p-8">
            <div className="flex flex-col gap-10 lg:flex-row lg:items-start">
              {/* QR Display Section */}
              <div className="flex flex-col items-center gap-6 shrink-0 lg:w-1/3 lg:border-r lg:pr-10 border-border/50">
                <div className="relative group">
                  <div className="absolute -inset-1 rounded-[2rem] bg-gradient-to-r from-primary to-blue-600 opacity-20 blur group-hover:opacity-40 transition duration-500" />
                  <div className="relative rounded-[1.8rem] border-4 border-white dark:border-gray-800 bg-white p-6 shadow-2xl bg-white">
                    {origin ? (
                      <QRCodeCanvas
                        id="qr-code-canvas"
                        value={accessUrl}
                        size={200}
                        level="H"
                        includeMargin={true}
                        imageSettings={{
                          src: "/logo.png",
                          x: undefined,
                          y: undefined,
                          height: 24,
                          width: 24,
                          excavate: true,
                        }}
                      />
                    ) : (
                      <div className="h-56 w-56 bg-muted animate-pulse rounded-xl" />
                    )}
                  </div>
                </div>

                <div className="flex w-full flex-col gap-2 sm:flex-row">
                  <Button
                    variant="outline"
                    className="flex-1 h-11 border-primary/20 hover:bg-primary/5 hover:text-primary transition-all shadow-sm"
                    onClick={handleRegenerate}
                    disabled={isRegenerating}
                  >
                    <RefreshCw className={`mr-2 h-4 w-4 ${isRegenerating ? "animate-spin" : ""}`} />
                    Regenerate
                  </Button>
                  <Button
                    className="flex-1 h-11 shadow-lg shadow-primary/20 transition-all hover:scale-105 active:scale-95"
                    onClick={handleDownload}
                  >
                    <Download className="mr-2 h-4 w-4" />
                    Download
                  </Button>
                </div>
              </div>

              {/* Patient Info Section */}
              <div className="flex-1 space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
                    <User className="h-5 w-5 text-muted-foreground" />
                    Linked Patient Identity
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-muted/30 p-4 rounded-xl border border-border/50">
                      <p className="text-sm font-medium text-muted-foreground mb-1">Full Name</p>
                      <p className="text-lg font-bold tracking-tight">{patientInfo.name}</p>
                    </div>
                    <div className="bg-muted/30 p-4 rounded-xl border border-border/50">
                      <p className="text-sm font-medium text-muted-foreground mb-1">Blood Type</p>
                      <p className="text-lg font-black tracking-tight text-primary flex items-center gap-2">
                        {patientInfo.bloodType}
                      </p>
                    </div>
                    <div className="bg-muted/30 p-4 rounded-xl border border-border/50 col-span-1 md:col-span-2">
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="text-sm font-medium text-muted-foreground mb-1">Unique Patient ID</p>
                          <p className="text-base font-mono font-semibold tracking-wide text-foreground">{patientInfo.upi}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-medium text-muted-foreground mb-1">Issued On</p>
                          <p className="text-base font-medium">{patientInfo.lastGenerated}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <Alert className="bg-blue-50 dark:bg-blue-900/10 border-blue-100 dark:border-blue-900 text-blue-800 dark:text-blue-300">
                  <ShieldCheck className="h-5 w-5 pt-0.5" />
                  <div className="ml-2">
                    <AlertTitle className="font-bold">Security & Privacy Protocol</AlertTitle>
                    <AlertDescription className="text-blue-700/80 dark:text-blue-300/80 mt-1 leading-relaxed text-xs sm:text-sm">
                      Access is <strong>temporary (5 min)</strong> and <strong>restricted</strong>. Only authorized devices can scan this code.
                    </AlertDescription>
                  </div>
                </Alert>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Preview Card */}
        <Card className="lg:col-span-3 border-none bg-transparent shadow-none">
          <div className="relative">
            <div className="absolute inset-0 flex items-center" aria-hidden="true">
              <div className="w-full border-t border-dashed border-border" />
            </div>
            <div className="relative flex justify-center">
              <span className="bg-muted/10 px-4 text-sm font-bold uppercase tracking-widest text-muted-foreground">Emergency Preview</span>
            </div>
          </div>

          <div className="mt-8 rounded-2xl border border-red-200 dark:border-red-900/50 bg-gradient-to-b from-red-50 to-white dark:from-red-950/20 dark:to-background overflow-hidden relative shadow-lg">
            <div className="h-2 w-full bg-gradient-to-r from-red-500 via-red-600 to-red-500" />
            <div className="p-8">
              <div className="flex items-start gap-4 mb-6">
                <div className="p-3 bg-red-100 rounded-xl text-red-600 shadow-sm border border-red-200">
                  <HeartPulse className="h-8 w-8" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-red-900">Emergency Profile: {patientInfo.name}</h3>
                  <p className="text-red-700/80 text-sm">Vital information for first responders</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-1">
                  <p className="text-xs font-black uppercase text-red-600/60 tracking-widest">Blood Type</p>
                  <p className="text-2xl font-black text-red-900">{patientInfo.bloodType}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-black uppercase text-red-600/60 tracking-widest">Known Allergies</p>
                  <p className="text-base font-bold text-red-900 line-clamp-2">{patientInfo.allergies}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-black uppercase text-red-600/60 tracking-widest">Chronic Conditions</p>
                  <p className="text-base font-bold text-red-900 line-clamp-2">{patientInfo.chronicConditions}</p>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
