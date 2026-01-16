
import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { StatsCard } from "@/components/dashboard/stats-card"
import { RecentActivity } from "@/components/admin/recent-activity"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Activity, Users, Stethoscope, FlaskConical, Building, UserPlus, QrCode, TrendingUp } from "lucide-react"
import { getSystemStats } from "@/lib/actions/admin"

export default async function AdminDashboard() {
  const stats = await getSystemStats()

  return (
    <div className="flex flex-col min-h-screen bg-muted/10">
      <DashboardHeader
        title="System Administration"
        subtitle="National healthcare ecosystem overview and performance monitoring"
      />

      <div className="p-6 space-y-8 max-w-[1600px] mx-auto w-full">
        {/* Main Stats Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <StatsCard
            title="Total Patients"
            value={stats.totalPatients.toLocaleString()}
            iconName="users"
            trend={stats.trends.patients}
            description="registered nationwide"
          />
          <StatsCard
            title="Active Doctors"
            value={stats.activeDoctors.toLocaleString()}
            iconName="stethoscope"
            trend={stats.trends.doctors}
            description="verified practitioners"
          />
          <StatsCard
            title="Health Facilities"
            value={stats.facilities.toLocaleString()}
            iconName="building"
            description="connected to the grid"
          />
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Daily Performance Section */}
          <Card className="lg:col-span-2 shadow-md border-border/50">
            <CardHeader className="flex flex-row items-center justify-between">
              <div className="space-y-1.5">
                <CardTitle className="text-xl font-bold">System Performance</CardTitle>
                <CardDescription>Activity trends across the last 24 hours</CardDescription>
              </div>
              <div className={`flex items-center gap-2 text-sm font-medium ${stats.growthTrend >= 0 ? "text-success bg-success/10" : "text-destructive bg-destructive/10"} px-3 py-1 rounded-full`}>
                <TrendingUp className={`h-4 w-4 ${stats.growthTrend < 0 ? "rotate-180" : ""}`} />
                <span>{stats.growthTrend >= 0 ? "+" : ""}{stats.growthTrend}% growth</span>
              </div>
            </CardHeader>
            <CardContent>
              {/* Chart Implementation based on performanceTrends */}
              <div className="h-[300px] w-full bg-muted/30 rounded-xl relative flex items-end justify-between px-6 pb-4 group">
                <div className="absolute inset-0 overflow-hidden rounded-xl pointer-events-none">
                  <div className="absolute inset-0 flex items-center justify-center opacity-20">
                    <Activity className="h-32 w-32 text-primary" />
                  </div>
                </div>

                {/* Real data-driven bars - Now with 24 individual hours */}
                {(stats.performanceTrends || Array.from({ length: 24 }).fill(10)).map((count: number, i: number) => {
                  const maxVal = Math.max(...(stats.performanceTrends || [40]), 1);
                  const normalizedHeight = Math.max((count / maxVal) * 90, 5);

                  return (
                    <div
                      key={i}
                      className="flex-1 max-w-[3%] bg-primary/20 hover:bg-primary/40 transition-all rounded-t-sm relative group/bar z-10"
                      style={{ height: `${normalizedHeight}%` }}
                    >
                      <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-popover text-popover-foreground text-[10px] px-2 py-1 rounded shadow-lg opacity-0 group-hover/bar:opacity-100 transition-opacity whitespace-nowrap z-20">
                        {count} users
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* X-Axis labels - Show every 2nd hour to avoid crowding */}
              <div className="flex justify-between px-6 mt-4">
                {Array.from({ length: 12 }).map((_, i) => {
                  const date = new Date()
                  // Adjust to show intervals: 22h ago, 20h ago ... Now
                  date.setHours(date.getHours() - (22 - (i * 2)))
                  const displayHours = date.getHours() % 12 || 12
                  const ampm = date.getHours() >= 12 ? 'PM' : 'AM'
                  return (
                    <div key={i} className="text-[10px] text-muted-foreground font-extrabold w-[8%] text-center uppercase tracking-tighter">
                      {displayHours}{ampm}
                    </div>
                  )
                })}
              </div>
              <div className="mt-8 grid grid-cols-3 gap-4">
                <div className="space-y-1 text-center border-r">
                  <p className="text-2xl font-bold">{stats.newRegistrationsToday}</p>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">New Patients</p>
                </div>
                <div className="space-y-1 text-center border-r">
                  <p className="text-2xl font-bold">{stats.activeSessions}</p>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Live Users</p>
                </div>
                <div className="space-y-1 text-center">
                  <p className="text-2xl font-bold">{stats.emergencyAccessesToday}</p>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">QR Scans</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Audit Logs */}
          <RecentActivity />
        </div>
      </div>
    </div>
  )
}
