import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { AppointmentsList } from "@/components/doctor/appointments-list"

export default function AppointmentsPage() {
  return (
    <div className="flex flex-col">
      <DashboardHeader title="Appointments" subtitle="Manage your schedule" />

      <div className="p-6">
        <AppointmentsList />
      </div>
    </div>
  )
}
