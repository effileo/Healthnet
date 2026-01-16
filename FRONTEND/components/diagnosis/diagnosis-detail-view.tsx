"use client"

import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
    Activity,
    Calendar,
    User,
    FileText,
    Pill,
    Stethoscope,
    Building2,
    CheckCircle2,
    Clock,
    ArrowLeft,
    AlertCircle
} from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { DetailedDiagnosis } from "@/components/diagnosis/diagnosis-card"
import { EditDiagnosisModal } from "./edit-diagnosis-modal"
import { useState } from "react"

interface DiagnosisDetailViewProps {
    diagnosis: DetailedDiagnosis
    backUrl: string
    userRole?: "doctor" | "patient"
}

const statusConfig = {
    active: { color: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400", icon: AlertCircle },
    ongoing: { color: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400", icon: Clock },
    resolved: { color: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400", icon: CheckCircle2 },
    pending: { color: "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400", icon: Activity },
}

export function DiagnosisDetailView({ diagnosis, backUrl, userRole = "patient" }: DiagnosisDetailViewProps) {
    const router = useRouter()
    const [isEditModalOpen, setIsEditModalOpen] = useState(false)
    const StatusIcon = statusConfig[diagnosis.status]?.icon || Activity

    return (
        <div className="space-y-6 max-w-5xl mx-auto">
            <Button variant="ghost" className="mb-4 pl-0 hover:bg-transparent hover:text-primary" onClick={() => router.push(backUrl)}>
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Records
            </Button>

            <div className="grid gap-6 lg:grid-cols-3">
                {/* Main Content */}
                <div className="lg:col-span-2 space-y-6">
                    <Card className="overflow-hidden border-t-4" style={{ borderTopColor: diagnosis.status === 'active' ? '#ef4444' : diagnosis.status === 'ongoing' ? '#3b82f6' : '#22c55e' }}>
                        <CardHeader className="bg-muted/10 pb-8">
                            <div className="flex items-start justify-between">
                                <div className="space-y-1">
                                    <div className="flex items-center gap-2">
                                        <CardTitle className="text-3xl font-bold">{diagnosis.disease_name}</CardTitle>
                                    </div>
                                    <CardDescription className="text-lg">
                                        Diagnosis ID: <span className="font-mono text-foreground font-medium">{diagnosis.diagnosis_id}</span>
                                    </CardDescription>
                                </div>
                                <Badge className={`px-4 py-1.5 text-sm font-bold flex items-center gap-1.5 ${statusConfig[diagnosis.status]?.color}`}>
                                    <StatusIcon className="h-4 w-4" />
                                    {diagnosis.status.toUpperCase()}
                                </Badge>
                            </div>
                        </CardHeader>
                        <CardContent className="pt-8 space-y-8">
                            {/* Symptoms */}
                            <section className="space-y-3">
                                <h3 className="flex items-center gap-2 text-xl font-bold text-foreground border-b pb-2">
                                    <Activity className="h-5 w-5 text-blue-500" />
                                    Clinical Presentation (Symptoms)
                                </h3>
                                <div className="bg-blue-50/50 dark:bg-blue-900/10 p-5 rounded-xl text-base leading-relaxed border border-blue-100 dark:border-blue-800">
                                    {diagnosis.symptoms}
                                </div>
                            </section>

                            {/* Suggestions / Lifestyle */}
                            {diagnosis.suggestions && (
                                <section className="space-y-3">
                                    <h3 className="flex items-center gap-2 text-xl font-bold text-foreground border-b pb-2">
                                        <FileText className="h-5 w-5 text-amber-500" />
                                        Doctor's Suggestions & Lifestyle
                                    </h3>
                                    <div className="bg-amber-50/50 dark:bg-amber-900/10 p-5 rounded-xl text-base leading-relaxed border border-amber-100 dark:border-amber-800">
                                        {diagnosis.suggestions}
                                    </div>
                                </section>
                            )}

                            {/* Conclusion */}
                            {diagnosis.conclusion && (
                                <section className="space-y-3">
                                    <h3 className="flex items-center gap-2 text-xl font-bold text-foreground border-b pb-2">
                                        <CheckCircle2 className="h-5 w-5 text-green-600" />
                                        Medical Conclusion
                                    </h3>
                                    <div className="bg-green-50/50 dark:bg-green-900/10 p-5 rounded-xl text-base leading-relaxed border border-green-100 dark:border-green-800 font-medium">
                                        {diagnosis.conclusion}
                                    </div>
                                </section>
                            )}
                        </CardContent>
                    </Card>
                </div>

                {/* Sidebar Info */}
                <div className="space-y-6">
                    {/* Metadata Card */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-lg flex items-center gap-2">
                                <Stethoscope className="h-5 w-5 text-primary" />
                                Medical Details
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center shrink-0">
                                    <User className="h-5 w-5 text-muted-foreground" />
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-muted-foreground">Diagnosed By</p>
                                    <p className="font-bold text-base">{diagnosis.doctor_name}</p>
                                    <p className="text-xs text-muted-foreground mt-0.5">ID: {diagnosis.doctor_id}</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center shrink-0">
                                    <Calendar className="h-5 w-5 text-muted-foreground" />
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-muted-foreground">Date of Diagnosis</p>
                                    <p className="font-bold text-base">{new Date(diagnosis.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                                </div>
                            </div>

                            {diagnosis.facility_id && (
                                <div className="flex items-start gap-4">
                                    <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center shrink-0">
                                        <Building2 className="h-5 w-5 text-muted-foreground" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-muted-foreground">Facility</p>
                                        <p className="font-bold text-base">{diagnosis.facility_id}</p>
                                    </div>
                                </div>
                            )}

                            {diagnosis.emergency_visible && (
                                <div className="pt-4 border-t">
                                    <Badge variant="outline" className="w-full justify-center py-2 bg-red-50 text-red-600 border-red-200 dark:bg-red-900/20 dark:border-red-800">
                                        <AlertCircle className="mr-2 h-4 w-4" />
                                        Visible in Emergency Profile
                                    </Badge>
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    {/* Medications Card (Sidebar for prominence) */}
                    <Card className="border-purple-200 dark:border-purple-900 bg-purple-50/30 dark:bg-purple-900/5">
                        <CardHeader>
                            <CardTitle className="text-lg flex items-center gap-2 text-purple-700 dark:text-purple-400">
                                <Pill className="h-5 w-5" />
                                Prescribed Treatment
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="bg-white dark:bg-background rounded-lg p-4 border shadow-sm text-sm leading-relaxed whitespace-pre-wrap font-medium">
                                {diagnosis.medications}
                            </div>
                        </CardContent>
                    </Card>

                    {userRole === "doctor" && (
                        <>
                            <Button className="w-full" onClick={() => setIsEditModalOpen(true)}>
                                Edit Diagnosis Record
                            </Button>
                            <EditDiagnosisModal
                                diagnosis={diagnosis}
                                isOpen={isEditModalOpen}
                                onOpenChange={setIsEditModalOpen}
                            />
                        </>
                    )}
                </div>
            </div>
        </div>
    )
}
