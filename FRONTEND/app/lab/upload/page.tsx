import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { UploadResultForm } from "@/components/lab/upload-result-form"

export default function UploadPage() {
  return (
    <div className="flex flex-col">
      <DashboardHeader title="Upload Lab Result" subtitle="Upload and link test results to patients" />

      <div className="p-6">
        <UploadResultForm />
      </div>
    </div>
  )
}
