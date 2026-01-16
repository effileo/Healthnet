"use client"

import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
    User,
    Save,
    RotateCcw,
    Loader2
} from "lucide-react"
import { useState, useEffect } from "react"
import api from "@/lib/api"
import { toast } from "sonner"
import { ChangePasswordForm } from "@/components/dashboard/change-password-form"
import { Shield } from "lucide-react"

export default function DoctorSettings() {
    const [isLoading, setIsLoading] = useState(true)
    const [isSaving, setIsSaving] = useState(false)
    const [isEditing, setIsEditing] = useState(false)
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        specialization: "",
        licenseNo: "",
        bio: "" // Kept for UI completeness, though strictly not in DB yet
    })

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const res = await api.get("me")
                if (res.data.success) {
                    const profile = res.data.profile
                    setFormData({
                        firstName: profile.firstName || "",
                        lastName: profile.lastName || "",
                        specialization: profile.specialization || "",
                        licenseNo: profile.licenseNo || "",
                        bio: profile.bio || ""
                    })
                }
            } catch (error) {
                console.error("Error fetching profile:", error)
                toast.error("Failed to load profile")
            } finally {
                setIsLoading(false)
            }
        }
        fetchProfile()
    }, [])

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.id]: e.target.value })
    }

    const handleSave = async () => {
        setIsSaving(true)
        try {
            const res = await api.patch("profile", { // Note: Route prefix is /api/v1, so this becomes /api/v1/profile
                firstName: formData.firstName,
                lastName: formData.lastName,
                specialization: formData.specialization,
                licenseNo: formData.licenseNo,
                bio: formData.bio
            })

            if (res.data.success) {
                toast.success("Profile updated successfully")
            } else {
                toast.error(res.data.message || "Failed to update profile")
            }
        } catch (error) {
            console.error("Error updating profile:", error)
            toast.error("An error occurred while saving")
        } finally {
            setIsSaving(false)
        }
    }

    if (isLoading) {
        return (
            <div className="flex justify-center items-center min-h-screen">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        )
    }

    return (
        <div className="flex flex-col min-h-screen bg-muted/10">
            <DashboardHeader
                title="Practitioner Settings"
                subtitle="Manage your professional profile and consultation preferences."
            />

            <div className="p-6 space-y-8 max-w-[1200px] mx-auto w-full">
                <div className="grid gap-6 md:grid-cols-4">
                    {/* Navigation Sidebar (Local) - Simplified as requested */}
                    <div className="space-y-1">
                        <Button variant="secondary" className="w-full justify-start gap-3 font-bold">
                            <User className="h-4 w-4" /> Personal Profile
                        </Button>
                    </div>

                    {/* Main Content */}
                    <div className="md:col-span-3 space-y-6">
                        {/* Tab Selective Rendering */}
                        <div className="flex gap-2 border-b mb-4">
                            <Button
                                variant={!isEditing ? "ghost" : "link"}
                                onClick={() => setIsEditing(false)}
                                className={!isEditing ? "border-b-2 border-primary rounded-none" : ""}
                            >
                                Professional Profile
                            </Button>
                            <Button
                                variant={isEditing ? "ghost" : "link"}
                                onClick={() => setIsEditing(true)}
                                className={isEditing ? "border-b-2 border-primary rounded-none" : ""}
                            >
                                Security Settings
                            </Button>
                        </div>

                        {isEditing ? (
                            <ChangePasswordForm />
                        ) : (
                            <Card className="shadow-md border-border/50">
                                <CardHeader>
                                    <div className="flex items-center justify-between">
                                        <div className="space-y-1">
                                            <CardTitle className="text-xl font-bold">Professional Profile</CardTitle>
                                            <CardDescription>This information is visible to patients and other practitioners.</CardDescription>
                                        </div>
                                    </div>
                                </CardHeader>
                                <CardContent className="space-y-6">
                                    <div className="space-y-8 animate-in fade-in duration-500">
                                        <div className="flex flex-col md:flex-row items-center gap-6 p-6 bg-muted/20 rounded-xl border border-border/50">
                                            <div className="h-24 w-24 rounded-full bg-primary/10 flex items-center justify-center border-4 border-background shadow-xl shrink-0">
                                                <User className="h-10 w-10 text-primary" />
                                            </div>
                                            <div className="text-center md:text-left space-y-1">
                                                <h2 className="text-2xl font-bold text-foreground">Dr. {formData.firstName} {formData.lastName}</h2>
                                                <p className="text-lg text-primary font-medium">{formData.specialization || "General Practitioner"}</p>
                                                <div className="flex items-center justify-center md:justify-start gap-2 pt-1">
                                                    <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground border px-2 py-0.5 rounded-full bg-background">License: {formData.licenseNo || "N/A"}</span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="space-y-3">
                                            <h3 className="text-sm font-bold uppercase text-muted-foreground tracking-widest pl-1">About Me</h3>
                                            <div className="p-6 rounded-xl border border-border/50 bg-card text-card-foreground shadow-sm leading-relaxed">
                                                {formData.bio ? (
                                                    <p className="whitespace-pre-wrap">{formData.bio}</p>
                                                ) : (
                                                    <p className="text-muted-foreground italic">No biography added yet.</p>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}
