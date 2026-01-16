import type React from "react"
import { Sidebar } from "@/components/dashboard/sidebar"
import { getMe } from "@/lib/actions/doctor"

export default async function PatientLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // Fetch real user data
  let profile;
  try {
    profile = await getMe();
  } catch (error) {
    // If not authenticated, redirect will happen in page.tsx
    profile = null;
  }

  const userName = profile ? `${profile.firstName} ${profile.lastName}` : "Guest";

  return (
    <div className="min-h-screen bg-background">
      <Sidebar role="patient" userName={userName} />
      <main className="md:ml-64">{children}</main>
    </div>
  )
}
