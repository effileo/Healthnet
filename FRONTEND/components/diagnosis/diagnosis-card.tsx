"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
    Activity,
    Calendar,
    User,
    AlertCircle,
    Clock,
    CheckCircle2,
    ChevronRight,
    Trash2,
    Loader2
} from "lucide-react"
import Link from "next/link"
import api from "@/lib/api"
import { toast } from "sonner"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

// Extended Diagnosis type matching the user's requested schema
export interface DetailedDiagnosis {
    id: string | number
    diagnosis_id: string
    disease_name: string
    symptoms: string
    medications: string
    suggestions?: string
    conclusion?: string
    doctor_id: string
    doctor_name: string
    facility_id?: string
    date: string
    status: "active" | "ongoing" | "resolved" | "pending"
    emergency_visible: boolean
}

interface DiagnosisCardProps {
    diagnosis: DetailedDiagnosis
    baseUrl?: string
    showDelete?: boolean
    onDeleted?: () => void
}

const statusConfig = {
    active: { color: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400", icon: AlertCircle },
    ongoing: { color: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400", icon: Clock },
    resolved: { color: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400", icon: CheckCircle2 },
    pending: { color: "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400", icon: Activity },
}

export function DiagnosisCard({ diagnosis, baseUrl = "/doctor/records", showDelete = false, onDeleted }: DiagnosisCardProps) {
    const [isDeleting, setIsDeleting] = useState(false)
    const StatusIcon = statusConfig[diagnosis.status]?.icon || Activity

    const handleDelete = async (e: React.MouseEvent) => {
        e.preventDefault()
        e.stopPropagation()

        setIsDeleting(true)
        try {
            await api.delete(`diagnosis/${diagnosis.id}`)
            toast.success("Diagnosis deleted successfully")
            if (onDeleted) onDeleted()
        } catch (error: any) {
            console.error("Failed to delete diagnosis", error)
            const errorMsg = error.response?.data?.message || error.message || "Unknown error"
            toast.error(`Deletion failed: ${errorMsg}`)
        } finally {
            setIsDeleting(false)
        }
    }

    return (
        <Link href={`${baseUrl}/${diagnosis.id}`}>
            <Card className="cursor-pointer transition-all hover:scale-[1.01] hover:shadow-md border-l-4 group" style={{ borderLeftColor: diagnosis.status === 'active' ? '#ef4444' : diagnosis.status === 'ongoing' ? '#3b82f6' : '#22c55e' }}>
                <CardContent className="p-5">
                    <div className="flex items-center justify-between">
                        <div className="space-y-1.5">
                            <div className="flex items-center gap-2">
                                <h4 className="font-bold text-lg text-foreground group-hover:text-primary transition-colors">
                                    {diagnosis.disease_name}
                                </h4>
                                <Badge variant="secondary" className={statusConfig[diagnosis.status]?.color}>
                                    {diagnosis.status}
                                </Badge>
                                {diagnosis.emergency_visible && (
                                    <Badge variant="outline" className="border-red-200 text-red-600 bg-red-50 dark:bg-red-900/10">
                                        Emergency Visible
                                    </Badge>
                                )}
                            </div>
                            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                <span className="flex items-center gap-1.5">
                                    <Calendar className="h-3.5 w-3.5" />
                                    {new Date(diagnosis.date).toLocaleDateString()}
                                </span>
                                <span className="flex items-center gap-1.5">
                                    <User className="h-3.5 w-3.5" />
                                    {diagnosis.doctor_name}
                                </span>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            {showDelete && (
                                <div onClick={(e) => {
                                    e.preventDefault()
                                    e.stopPropagation()
                                }}>
                                    <AlertDialog>
                                        <AlertDialogTrigger asChild>
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                className="h-8 w-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                                                disabled={isDeleting}
                                            >
                                                {isDeleting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
                                            </Button>
                                        </AlertDialogTrigger>
                                        <AlertDialogContent onClick={(e) => e.stopPropagation()}>
                                            <AlertDialogHeader>
                                                <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                                                <AlertDialogDescription>
                                                    This action cannot be undone. This will permanently delete the diagnosis record.
                                                </AlertDialogDescription>
                                            </AlertDialogHeader>
                                            <AlertDialogFooter>
                                                <AlertDialogCancel onClick={(e) => e.stopPropagation()}>Cancel</AlertDialogCancel>
                                                <AlertDialogAction asChild>
                                                    <Button
                                                        variant="destructive"
                                                        disabled={isDeleting}
                                                        onClick={(e) => {
                                                            e.preventDefault()
                                                            e.stopPropagation()
                                                            handleDelete(e)
                                                        }}
                                                    >
                                                        {isDeleting ? (
                                                            <>
                                                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                                                Deleting...
                                                            </>
                                                        ) : (
                                                            "Delete"
                                                        )}
                                                    </Button>
                                                </AlertDialogAction>
                                            </AlertDialogFooter>
                                        </AlertDialogContent>
                                    </AlertDialog>
                                </div>
                            )}
                            <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:translate-x-1 transition-transform" />
                        </div>
                    </div>

                    <div className="mt-4 pl-3 border-l-2 border-muted">
                        <p className="text-sm text-muted-foreground line-clamp-2">
                            <span className="font-medium text-foreground">Symptoms: </span>
                            {diagnosis.symptoms}
                        </p>
                    </div>
                </CardContent>
            </Card>
        </Link>
    )
}
