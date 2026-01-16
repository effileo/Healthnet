"use client"

import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
    FileText,
    Search,
    Filter,
    Plus,
    ArrowRight,
    User,
    Loader2
} from "lucide-react"
import Link from "next/link"
import { useState, useEffect } from "react"
import api from "@/lib/api"
import { toast } from "sonner"

const severityColors: Record<string, string> = {
    critical: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300 border-red-200 dark:border-red-800",
    moderate: "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300 border-amber-200 dark:border-amber-800",
    low: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300 border-green-200 dark:border-green-800",
}

interface Diagnosis {
    id: number
    condition: string
    severity: string
    date: string
    notes: string
    treatment: string
    patientId: number
    patientName: string
    patientUpi: string
}

export default function DoctorDiagnosesPage() {
    const [searchTerm, setSearchTerm] = useState("")
    const [diagnoses, setDiagnoses] = useState<Diagnosis[]>([])
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        const fetchDiagnoses = async () => {
            try {
                const res = await api.get("my-diagnoses")
                if (res.data.success) {
                    const mappedData = res.data.data.map((item: any) => ({
                        id: item.id,
                        condition: item.disease_name,
                        severity: (item.severity || "low").toLowerCase(),
                        date: new Date(item.createdAt).toLocaleDateString(),
                        notes: item.conclusion || item.symptoms, // Fallback to symptoms if conclusion is empty
                        treatment: item.medications,
                        patientId: item.patientId,
                        patientName: item.patient?.user ? `${item.patient.user.firstName} ${item.patient.user.lastName}` : "Unknown",
                        patientUpi: item.patient?.upi || "N/A"
                    }))
                    setDiagnoses(mappedData)
                }
            } catch (error) {
                console.error("Error fetching diagnoses:", error)
                toast.error("Failed to load diagnoses")
            } finally {
                setIsLoading(false)
            }
        }

        fetchDiagnoses()
    }, [])

    const filteredDiagnoses = diagnoses.filter(item =>
        item.condition.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.patientName.toLowerCase().includes(searchTerm.toLowerCase())
    )

    return (
        <div className="flex flex-col min-h-screen bg-muted/10">
            <DashboardHeader
                title="Clinical Diagnoses"
                subtitle="Manage and review patient diagnosis records"
            />

            <div className="p-6 space-y-6 max-w-[1600px] mx-auto w-full">
                {/* Actions Bar */}
                <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
                    <div className="flex gap-2 w-full sm:w-auto">
                        <div className="relative w-full sm:w-[300px]">
                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input
                                placeholder="Search diagnoses or patients..."
                                className="pl-9 bg-background"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        <Button variant="outline" size="icon">
                            <Filter className="h-4 w-4" />
                        </Button>
                    </div>
                    <Button className="bg-primary shadow-lg shadow-primary/20" asChild>
                        <Link href="/doctor/patients">
                            <Plus className="mr-2 h-4 w-4" />
                            New Diagnosis
                        </Link>
                    </Button>
                </div>

                <Card className="border-border/50 shadow-sm">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <FileText className="h-5 w-5 text-primary" />
                            Recent Diagnoses
                        </CardTitle>
                        <CardDescription>
                            Showing {filteredDiagnoses.length} records
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        {isLoading ? (
                            <div className="flex justify-center py-12">
                                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                            </div>
                        ) : filteredDiagnoses.length > 0 ? (
                            <div className="space-y-4">
                                {filteredDiagnoses.map((record) => (
                                    <div
                                        key={record.id}
                                        className="group flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-xl border border-border/50 p-4 transition-all hover:bg-muted/30 hover:border-primary/20"
                                    >
                                        <div className="flex items-start gap-4">
                                            <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                                                <FileText className="h-5 w-5" />
                                            </div>
                                            <div className="space-y-1">
                                                <div className="flex items-center gap-2">
                                                    <h4 className="font-bold text-lg text-foreground">{record.condition}</h4>
                                                    <Badge variant="outline" className={`capitalize ${severityColors[record.severity] || "border-slate-200"}`}>
                                                        {record.severity}
                                                    </Badge>
                                                </div>
                                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                                    <User className="h-3.5 w-3.5" />
                                                    <span className="font-medium text-foreground">{record.patientName}</span>
                                                    <span className="text-xs">({record.patientUpi})</span>
                                                    <span>•</span>
                                                    <span>{record.date}</span>
                                                </div>
                                                {record.notes && (
                                                    <p className="text-sm text-muted-foreground line-clamp-1 italic">
                                                        &quot;{record.notes}&quot;
                                                    </p>
                                                )}
                                            </div>
                                        </div>

                                        <div className="flex flex-col md:items-end gap-2 shrink-0">
                                            <div className="text-sm">
                                                <span className="font-semibold text-muted-foreground text-xs uppercase tracking-wide">Treatment: </span>
                                                <span className="font-medium text-foreground">{record.treatment}</span>
                                            </div>
                                            <Button variant="ghost" size="sm" asChild className="md:w-auto w-full justify-start md:justify-end text-primary hover:text-primary hover:bg-primary/10">
                                                <Link href={`/doctor/patients/${record.patientUpi}`}>
                                                    View Patient Record <ArrowRight className="ml-2 h-4 w-4" />
                                                </Link>
                                            </Button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="py-12 text-center">
                                <p className="text-muted-foreground">No diagnosis records found matching your search.</p>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
