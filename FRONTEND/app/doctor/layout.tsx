import type React from "react"
import { Sidebar } from "@/components/dashboard/sidebar"

export default function DoctorLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar role="doctor" userName="Dr. Hana Tesfaye" />
      <main className="md:ml-64">{children}</main>
    </div>
  )
}
