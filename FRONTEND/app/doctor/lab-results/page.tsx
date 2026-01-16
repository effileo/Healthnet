import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { UploadLabResultForm } from "@/components/doctor/upload-lab-result-form"

export default function LabResultsPage() {
  return (
    <div className="flex flex-col">
      <DashboardHeader title="Lab Results" subtitle="Upload and manage laboratory results" />

      <div className="p-6">
        <UploadLabResultForm />
      </div>
    </div>
  )
}
