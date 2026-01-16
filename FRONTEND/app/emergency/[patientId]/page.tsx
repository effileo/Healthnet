"use client"

import { useParams } from "next/navigation"
import { useEffect, useState } from "react"
import { EmergencyInfoDisplay } from "@/components/emergency/emergency-info-display"
import { AccessDenied } from "@/components/emergency/access-denied"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Shield } from "lucide-react"
import Link from "next/link"

import { getPatientProfile, getEmergencyInfoPublic } from "@/lib/actions/patient"
import { PatientUser } from "@/lib/types"

export default function EmergencyPatientPage() {
  const params = useParams()
  const patientId = params.patientId as string
  const [state, setState] = useState<"loading" | "success" | "error">("loading")
  const [patient, setPatient] = useState<PatientUser | null>(null)
  const [publicInfo, setPublicInfo] = useState<any>(null)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  useEffect(() => {
    async function fetchData() {
      try {
        // Try public token lookup first
        try {
          console.log(`[Emergency] Attempting public lookup for: ${patientId}`)
          const data = await getEmergencyInfoPublic(patientId)
          if (data) {
            console.log(`[Emergency] Public lookup SUCCESS`)
            setPublicInfo(data)
            setState("success")
            return
          }
        } catch (e: any) {
          const remoteMsg = e.response?.data?.message || e.message
          console.error(`[Emergency] Public lookup FAILED:`, remoteMsg)

          // If the backend specifically said "Invalid or expired", we might want to stop here?
          // No, keep fallback for now just in case.
        }

        const data = await getPatientProfile(patientId)
        if (data) {
          setPatient(data)
          setState("success")
        } else {
          setState("error")
          setErrorMessage("Patient profile could not be retrieved.")
        }
      } catch (error: any) {
        console.error("Error fetching emergency data:", error)
        setState("error")
        setErrorMessage(error.response?.data?.message || error.message || "An unexpected error occurred.")
      }
    }

    if (patientId) {
      fetchData()
    }
  }, [patientId])

  if (state === "loading") {
    return (
      <div className="min-h-screen bg-gradient-to-b from-red-50 to-background dark:from-red-950/20 flex flex-col items-center justify-center">
        <div className="inline-block h-12 w-12 animate-spin rounded-full border-4 border-primary border-r-transparent" />
        <p className="mt-4 text-muted-foreground">Retrieving emergency information...</p>
      </div>
    )
  }

  if (state === "error" || (!patient && !publicInfo)) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-red-50 to-background dark:from-red-950/20 flex items-center justify-center p-4">
        <div className="max-w-md w-full">
          <AccessDenied
            message={errorMessage || `The identifier "${patientId}" is invalid or access was restricted. Please verify the QR code or ID.`}
          />
        </div>
      </div>
    )
  }

  const formatBloodType = (bt: string | undefined) => bt?.replace("_POS", "+").replace("_NEG", "-") || "O+"

  // Map either public info or patient profile
  const mappedInfo = publicInfo ? {
    patientName: publicInfo.patientIdentification.name,
    dateOfBirth: `DOB: ${publicInfo.patientIdentification.age} years old`,
    bloodType: formatBloodType(publicInfo.criticalAlerts.bloodType),
    allergies: publicInfo.criticalAlerts.allergies,
    currentMedications: publicInfo.criticalAlerts.activeDiagnoses.map((d: any) => `${d.condition}: ${d.medications}`),
    chronicConditions: publicInfo.criticalAlerts.activeDiagnoses.map((d: any) => d.condition),
    emergencyContacts: [
      {
        name: publicInfo.emergencyContact.name || "Contact",
        relationship: publicInfo.emergencyContact.relation || "Relative",
        phone: publicInfo.emergencyContact.phone || "N/A",
      }
    ],
    organDonor: false,
    specialInstructions: publicInfo.legalDirectives.medicalDirectives,
    lastUpdated: new Date().toLocaleDateString()
  } : {
    patientName: `${patient?.firstName} ${patient?.lastName}`,
    dateOfBirth: patient?.dateOfBirth ? new Date(patient.dateOfBirth).toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' }) : "Not Set",
    bloodType: formatBloodType(patient?.emergencyInfo?.bloodType || (patient as any)?.bloodType),
    allergies: patient?.allergies?.map(a => a.allergey) || [],
    currentMedications: [],
    chronicConditions: patient?.emergencyInfo?.chronicDiseases ? patient.emergencyInfo.chronicDiseases.split(",").map(s => s.trim()) : [],
    emergencyContacts: [
      {
        name: patient?.emergencyInfo?.emergencyContactName || patient?.emergencyContact?.name || "Not Set",
        relationship: patient?.emergencyInfo?.emergencyContactRelation || patient?.emergencyContact?.relationship || "Contact",
        phone: patient?.emergencyInfo?.emergencyContactPhone || patient?.emergencyContact?.phone || "N/A",
      }
    ],
    organDonor: false,
    specialInstructions: patient?.emergencyInfo?.medicalDirectives || "",
    lastUpdated: patient?.emergencyInfo ? new Date((patient.emergencyInfo as any).lastUpdatedAt || (patient.emergencyInfo as any).updatedAt).toLocaleDateString() : (patient ? new Date(patient.createdAt).toLocaleDateString() : "")
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-red-50 to-background dark:from-red-950/20">
      <main className="container py-8 max-w-5xl mx-auto px-4">
        <EmergencyInfoDisplay info={mappedInfo} />
      </main>
    </div>
  )
}
