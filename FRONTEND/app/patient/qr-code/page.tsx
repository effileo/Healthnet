import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { QRCodeView } from "@/components/patient/qr-code-view"

import { getMe } from "@/lib/actions/doctor"
import { redirect } from "next/navigation"

export default async function QRCodePage() {
  const profile = await getMe()
  if (!profile || profile.role !== "PATIENT") {
    redirect("/login")
  }

  // Map the backend User profile to the PatientUser type expected by components
  const formattedProfile = {
    ...profile,
    upi: profile.patient?.upi,
    bloodType: profile.patient?.emergencyInfo?.bloodType || profile.patient?.bloodType || "O+",
    dateOfBirth: profile.patient?.dob,
    emergencyInfo: profile.patient?.emergencyInfo,
    allergies: profile.patient?.allergies,
    emergencyContact: {
      name: profile.patient?.emergencyInfo?.emergencyContactName || "Not set",
      phone: profile.patient?.emergencyInfo?.emergencyContactPhone || "Not set",
      relationship: profile.patient?.emergencyInfo?.emergencyContactRelation || "Not set"
    }
  };

  return (
    <div className="flex flex-col">
      <DashboardHeader title="My QR Code" subtitle="Emergency access QR code" />

      <div className="p-6">
        <QRCodeView profile={formattedProfile as any} />
      </div>
    </div>
  )
}
