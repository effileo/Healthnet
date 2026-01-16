import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { DiagnosisDetailView } from "@/components/diagnosis/diagnosis-detail-view"
import { getDiagnosisById } from "@/lib/actions/patient"
import { redirect } from "next/navigation"

export default async function RecordDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params
    let rawDiagnosis;

    try {
        rawDiagnosis = await getDiagnosisById(id)
    } catch (e) {
        console.error("Failed to fetch diagnosis:", e);
        redirect("/patient/records")
    }

    if (!rawDiagnosis) {
        redirect("/patient/records")
    }

    // Map backend Diagnosis to DetailedDiagnosis for UI
    const diagnosis: any = {
        id: rawDiagnosis.id,
        diagnosis_id: rawDiagnosis.diagnosisId || `DIAG-${rawDiagnosis.id}`,
        disease_name: rawDiagnosis.disease_name || "General Diagnosis",
        symptoms: rawDiagnosis.symptoms || "None reported",
        medications: rawDiagnosis.medications || "None",
        suggestions: rawDiagnosis.suggestions || "Follow doctor advice",
        conclusion: rawDiagnosis.conclusion || "Checkup complete",
        doctor_id: rawDiagnosis.doctorId?.toString() || "Unknown",
        doctor_name: rawDiagnosis.doctor?.user ? `Dr. ${rawDiagnosis.doctor.user.firstName} ${rawDiagnosis.doctor.user.lastName}` : "Unknown Doctor",
        facility_name: (rawDiagnosis as any).facility?.name || "General Hospital",
        date: (rawDiagnosis.createdAt || (rawDiagnosis as any).date) ? new Date(rawDiagnosis.createdAt || (rawDiagnosis as any).date).toISOString() : new Date().toISOString(),
        status: rawDiagnosis.severity === "CRITICAL" ? "active" : "ongoing",
        emergency_visible: rawDiagnosis.emergencyVisibilty
    }

    return (
        <div className="flex flex-col">
            <DashboardHeader title="Diagnosis Details" subtitle="Full breakdown of medical record" />
            <div className="p-6">
                <DiagnosisDetailView diagnosis={diagnosis} backUrl="/patient/records" userRole="patient" />
            </div>
        </div>
    )
}
