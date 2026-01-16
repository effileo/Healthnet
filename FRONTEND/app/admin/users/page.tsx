import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { UsersTable } from "@/components/admin/users-table"
import { Button } from "@/components/ui/button"
import { UserPlus } from "lucide-react"
import Link from "next/link"

export default function UsersPage() {
  return (
    <div className="flex flex-col">
      <DashboardHeader title="User Management" subtitle="Manage all system users" />

      <div className="p-6 space-y-6">
        <div className="flex justify-end gap-4">
          <Button asChild>
            <Link href="/admin/users/register-patient">
              <UserPlus className="mr-2 h-4 w-4" />
              Register Patient
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/admin/users/register-doctor">
              <UserPlus className="mr-2 h-4 w-4" />
              Register Doctor
            </Link>
          </Button>
        </div>

        <UsersTable />
      </div>
    </div>
  )
}
