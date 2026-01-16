import type React from "react"
import { Sidebar } from "@/components/dashboard/sidebar"
import { getMe } from "@/lib/actions/admin"

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const user = await getMe().catch(() => null)
  const name = user ? `${user.firstName} ${user.lastName}` : "Admin User"

  return (
    <div className="min-h-screen bg-background">
      <Sidebar role="admin" userName={name} />
      <main className="md:ml-64">{children}</main>
    </div>
  )
}
