import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { ProfileForm } from "@/components/patient/profile-form"
import { getMe } from "@/lib/actions/doctor"
import { redirect } from "next/navigation"

export default async function ProfilePage() {
  const profile = await getMe()
  if (!profile || profile.role !== "PATIENT") {
    redirect("/login")
  }

  return (
    <div className="flex flex-col">
      <DashboardHeader title="My Profile" subtitle="Manage your personal information" />

      <div className="p-6">
        <ProfileForm profile={profile} />
      </div>
    </div>
  )
}
