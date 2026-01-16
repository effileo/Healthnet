import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { DiagnosisDetailView } from "@/components/diagnosis/diagnosis-detail-view"
import { DetailedDiagnosis } from "@/components/diagnosis/diagnosis-card"
import { cookies } from "next/headers"

async function getDiagnosis(id: string): Promise<DetailedDiagnosis | null> {
    try {
        const cookieStore = await cookies()
        const token = cookieStore.get("healthnet_token")?.value

        const res = await fetch(`http://localhost:8000/api/v1/diagnosis/${id}`, {
            headers: {
                'Cookie': `healthnet_token=${token}`
            },
            cache: 'no-store'
        })

        if (!res.ok) return null

        const data = await res.json()
        const diagnosis = data.data

        // Transform to match DetailedDiagnosis interface
        return {
            id: diagnosis.id,
            diagnosis_id: `DIAG-${diagnosis.id}`,
            disease_name: diagnosis.disease_name,
            symptoms: diagnosis.symptoms,
            medications: diagnosis.medications,
            suggestions: diagnosis.suggestions,
            conclusion: diagnosis.conclusion,
            doctor_id: diagnosis.doctor?.id || '',
            doctor_name: diagnosis.doctor?.user
                ? `${diagnosis.doctor.user.firstName} ${diagnosis.doctor.user.lastName}`
                : 'Unknown Doctor',
            facility_id: diagnosis.facility?.id,
            date: diagnosis.createdAt || new Date().toISOString(),
            status: 'active' as const,
            emergency_visible: diagnosis.emergencyVisibilty || false
        }
    } catch (error) {
        console.error('Error fetching diagnosis:', error)
        return null
    }
}

export default async function DoctorRecordDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params
    const diagnosis = await getDiagnosis(id)

    if (!diagnosis) {
        return (
            <div className="flex flex-col">
                <DashboardHeader title="Clinical Record" subtitle="Detailed diagnosis review" />
                <div className="p-6">
                    <p className="text-center text-muted-foreground">Diagnosis not found</p>
                </div>
            </div>
        )
    }

    return (
        <div className="flex flex-col">
            <DashboardHeader title="Clinical Record" subtitle="Detailed diagnosis review" />
            <div className="p-6">
                <DiagnosisDetailView diagnosis={diagnosis} backUrl="/doctor/patients" userRole="doctor" />
            </div>
        </div>
    )
}
