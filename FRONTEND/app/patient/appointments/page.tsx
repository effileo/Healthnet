import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { AppointmentsView } from "@/components/patient/appointments-view"
import { getMe } from "@/lib/actions/doctor"
import { getPatientAppointments } from "@/lib/actions/patient"
import { redirect } from "next/navigation"

export default async function AppointmentsPage() {
  const profile = await getMe()
  if (!profile || profile.role !== "PATIENT") {
    redirect("/login")
  }

  const patientId = profile.patient?.upi || profile.patient?.id?.toString()
  if (!patientId) {
    redirect("/login")
  }

  const appointments = await getPatientAppointments(patientId)

  return (
    <div className="flex flex-col">
      <DashboardHeader title="Appointments" subtitle="View your upcoming and past appointments" />

      <div className="p-6">
        <AppointmentsView appointments={appointments} />
      </div>
    </div>
  )
}
