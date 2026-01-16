import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { AssignmentForm } from "@/components/admin/assignment-form"

export default function AssignmentsPage() {
  return (
    <div className="flex flex-col">
      <DashboardHeader title="Patient Assignments" subtitle="Manage doctor-patient relationships" />

      <div className="p-6">
        <AssignmentForm />
      </div>
    </div>
  )
}
