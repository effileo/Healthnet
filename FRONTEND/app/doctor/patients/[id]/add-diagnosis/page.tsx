import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { AddDiagnosisForm } from "@/components/doctor/add-diagnosis-form"
import { cookies } from "next/headers"

async function getPatient(patientId: string) {
  const cookieStore = await cookies()
  const token = cookieStore.get("healthnet_token")?.value

  const res = await fetch(`http://localhost:8000/api/v1/patients/${patientId}`, {
    headers: {
      'Cookie': `healthnet_token=${token}`
    },
    cache: 'no-store'
  })

  if (!res.ok) return null
  const data = await res.json()
  return data.patient
}

export default async function AddDiagnosisPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const patient = await getPatient(id)
  const patientName = patient ? `${patient.user.firstName} ${patient.user.lastName}` : "Patient"

  return (
    <div className="flex flex-col">
      <DashboardHeader title="Add Diagnosis" subtitle="Record new diagnosis and treatment" />

      <div className="p-6">
        <AddDiagnosisForm patientId={id} patientName={patientName} />
      </div>
    </div>
  )
}
