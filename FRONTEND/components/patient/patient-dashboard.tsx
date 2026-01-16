"use client"

import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { StatsCard } from "@/components/dashboard/stats-card"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
    FileText,
    Calendar,
    FlaskConical,
    QrCode,
    Clock,
    AlertTriangle,
    User,
    ArrowRight,
    Droplets,
    Zap,
    ShieldCheck
} from "lucide-react"
import Link from "next/link"
import {
    PatientUser,
    Appointment,
    LabResult,
    Diagnosis,
    EmergencyInfo
} from "@/lib/types"

interface PatientDashboardProps {
    patient: PatientUser
    appointments: Appointment[]
    labResults: LabResult[]
    diagnoses: Diagnosis[]
    emergencyInfo: EmergencyInfo | null
}

export function PatientDashboard({
    patient,
    appointments,
    labResults,
    diagnoses,
    emergencyInfo
}: PatientDashboardProps) {

    // Find next scheduled appointment
    const nextAppointment = appointments
        .filter(app => app.status?.toUpperCase() === "SCHEDULED")
        .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())[0];

    // Sort by date descending
    const latestLab = [...labResults].sort((a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )[0]

    return (
        <div className="flex flex-col min-h-screen bg-muted/10">
            <DashboardHeader
                title={`Welcome, ${patient.firstName}`}
                subtitle="Your health overview and national medical records at a glance."
            />

            <div className="p-6 space-y-8 max-w-[1600px] mx-auto w-full">
                {/* Quick Stats */}
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <StatsCard title="Health History" value={diagnoses.length.toString()} iconName="file-text" description="Total diagnoses" />
                    <StatsCard title="Lab Results" value={labResults.length.toString()} iconName="flask-conical" description="Total tests" />
                    <StatsCard title="Appointments" value={appointments.filter(a => a.status?.toUpperCase() === "SCHEDULED").length.toString()} iconName="calendar" description="Scheduled" />
                    <StatsCard title="Current Meds" value={emergencyInfo?.currentMedications.length.toString() || "0"} iconName="activity" description="Active prescriptions" />
                </div>


                <div className="grid gap-6 lg:grid-cols-3">
                    {/* Next Appointment & Latest Lab */}
                    <div className="lg:col-span-2 space-y-6">
                        <div className="grid gap-6 md:grid-cols-2">
                            {/* Next Appointment Card */}
                            <Card className="shadow-md border-border/50 overflow-hidden">
                                <CardHeader className="bg-primary/5 pb-4">
                                    <CardTitle className="text-lg flex items-center gap-2">
                                        <Calendar className="h-5 w-5 text-primary" />
                                        Upcoming Visit
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="pt-6">
                                    {nextAppointment ? (
                                        <div className="space-y-4">
                                            <div className="flex items-start gap-4">
                                                <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-lg">
                                                    <span className="text-xl font-bold">{new Date(nextAppointment.startTime || nextAppointment.date).getDate()}</span>
                                                    <span className="text-[10px] uppercase font-bold">{new Date(nextAppointment.startTime || nextAppointment.date).toLocaleString('default', { month: 'short' })}</span>
                                                </div>
                                                <div className="space-y-1">
                                                    <h4 className="font-bold text-foreground leading-tight">{nextAppointment.reason}</h4>
                                                    <div className="flex flex-col gap-1 text-sm text-muted-foreground">
                                                        <span className="flex items-center gap-1.5"><User className="h-3.5 w-3.5" /> Dr. {nextAppointment.doctor?.user?.firstName || "Doctor"} {nextAppointment.doctor?.user?.lastName || ""}</span>
                                                        <span className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" /> {new Date(nextAppointment.startTime || nextAppointment.date).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}</span>
                                                    </div>
                                                </div>
                                            </div>
                                            <Button variant="outline" className="w-full mt-2 group" asChild>
                                                <Link href="/patient/appointments">
                                                    Manage Schedule <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                                                </Link>
                                            </Button>
                                        </div>
                                    ) : (
                                        <div className="py-6 text-center text-muted-foreground italic">No upcoming appointments.</div>
                                    )}
                                </CardContent>
                            </Card>

                            {/* Latest Lab Card */}
                            <Card className="shadow-md border-border/50 overflow-hidden">
                                <CardHeader className="bg-accent/5 pb-4">
                                    <CardTitle className="text-lg flex items-center gap-2">
                                        <FlaskConical className="h-5 w-5 text-accent" />
                                        Recent Lab Result
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="pt-6">
                                    {latestLab ? (
                                        <div className="space-y-4">
                                            <div className="rounded-xl border border-border/50 p-4 bg-muted/10">
                                                <div className="flex items-start justify-between">
                                                    <div className="space-y-1">
                                                        <h4 className="font-bold text-foreground">{latestLab.resultType}</h4>
                                                        <p className="text-xs text-muted-foreground font-medium">{new Date(latestLab.createdAt).toLocaleDateString()}</p>
                                                    </div>
                                                    <Badge
                                                        variant={latestLab.status === "normal" ? "secondary" : "destructive"}
                                                        className="px-2.5 py-0.5 uppercase tracking-tighter text-[10px]"
                                                    >
                                                        {latestLab.status}
                                                    </Badge>
                                                </div>
                                                <p className="mt-3 text-sm font-semibold text-primary">View Report</p>
                                            </div>
                                            <Button variant="outline" className="w-full group" asChild>
                                                <Link href="/patient/lab-results">
                                                    All Results <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                                                </Link>
                                            </Button>
                                        </div>
                                    ) : (
                                        <div className="py-6 text-center text-muted-foreground italic">No lab results found.</div>
                                    )}
                                </CardContent>
                            </Card>
                        </div>

                    </div>

                    {/* Care Team Card */}
                    <div className="grid gap-6">
                        <Card className="shadow-md border-border/50 overflow-hidden">
                            <CardHeader className="bg-primary/5 pb-4">
                                <CardTitle className="text-lg flex items-center gap-2">
                                    <User className="h-5 w-5 text-primary" />
                                    My Care Team
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="pt-6">
                                {patient.assignments && patient.assignments.length > 0 ? (
                                    <div className="space-y-6">
                                        {patient.assignments.map((assignment) => (
                                            <div key={assignment.id} className="flex flex-col md:flex-row gap-4 items-start md:items-center p-4 rounded-xl bg-muted/20 border border-border/50">
                                                <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center border-2 border-primary/20 shrink-0">
                                                    <User className="h-8 w-8 text-primary" />
                                                </div>
                                                <div className="space-y-2 flex-1">
                                                    <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-1">
                                                        <h4 className="font-bold text-lg text-foreground">Dr. {assignment.doctor.user.firstName} {assignment.doctor.user.lastName}</h4>
                                                        <Badge variant="secondary" className="w-fit">{assignment.doctor.specialization || "General Practitioner"}</Badge>
                                                    </div>
                                                    {assignment.doctor.bio && (
                                                        <p className="text-sm text-muted-foreground italic leading-relaxed">
                                                            "{assignment.doctor.bio}"
                                                        </p>
                                                    )}
                                                    {!assignment.doctor.bio && (
                                                        <p className="text-sm text-muted-foreground">No biography available.</p>
                                                    )}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="py-6 text-center text-muted-foreground italic">No assigned doctors.</div>
                                )}
                            </CardContent>
                        </Card>
                    </div>

                </div>

                {/* Quick Actions Grid */}
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mt-8">
                    <Button variant="outline" className="h-auto py-8 flex-col gap-4 transition-all hover:bg-primary/5 hover:border-primary/30 shadow-sm border-border/50" asChild>
                        <Link href="/patient/records">
                            <div className="rounded-full bg-blue-100 p-3 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400 shadow-sm"><FileText className="h-7 w-7" /></div>
                            <span className="font-bold text-base">Medical Records</span>
                        </Link>
                    </Button>
                    <Button variant="outline" className="h-auto py-8 flex-col gap-4 transition-all hover:bg-primary/5 hover:border-primary/30 shadow-sm border-border/50" asChild>
                        <Link href="/patient/lab-results">
                            <div className="rounded-full bg-emerald-100 p-3 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400 shadow-sm"><FlaskConical className="h-7 w-7" /></div>
                            <span className="font-bold text-base">Lab Results</span>
                        </Link>
                    </Button>
                    <Button variant="outline" className="h-auto py-8 flex-col gap-4 transition-all hover:bg-primary/5 hover:border-primary/30 shadow-sm border-border/50" asChild>
                        <Link href="/patient/appointments">
                            <div className="rounded-full bg-purple-100 p-3 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400 shadow-sm"><Calendar className="h-7 w-7" /></div>
                            <span className="font-bold text-base">Booking & Visits</span>
                        </Link>
                    </Button>
                    <Button variant="outline" className="h-auto py-8 flex-col gap-4 transition-all hover:bg-primary/5 hover:border-primary/30 shadow-sm border-border/50" asChild>
                        <Link href="/patient/qr-code">
                            <div className="rounded-full bg-amber-100 p-3 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400 shadow-sm"><QrCode className="h-7 w-7" /></div>
                            <span className="font-bold text-base">My SafePass QR</span>
                        </Link>
                    </Button>
                </div>
            </div>
        </div>
    )
}
