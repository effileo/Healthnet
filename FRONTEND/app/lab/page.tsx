"use client"

import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { StatsCard } from "@/components/dashboard/stats-card"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  FileText,
  Clock,
  AlertTriangle,
  Upload,
  FlaskConical,
  ClipboardList,
  CheckCircle2,
  Building,
  ArrowUpRight,
  Filter
} from "lucide-react"
import Link from "next/link"
import { mockLabResults, mockPatients, mockFacilities, mockLabTechnicians } from "@/lib/mock-data/data"

export default function LabDashboard() {
  const labTech = mockLabTechnicians[0]
  const facility = mockFacilities.find(f => f.id === labTech.facilityId)

  const pendingTests = mockLabResults.filter(lab => lab.status === "pending")
  const recentUploads = mockLabResults.filter(lab => lab.status !== "pending").slice(0, 5)
  const urgentCount = pendingTests.filter(lab => lab.priority === "stat" || lab.priority === "urgent").length

  return (
    <div className="flex flex-col min-h-screen bg-muted/10">
      <DashboardHeader
        title="Diagnostic Control"
        subtitle={`Welcome, ${labTech.firstName}. Active session at ${facility?.name || "Healthcare Facility"}.`}
      />

      <div className="p-6 space-y-8 max-w-[1600px] mx-auto w-full">
        {/* Top Meta Info */}
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-muted-foreground bg-muted/50 px-4 py-2 rounded-full w-fit border border-border/50">
          <Building className="h-3.5 w-3.5" />
          <span>{facility?.region}, {facility?.city} • Certification: {labTech.certificationNumber}</span>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <StatsCard title="Pending Queue" value={pendingTests.length.toString()} iconName="clipboard-list" description="Awaiting processing" />
          <StatsCard title="Uploaded Today" value="8" iconName="upload" description="Validated results" />
          <StatsCard title="Urgent Action" value={urgentCount.toString()} iconName="alert-triangle" description="STAT & High priority" />
          <StatsCard
            title="SLA Compliance"
            value="98.4%"
            iconName="check-circle"
            description="Turnaround time"
          />
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Urgent Pending Tests */}
          <Card className="lg:col-span-2 shadow-md border-border/50">
            <CardHeader className="flex flex-row items-center justify-between">
              <div className="space-y-1.5">
                <CardTitle className="text-xl font-bold">Priority Lab Queue</CardTitle>
                <CardDescription>Incoming request that requires immediate validation</CardDescription>
              </div>
              <Button variant="outline" size="sm" className="gap-2">
                <Filter className="h-4 w-4" /> Filter
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {pendingTests.length > 0 ? (
                  pendingTests.map((test) => {
                    const patient = mockPatients.find(p => p.id === test.patientId)
                    return (
                      <div key={test.id} className="group flex items-center justify-between rounded-xl border border-border/50 p-4 transition-all hover:bg-muted/30">
                        <div className="flex items-center gap-4">
                          <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${test.priority === "stat" ? "bg-red-100 text-red-600" : "bg-amber-100 text-amber-600"
                            } transition-all group-hover:scale-105`}>
                            <FlaskConical className="h-6 w-6" />
                          </div>
                          <div>
                            <p className="font-bold text-foreground">{test.testType}</p>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <span className="font-medium">{patient ? `${patient.firstName} ${patient.lastName}` : "Unknown"}</span>
                              <span>•</span>
                              <span>{new Date(test.orderedDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <Badge
                            className={`uppercase font-black text-[10px] tracking-tighter px-2 py-0.5 ${test.priority === "stat" ? "bg-red-600 text-white" : "bg-amber-500 text-white"
                              }`}
                          >
                            {test.priority}
                          </Badge>
                          <Button size="sm" variant="default" className="font-bold h-8 px-4" asChild>
                            <Link href="/lab/upload">Process</Link>
                          </Button>
                        </div>
                      </div>
                    )
                  })
                ) : (
                  <div className="py-12 text-center text-muted-foreground italic bg-muted/10 rounded-xl border border-dashed">
                    No urgent pending tests in queue.
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Recent Lab Activity */}
          <Card className="shadow-md border-border/50">
            <CardHeader className="pb-3">
              <CardTitle className="text-xl font-bold flex items-center gap-2">
                <Clock className="h-5 w-5 text-primary" />
                Recent History
              </CardTitle>
              <CardDescription>Latest validated entries</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                {recentUploads.map((upload) => {
                  const patient = mockPatients.find(p => p.id === upload.patientId)
                  return (
                    <div key={upload.id} className="group flex items-center gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors group-hover:bg-primary/20">
                        <FileText className="h-5 w-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold text-foreground truncate">{upload.testType}</p>
                        <p className="text-xs text-muted-foreground truncate">{patient ? `${patient.firstName} ${patient.lastName}` : "Unknown"}</p>
                      </div>
                      <Badge
                        variant={upload.status === "normal" ? "secondary" : "destructive"}
                        className="text-[9px] font-black uppercase tracking-tight h-fit"
                      >
                        {upload.status}
                      </Badge>
                    </div>
                  )
                })}
              </div>
              <Button variant="ghost" className="w-full text-primary hover:bg-primary/5 font-bold" asChild>
                <Link href="/lab/history">
                  Full Archive <ArrowUpRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions Container */}
        <section className="space-y-4">
          <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground/60 ml-1">Technician Utilities</h3>
          <div className="grid gap-4 sm:grid-cols-3">
            <Button variant="outline" className="h-auto py-8 flex-col gap-4 border-border/50 bg-card/40 backdrop-blur-sm transition-all hover:border-primary/40 hover:bg-primary/5 hover:scale-[1.02] shadow-sm" asChild>
              <Link href="/lab/upload">
                <div className="rounded-2xl bg-primary/10 p-4 text-primary group-hover:scale-110 transition-transform"><Upload className="h-7 w-7" /></div>
                <div className="text-center">
                  <span className="block font-black text-sm uppercase tracking-wider">New Upload</span>
                  <span className="text-[10px] text-muted-foreground font-bold">Secure Data Injection</span>
                </div>
              </Link>
            </Button>

            <Button variant="outline" className="h-auto py-8 flex-col gap-4 border-border/50 bg-card/40 backdrop-blur-sm transition-all hover:border-primary/40 hover:bg-primary/5 hover:scale-[1.02] shadow-sm" asChild>
              <Link href="/lab/pending">
                <div className="rounded-2xl bg-sky-100 p-4 text-sky-600 dark:bg-sky-900/30 dark:text-sky-400"><ClipboardList className="h-7 w-7" /></div>
                <div className="text-center">
                  <span className="block font-black text-sm uppercase tracking-wider">Queue Manager</span>
                  <span className="text-[10px] text-muted-foreground font-bold">Workload Distribution</span>
                </div>
              </Link>
            </Button>

            <Button variant="outline" className="h-auto py-8 flex-col gap-4 border-border/50 bg-card/40 backdrop-blur-sm transition-all hover:border-primary/40 hover:bg-primary/5 hover:scale-[1.02] shadow-sm" asChild>
              <Link href="/lab/history">
                <div className="rounded-2xl bg-purple-100 p-4 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400"><CheckCircle2 className="h-7 w-7" /></div>
                <div className="text-center">
                  <span className="block font-black text-sm uppercase tracking-wider">Audit Log</span>
                  <span className="text-[10px] text-muted-foreground font-bold">Historical Integrity</span>
                </div>
              </Link>
            </Button>
          </div>
        </section>
      </div>
    </div>
  )
}
