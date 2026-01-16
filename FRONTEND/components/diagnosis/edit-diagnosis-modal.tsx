"use client"

import { useState } from "react"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { DetailedDiagnosis } from "./diagnosis-card"
import { Loader2 } from "lucide-react"
import api from "@/lib/api"
import { toast } from "sonner"
import { useRouter } from "next/navigation"

interface EditDiagnosisModalProps {
    diagnosis: DetailedDiagnosis
    isOpen: boolean
    onOpenChange: (open: boolean) => void
    onSuccess?: () => void
}

export function EditDiagnosisModal({ diagnosis, isOpen, onOpenChange, onSuccess }: EditDiagnosisModalProps) {
    const [isSubmitting, setIsSubmitting] = useState(false)
    const router = useRouter()
    const [formData, setFormData] = useState({
        disease_name: diagnosis.disease_name,
        symptoms: diagnosis.symptoms,
        medications: diagnosis.medications,
        suggestions: diagnosis.suggestions || "",
        conclusion: diagnosis.conclusion || "",
    })

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsSubmitting(true)
        try {
            const res = await api.patch(`/diagnosis/${diagnosis.id}`, formData)
            if (res.data.success) {
                toast.success("Diagnosis updated successfully")
                onOpenChange(false)
                if (onSuccess) onSuccess()
                router.refresh()
            }
        } catch (error: any) {
            console.error("Failed to update diagnosis:", error)
            toast.error(error.response?.data?.message || "Failed to update diagnosis")
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <Dialog open={isOpen} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[600px]">
                <DialogHeader>
                    <DialogTitle>Edit Diagnosis Record</DialogTitle>
                    <DialogDescription>
                        Update the clinical record for this diagnosis.
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4 py-4">
                    <div className="space-y-2">
                        <Label htmlFor="disease_name">Diagnosis/Disease Name</Label>
                        <Input
                            id="disease_name"
                            value={formData.disease_name}
                            onChange={(e) => setFormData({ ...formData, disease_name: e.target.value })}
                            required
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="symptoms">Symptoms</Label>
                        <Textarea
                            id="symptoms"
                            value={formData.symptoms}
                            onChange={(e) => setFormData({ ...formData, symptoms: e.target.value })}
                            rows={3}
                            required
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="medications">Prescribed Treatment/Medications</Label>
                        <Textarea
                            id="medications"
                            value={formData.medications}
                            onChange={(e) => setFormData({ ...formData, medications: e.target.value })}
                            rows={3}
                            required
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="suggestions">Doctor's Suggestions & Lifestyle</Label>
                        <Textarea
                            id="suggestions"
                            value={formData.suggestions}
                            onChange={(e) => setFormData({ ...formData, suggestions: e.target.value })}
                            rows={2}
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="conclusion">Medical Conclusion</Label>
                        <Textarea
                            id="conclusion"
                            value={formData.conclusion}
                            onChange={(e) => setFormData({ ...formData, conclusion: e.target.value })}
                            rows={2}
                        />
                    </div>
                    <DialogFooter>
                        <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                            Cancel
                        </Button>
                        <Button type="submit" disabled={isSubmitting}>
                            {isSubmitting ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Updating...
                                </>
                            ) : (
                                "Save Changes"
                            )}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    )
}
