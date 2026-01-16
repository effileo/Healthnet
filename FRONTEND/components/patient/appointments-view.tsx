"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, User } from "lucide-react"

import { Appointment } from "@/lib/types"

interface AppointmentsViewProps {
  appointments: Appointment[]
}

const statusColors: Record<string, string> = {
  upcoming: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  completed: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
  cancelled: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300",
  rescheduled: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300",
}

export function AppointmentsView({ appointments }: AppointmentsViewProps) {
  // Case-insensitive filtering for statuses
  const upcomingAppointments = appointments.filter((a) => a.status?.toUpperCase() === "SCHEDULED")
  const pastAppointments = appointments.filter((a) => a.status?.toUpperCase() === "COMPLETED" || a.status?.toUpperCase() === "CANCELED")

  const formatDateBox = (dateStr: string | Date) => {
    const d = new Date(dateStr)
    if (isNaN(d.getTime())) return { day: "??", month: "???" }
    return {
      day: d.getDate(),
      month: d.toLocaleString("default", { month: "short" }).toUpperCase()
    }
  }

  const formatTime = (dateStr: string | Date) => {
    const d = new Date(dateStr)
    if (isNaN(d.getTime())) return "Invalid Time"
    return d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
  }

  return (
    <div className="space-y-6">
      {/* Upcoming Appointments */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            My Appointments
          </CardTitle>
          <CardDescription>Your scheduled appointments</CardDescription>
        </CardHeader>
        <CardContent>
          {upcomingAppointments.length > 0 ? (
            <div className="space-y-4">
              {upcomingAppointments.map((appointment) => {
                const { day, month } = formatDateBox(appointment.startTime || (appointment as any).date)
                return (
                  <div key={appointment.id} className="rounded-lg border border-primary/30 bg-primary/5 p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4">
                        <div className="flex h-16 w-16 flex-col items-center justify-center rounded-lg bg-primary text-primary-foreground">
                          <span className="text-lg font-bold">{day}</span>
                          <span className="text-xs uppercase">{month}</span>
                        </div>
                        <div>
                          <h4 className="font-semibold">{appointment.reason || "General Checkup"}</h4>
                          <p className="text-sm text-muted-foreground">
                            <User className="mr-1 inline h-3 w-3" />
                            Dr. {appointment.doctor?.user ? `${appointment.doctor.user.firstName} ${appointment.doctor.user.lastName}` : "Assigned Doctor"}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            <Clock className="mr-1 inline h-3 w-3" />
                            {formatTime(appointment.startTime || (appointment as any).date)}
                          </p>
                        </div>
                      </div>
                      <div className="flex flex-col gap-2">
                        <Badge variant="secondary" className={statusColors[appointment.status.toLowerCase()] || "bg-gray-100 text-gray-800"}>
                          {appointment.status}
                        </Badge>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          ) : (
            <p className="text-center text-muted-foreground py-8">No upcoming appointments</p>
          )}
        </CardContent>
      </Card>

      {/* Past Appointments */}
      <Card>
        <CardHeader>
          <CardTitle>Past Appointments</CardTitle>
          <CardDescription>Your appointment history</CardDescription>
        </CardHeader>
        <CardContent>
          {pastAppointments.length > 0 ? (
            <div className="space-y-4">
              {pastAppointments.map((appointment) => {
                const { day, month } = formatDateBox(appointment.startTime || (appointment as any).date)
                return (
                  <div key={appointment.id} className="flex items-center justify-between rounded-lg border p-4">
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 flex-col items-center justify-center rounded-lg bg-muted">
                        <span className="text-sm font-medium">{day}</span>
                        <span className="text-[10px] text-muted-foreground uppercase">{month}</span>
                      </div>
                      <div>
                        <h4 className="font-medium">{appointment.reason || "Past Appointment"}</h4>
                        <p className="text-sm text-muted-foreground">
                          {formatTime(appointment.startTime || (appointment as any).date)}
                        </p>
                      </div>
                    </div>
                    <Badge variant="secondary" className={statusColors[appointment.status.toLowerCase()] || "bg-gray-100 text-gray-800"}>
                      {appointment.status}
                    </Badge>
                  </div>
                )
              })}
            </div>
          ) : (
            <p className="text-center text-muted-foreground py-4">No past appointments</p>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
