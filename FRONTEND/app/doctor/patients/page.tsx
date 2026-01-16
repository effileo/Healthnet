import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { PatientsList } from "@/components/doctor/patients-list"

export default function PatientsPage() {
  return (
    <div className="flex flex-col">
      <DashboardHeader title="My Patients" subtitle="View and manage your assigned patients" />

      <div className="p-6">
        <PatientsList />
      </div>
    </div>
  )
}
