import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { LabResultsView } from "@/components/patient/lab-results-view"

import { getMe } from "@/lib/actions/doctor"
import { getPatientLabResults } from "@/lib/actions/patient"
import { redirect } from "next/navigation"

export default async function LabResultsPage() {
  const profile = await getMe()
  if (!profile || profile.role !== "PATIENT") {
    redirect("/login")
  }

  const patientId = profile.patient?.id?.toString()
  if (!patientId) {
    redirect("/login")
  }

  const labResults = await getPatientLabResults(patientId)

  return (
    <div className="flex flex-col">
      <DashboardHeader title="Lab Results" subtitle="View your laboratory test results" />

      <div className="p-6">
        <LabResultsView labResults={labResults} />
      </div>
    </div>
  )
}
