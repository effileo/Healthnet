import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { PatientRecord } from "@/components/doctor/patient-record"

export default async function PatientRecordPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params

  return (
    <div className="flex flex-col">
      <DashboardHeader title="Patient Record" subtitle="Complete medical history and records" />

      <div className="p-6">
        <PatientRecord patientId={id} />
      </div>
    </div>
  )
}
