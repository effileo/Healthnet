import type React from "react"
import { Sidebar } from "@/components/dashboard/sidebar"

export default function LabLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar role="lab_technician" userName="Tigist Mengistu" />
      <main className="md:ml-64">{children}</main>
    </div>
  )
}
