import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { LabHistory } from "@/components/lab/lab-history"

export default function HistoryPage() {
  return (
    <div className="flex flex-col">
      <DashboardHeader title="Lab Results History" subtitle="View all uploaded results" />

      <div className="p-6">
        <LabHistory />
      </div>
    </div>
  )
}
