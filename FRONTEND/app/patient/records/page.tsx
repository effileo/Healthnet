import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { HealthRecords } from "@/components/patient/health-records"
import { getMe } from "@/lib/actions/doctor"
import { getPatientDiagnoses } from "@/lib/actions/patient"
import { redirect } from "next/navigation"

export default async function RecordsPage() {
  const profile = await getMe()
  if (!profile || profile.role !== "PATIENT") {
    redirect("/login")
  }

  const patientId = profile.patient?.upi || profile.patient?.id?.toString()
  if (!patientId) {
    redirect("/login")
  }

  const diagnoses = await getPatientDiagnoses(patientId)

  // Map backend Diagnosis to DetailedDiagnosis for UI
  const detailedDiagnoses: any[] = diagnoses.map(d => ({
    id: d.id,
    diagnosis_id: d.diagnosisId || `DIAG-${d.id}`,
    disease_name: d.disease_name || "General Diagnosis",
    symptoms: d.symptoms || "None reported",
    medications: d.medications || "None",
    suggestions: d.suggestions || "Follow doctor advice",
    conclusion: d.conclusion || "Checkup complete",
    doctor_id: d.doctorId?.toString() || "Unknown",
    doctor_name: d.doctor?.user ? `Dr. ${d.doctor.user.firstName} ${d.doctor.user.lastName}` : "Unknown Doctor",
    facility_name: d.facility?.name || "General Hospital",
    date: (d.createdAt || d.date) ? new Date(d.createdAt || d.date).toISOString() : new Date().toISOString(),
    status: d.severity === "CRITICAL" ? "active" : "ongoing",
    emergency_visible: d.emergencyVisibilty
  }))

  return (
    <div className="flex flex-col">
      <DashboardHeader title="Health Records" subtitle="View your medical history" />

      <div className="p-6">
        <HealthRecords diagnoses={detailedDiagnoses} />
      </div>
    </div>
  )
}
