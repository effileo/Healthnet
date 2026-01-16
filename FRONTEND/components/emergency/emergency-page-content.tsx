"use client"

import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import {
  Shield,
  ArrowLeft,
  Phone,
  Droplets,
  Activity,
  AlertCircle,
  CheckCircle2,
  HeartPulse,
  User,
  Calendar,
  MapPin,
  Lock
} from "lucide-react"
import { mockEmergencyInfo, mockPatients } from "@/lib/mock-data/data"
import Link from "next/link"

export function EmergencyPageContent() {
  const searchParams = useSearchParams()
  // Default to first patient for demo purposes if no ID provided
  const patientId = "P001"

  const currentEmergencyData = mockEmergencyInfo[patientId]
  const patient = mockPatients.find(p => p.id === currentEmergencyData.patientId)

  if (!patient || !currentEmergencyData) return null

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 font-sans">
      {/* Premium Header */}
      <header className="sticky top-0 z-50 bg-white dark:bg-slate-900 border-b shadow-sm/50 backdrop-blur-md bg-white/80 dark:bg-slate-900/80">
        <div className="w-full px-6 lg:px-12 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="bg-red-600 rounded-lg p-1.5 text-white">
              <HeartPulse className="h-5 w-5" />
            </div>
            <div>
              <span className="font-bold text-lg tracking-tight leading-none block">Medical ID</span>
              <span className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider block">Emergency Profile</span>
            </div>
          </div>
          <Button variant="ghost" size="sm" asChild className="text-muted-foreground hover:text-foreground font-medium">
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              <span className="hidden sm:inline">Return to Portal</span>
            </Link>
          </Button>
        </div>
      </header>

      <main className="w-full py-8 px-6 lg:px-12 animate-in fade-in slide-in-from-bottom-4 duration-700">

        {/* Status Banner */}
        <div className="mb-8 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between rounded-xl bg-blue-50 dark:bg-blue-900/20 p-4 border border-blue-100 dark:border-blue-900/50 text-blue-900 dark:text-blue-200">
          <div className="flex gap-3">
            <Shield className="h-5 w-5 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="font-bold text-sm">Vital Record Access Active</p>
              <p className="text-xs opacity-80 leading-relaxed max-w-xl">
                You are viewing a public emergency profile. Sensitive history remains encrypted. This access event has been logged for security.
              </p>
            </div>
          </div>
          <Badge variant="outline" className="bg-white/50 dark:bg-black/20 border-blue-200 dark:border-blue-800 text-xs shrink-0 whitespace-nowrap">
            <CheckCircle2 className="mr-1 h-3 w-3" /> User Verified
          </Badge>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left Column: Identity Card */}
          <div className="lg:col-span-4 space-y-6">

            {/* QR Code Card - Moved to Top */}
            <Card className="overflow-hidden border-none shadow-xl ring-1 ring-slate-200 dark:ring-slate-800 bg-white dark:bg-slate-900 relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 to-purple-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="p-4 border-b bg-muted/40 flex items-center gap-2 relative">
                <div className="h-4 w-4 text-blue-600">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="5" height="5" x="3" y="3" rx="1" /><rect width="5" height="5" x="16" y="3" rx="1" /><rect width="5" height="5" x="3" y="16" rx="1" /><path d="M21 16h-3a2 2 0 0 0-2 2v3" /><path d="M21 21v.01" /><path d="M12 7v3a2 2 0 0 1-2 2H7" /><path d="M3 12h.01" /><path d="M12 3h.01" /><path d="M12 16v.01" /><path d="M16 12h1" /><path d="M21 12v.01" /><path d="M12 21v-1" /></svg>
                </div>
                <span className="font-bold text-sm text-blue-900 dark:text-blue-100">Digital Access Pass</span>
                <Badge variant="secondary" className="ml-auto text-[10px] bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300">
                  LIVE
                </Badge>
              </div>
              <div className="p-8 flex flex-col items-center text-center relative">
                <div className="bg-white p-4 rounded-2xl border-2 border-dashed border-blue-200 shadow-sm mb-6 relative group-hover:scale-105 transition-transform duration-300">
                  <div className="absolute -inset-1 rounded-2xl bg-gradient-to-tr from-blue-500 to-purple-500 opacity-20 blur-sm" />
                  <svg viewBox="0 0 200 200" className="h-48 w-48 relative z-10">
                    <rect width="200" height="200" fill="white" />
                    <g fill="#1a1a1a">
                      <path d="M20,20 h50 v50 h-50 z M35,35 v20 h20 v-20 z" />
                      <path d="M130,20 h50 v50 h-50 z M145,35 v20 h20 v-20 z" />
                      <path d="M20,130 h50 v50 h-50 z M35,145 v20 h20 v-20 z" />
                      {/* Static pattern for stability */}
                      <rect x="70" y="20" width="10" height="10" /> <rect x="90" y="20" width="10" height="10" /> <rect x="110" y="30" width="10" height="10" />
                      <rect x="70" y="50" width="10" height="10" /> <rect x="100" y="50" width="10" height="10" /> <rect x="120" y="40" width="10" height="10" />
                      <rect x="20" y="80" width="10" height="10" /> <rect x="50" y="80" width="10" height="10" /> <rect x="140" y="80" width="10" height="10" />
                      <rect x="40" y="100" width="10" height="10" /> <rect x="80" y="100" width="10" height="10" /> <rect x="160" y="100" width="10" height="10" />
                      <rect x="30" y="120" width="10" height="10" /> <rect x="90" y="120" width="10" height="10" /> <rect x="150" y="120" width="10" height="10" />
                      <rect x="80" y="140" width="10" height="10" /> <rect x="110" y="140" width="10" height="10" /> <rect x="140" y="140" width="10" height="10" />
                      <rect x="90" y="160" width="10" height="10" /> <rect x="120" y="160" width="10" height="10" /> <rect x="170" y="160" width="10" height="10" />
                      <rect x="80" y="170" width="10" height="10" />
                    </g>
                    <circle cx="100" cy="100" r="16" fill="white" />
                    <g transform="translate(88, 88) scale(0.9)">
                      <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8z" fill="#DC2626" />
                      <path d="M12 6v12M6 12h12" stroke="#DC2626" strokeWidth="4" strokeLinecap="round" />
                    </g>
                  </svg>
                </div>
                <p className="text-sm font-bold text-foreground mb-1">Scan for Auth Access</p>
                <p className="text-[10px] text-muted-foreground/60 uppercase tracking-widest font-medium">Expires in 04:59</p>
              </div>
            </Card>

            <Card className="overflow-hidden border-none shadow-md ring-1 ring-slate-200 dark:ring-slate-800">
              <div className="bg-gradient-to-br from-slate-100 to-slate-50 dark:from-slate-800 dark:to-slate-900 p-8 flex flex-col items-center text-center border-b relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 rounded-bl-full" />

                <div className="h-28 w-28 rounded-full bg-white dark:bg-slate-800 p-1.5 shadow-xl mb-4 relative z-10">
                  {/* Avatar Placeholder */}
                  <div className="h-full w-full rounded-full bg-slate-100 dark:bg-slate-950 flex items-center justify-center text-slate-300">
                    <User className="h-12 w-12" />
                  </div>
                  <div className="absolute bottom-1 right-1 h-6 w-6 rounded-full bg-green-500 border-4 border-white dark:border-slate-800 shadow-sm" title="Active Profile" />
                </div>
                <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white mb-0.5">{patient.firstName} {patient.lastName}</h2>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/50 dark:bg-black/20 border border-slate-200 dark:border-slate-700 backdrop-blur-sm">
                  <MapPin className="h-3 w-3 text-slate-400" />
                  <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">Addis Ababa, ET</span>
                </div>
              </div>
              <div className="p-6 grid grid-cols-2 gap-4 bg-white dark:bg-slate-900">
                <div className="space-y-1">
                  <p className="text-[10px] font-bold uppercase text-muted-foreground tracking-widest">Date of Birth</p>
                  <p className="font-semibold text-sm flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-muted-foreground" />
                    {new Date(patient.dateOfBirth).toLocaleDateString()}
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-bold uppercase text-muted-foreground tracking-widest">Biological Sex</p>
                  <p className="font-semibold text-sm">Male</p>
                </div>
                <div className="col-span-2 pt-2">
                  <div className="rounded-xl bg-gradient-to-r from-red-50 to-white dark:from-red-950/20 dark:to-background border border-red-100 dark:border-red-900/40 p-3 flex items-center justify-between shadow-sm">
                    <div>
                      <p className="text-[10px] font-black uppercase text-red-600/80 tracking-widest mb-0.5">Blood Type</p>
                      <p className="text-2xl font-black text-red-600">{currentEmergencyData.bloodType}</p>
                    </div>
                    <div className="h-10 w-10 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                      <Droplets className="h-5 w-5 text-red-600" />
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="border-none shadow-md ring-1 ring-slate-200 dark:ring-slate-800">
              <CardContent className="p-0">
                <div className="p-4 border-b bg-muted/40 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-green-600" />
                    <span className="font-bold text-sm">Emergency Contact</span>
                  </div>
                </div>
                <div className="p-5 space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <p className="font-bold text-base">{currentEmergencyData.emergencyContact.name}</p>
                      <Badge variant="outline" className="text-[10px] uppercase">{currentEmergencyData.emergencyContact.relationship}</Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">Primary Contact</p>
                  </div>
                  <Button className="w-full font-bold shadow-green-500/20 shadow-lg bg-green-600 hover:bg-green-700 text-white" size="lg">
                    <Phone className="mr-2 h-4 w-4" />
                    Call {currentEmergencyData.emergencyContact.phone}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column: Medical Data */}
          <div className="lg:col-span-8 space-y-6">

            {/* Critical Alerts */}
            <div className="grid gap-4 sm:grid-cols-2">
              <Card className="border-l-4 border-l-red-500 shadow-md">
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <AlertCircle className="h-5 w-5 text-red-600" />
                    <h3 className="font-bold text-foreground">Critical Allergies</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {currentEmergencyData.allergies.map((allergy, i) => (
                      <Badge key={i} variant="destructive" className="rounded-md px-2.5 py-1 text-sm font-semibold shadow-sm">
                        {allergy}
                      </Badge>
                    ))}
                  </div>
                </div>
              </Card>

              <Card className="border-l-4 border-l-amber-500 shadow-md">
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <Activity className="h-5 w-5 text-amber-600" />
                    <h3 className="font-bold text-foreground">Conditions</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {currentEmergencyData.chronicConditions.map((condition, i) => (
                      <Badge key={i} variant="outline" className="rounded-md px-2.5 py-1 text-sm font-semibold border-amber-200 bg-amber-50 text-amber-800 dark:bg-amber-900/20 dark:border-amber-800 dark:text-amber-400">
                        {condition}
                      </Badge>
                    ))}
                  </div>
                </div>
              </Card>
            </div>

            {/* Medications & Notes */}
            <Card className="shadow-md">
              <CardHeader className="border-b bg-muted/20 pb-4">
                <CardTitle className="text-base font-bold flex items-center gap-2">
                  Currently Prescribed
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6 grid gap-4 sm:grid-cols-2">
                {currentEmergencyData.currentMedications.map((med, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 rounded-xl border bg-card hover:bg-muted/50 transition-colors">
                    <div className="mt-1 h-2 w-2 rounded-full bg-green-500 shrink-0 shadow-sm" />
                    <div>
                      <p className="font-bold text-sm text-foreground">{med.name}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{med.dosage} • {med.frequency}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <div className="rounded-xl bg-gradient-to-r from-red-50 to-white dark:from-red-950/20 dark:to-background border border-red-100 dark:border-red-900/30 p-6 shadow-inner">
              <h3 className="text-xs font-black uppercase tracking-widest text-red-600/70 mb-3 flex items-center gap-2">
                <Lock className="h-3 w-3" /> Medical Directive
              </h3>
              <p className="text-lg font-medium italic text-foreground/80 leading-relaxed">
                &quot;{currentEmergencyData.criticalNotes}&quot;
              </p>
            </div>

          </div>
        </div>
      </main>
    </div>
  )
}

