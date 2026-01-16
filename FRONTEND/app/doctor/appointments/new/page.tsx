import { Suspense } from "react"
import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { CreateAppointmentForm } from "@/components/doctor/create-appointment-form"

export default function NewAppointmentPage() {
  return (
    <div className="flex flex-col">
      <DashboardHeader title="Schedule Appointment" subtitle="Create a new appointment" />

      <div className="p-6">
        <Suspense fallback={<div>Loading...</div>}>
          <CreateAppointmentForm />
        </Suspense>
      </div>
    </div>
  )
}
