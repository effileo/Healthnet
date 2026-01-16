import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { RegisterDoctorForm } from "@/components/admin/register-doctor-form"

export default function RegisterDoctorPage() {
  return (
    <div className="flex flex-col">
      <DashboardHeader title="Register Doctor" subtitle="Create a new doctor account" />

      <div className="p-6">
        <RegisterDoctorForm />
      </div>
    </div>
  )
}
