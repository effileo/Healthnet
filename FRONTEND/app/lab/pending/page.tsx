import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { PendingTests } from "@/components/lab/pending-tests"

export default function PendingPage() {
  return (
    <div className="flex flex-col">
      <DashboardHeader title="Pending Tests" subtitle="Tests awaiting results upload" />

      <div className="p-6">
        <PendingTests />
      </div>
    </div>
  )
}
