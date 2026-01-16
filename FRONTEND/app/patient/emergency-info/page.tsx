import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { EmergencyInfoForm } from "@/components/patient/emergency-info-form"

import { getMe } from "@/lib/actions/doctor"
import { getPatientEmergencyInfo, getPatientProfile } from "@/lib/actions/patient"
import { redirect } from "next/navigation"

export default async function EmergencyInfoPage() {
  const profile = await getMe()
  if (!profile || profile.role !== "PATIENT") {
    redirect("/login")
  }

  const patientId = profile.patient?.upi || profile.patient?.id?.toString()
  if (!patientId) redirect("/login")

  const emergencyInfo = await getPatientEmergencyInfo(patientId)
  const patient = await getPatientProfile(patientId)

  return (
    <div className="flex flex-col">
      <DashboardHeader title="Emergency Information" subtitle="Manage your critical health information" />

      <div className="p-6">
        <EmergencyInfoForm
          key={JSON.stringify(emergencyInfo)}
          patient={patient}
          initialEmergencyInfo={emergencyInfo}
        />
      </div>
    </div>
  )
}
