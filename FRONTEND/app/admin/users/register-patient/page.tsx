import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { RegisterPatientForm } from "@/components/admin/register-patient-form"

export default function RegisterPatientPage() {
  return (
    <div className="flex flex-col">
      <DashboardHeader title="Register Patient" subtitle="Create a new patient account" />

      <div className="p-6">
        <RegisterPatientForm />
      </div>
    </div>
  )
}
