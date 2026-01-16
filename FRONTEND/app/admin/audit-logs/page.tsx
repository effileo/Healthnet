"use client"

import { useState, useEffect } from "react"
import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
    UserPlus,
    FileText,
    UserCog,
    Activity,
    ShieldAlert,
    Eye,
    Loader2,
    Clock,
    Globe
} from "lucide-react"
import api from "@/lib/api"

const actionIcons: Record<string, any> = {
    VIEWED_PATIENT_RECORD: { icon: Eye, color: "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400" },
    UPLOADED_LAB_RESULT: { icon: FileText, color: "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400" },
    USER_REGISTRATION: { icon: UserPlus, color: "bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400" },
    EMERGENCY_ACCESS: { icon: Activity, color: "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400" },
    USER_ASSIGNMENT: { icon: UserCog, color: "bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400" },
}

interface AuditLog {
    id: string
    userName: string
    action: string
    details: string
    timestamp: string
    ipAddress: string
}

export default function AuditLogsPage() {
    const [logs, setLogs] = useState<AuditLog[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchLogs = async () => {
            try {
                const response = await api.get("/admin/audit-logs")
                setLogs(response.data)
            } catch (error) {
                console.error("Failed to fetch logs", error)
            } finally {
                setLoading(false)
            }
        }
        fetchLogs()
    }, [])

    return (
        <div className="flex flex-col">
            <DashboardHeader title="System Audit Logs" subtitle="Chronological history of all system activities" />

            <div className="p-6 max-w-[1200px] mx-auto w-full">
                <Card className="shadow-md border-border/50">
                    <CardHeader>
                        <CardTitle>Security & Activity Audit</CardTitle>
                        <CardDescription>Traceability for compliance and monitoring</CardDescription>
                    </CardHeader>
                    <CardContent>
                        {loading ? (
                            <div className="flex justify-center py-12">
                                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                            </div>
                        ) : logs.length === 0 ? (
                            <div className="text-center py-12 text-muted-foreground">
                                No system activities recorded yet.
                            </div>
                        ) : (
                            <div className="relative space-y-0">
                                {logs.map((log, index) => {
                                    const config = actionIcons[log.action] || { icon: Activity, color: "bg-gray-100 text-gray-600" }
                                    const Icon = config.icon

                                    return (
                                        <div key={log.id} className="group relative flex items-start gap-6 pb-8 last:pb-0">
                                            {/* Vertical line connector */}
                                            {index !== logs.length - 1 && (
                                                <div className="absolute left-6 top-10 h-full w-[2px] bg-muted group-hover:bg-primary/20 transition-colors" />
                                            )}

                                            <div className={`relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${config.color} shadow-sm border border-white/20`}>
                                                <Icon className="h-6 w-6" />
                                            </div>

                                            <div className="flex-1 space-y-2 pt-1">
                                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                                                    <div className="flex items-center gap-2">
                                                        <span className="font-bold text-base">{log.userName}</span>
                                                        <Badge variant="secondary" className="text-[10px] font-bold">
                                                            {log.action.replace(/_/g, " ")}
                                                        </Badge>
                                                    </div>
                                                    <div className="flex items-center gap-4 text-xs text-muted-foreground font-medium">
                                                        <div className="flex items-center gap-1.5">
                                                            <Clock className="h-3.5 w-3.5" />
                                                            {(() => {
                                                                const d = new Date(log.timestamp);
                                                                return isNaN(d.getTime()) ? "Recent" : d.toLocaleString();
                                                            })()}
                                                        </div>
                                                        <div className="flex items-center gap-1.5 bg-muted px-2 py-0.5 rounded-full">
                                                            <Globe className="h-3 w-3" />
                                                            {log.ipAddress}
                                                        </div>
                                                    </div>
                                                </div>
                                                <p className="text-sm text-foreground/80 bg-muted/30 p-3 rounded-lg border border-border/50 leading-relaxed">
                                                    {log.details}
                                                </p>
                                            </div>
                                        </div>
                                    )
                                })}
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
