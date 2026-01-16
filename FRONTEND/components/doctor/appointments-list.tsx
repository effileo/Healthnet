"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Clock, User, Plus, CheckCircle, XCircle, Loader2 } from "lucide-react"
import Link from "next/link"
import api from "@/lib/api"
import { toast } from "sonner"

interface Appointment {
  id: string
  patientId: string
  patientName: string
  patientUpi: string
  date: string
  time: string
  duration: number
  reason: string
  status: "scheduled" | "completed" | "canceled"
}

const mockAppointments: Appointment[] = [
  {
    id: "1",
    patientId: "1",
    patientName: "Abebe Kebede",
    patientUpi: "UPI-2024-0001",
    date: "2024-12-28",
    time: "09:00",
    duration: 30,
    reason: "Follow-up consultation",
    status: "scheduled",
  },
  {
    id: "2",
    patientId: "2",
    patientName: "Sara Ahmed",
    patientUpi: "UPI-2024-0012",
    date: "2024-12-28",
    time: "10:00",
    duration: 45,
    reason: "Lab results review",
    status: "scheduled",
  },
  {
    id: "3",
    patientId: "3",
    patientName: "Fatuma Hassan",
    patientUpi: "UPI-2024-0034",
    date: "2024-12-29",
    time: "14:00",
    duration: 30,
    reason: "General checkup",
    status: "scheduled",
  },
  {
    id: "4",
    patientId: "4",
    patientName: "Tadesse Gemechu",
    patientUpi: "UPI-2024-0023",
    date: "2024-12-20",
    time: "10:30",
    duration: 30,
    reason: "Respiratory infection",
    status: "completed",
  },
  {
    id: "5",
    patientId: "5",
    patientName: "Bekele Tadesse",
    patientUpi: "UPI-2024-0045",
    date: "2024-12-18",
    time: "15:00",
    duration: 30,
    reason: "Diabetes management",
    status: "completed",
  },
  {
    id: "6",
    patientId: "6",
    patientName: "Marta Yohannes",
    patientUpi: "UPI-2024-0056",
    date: "2024-12-15",
    time: "11:00",
    duration: 30,
    reason: "Initial consultation",
    status: "canceled",
  },
]

const statusColors: Record<string, string> = {
  scheduled: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  completed: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
  canceled: "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300",
}

const statusMap: Record<string, "scheduled" | "completed" | "canceled"> = {
  "SCHEDULED": "scheduled",
  "COMPLETED": "completed",
  "CANCELLED": "canceled",
  "scheduled": "scheduled",
  "completed": "completed",
  "canceled": "canceled"
}

export function AppointmentsList() {
  const [selectedTab, setSelectedTab] = useState("upcoming")
  const [appointments, setAppointments] = useState<Appointment[]>([])
  const [isLoading, setIsLoading] = useState(true)

  const fetchAppointments = async () => {
    try {
      const { data } = await api.get('myAppointment')
      if (data.success && data.data) {
        const transformed: Appointment[] = data.data.map((a: any) => {
          const start = new Date(a.startTime)
          const end = new Date(a.endTime)
          const duration = Math.round((end.getTime() - start.getTime()) / 60000)

          return {
            id: a.id.toString(),
            patientId: a.patientId || a.patient?.id?.toString() || "",
            patientName: a.patient?.user ? `${a.patient.user.firstName} ${a.patient.user.lastName}` : "Unknown Patient",
            patientUpi: a.patient?.upi || "N/A",
            date: a.startTime.split('T')[0],
            time: start.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            duration: duration,
            reason: a.reason,
            status: statusMap[a.status] || "scheduled"
          }
        })
        setAppointments(transformed)
      }
    } catch (err) {
      console.error("Failed to fetch appointments", err)
      toast.error("Could not load appointments list")
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchAppointments()
  }, [])

  const handleStatusUpdate = async (id: string, newStatus: string) => {
    try {
      await api.patch(`appointment/status/${id}`, { status: newStatus })
      toast.success(`Appointment marked as ${newStatus.toLowerCase()}`)
      fetchAppointments()
    } catch (err: any) {
      console.error("Failed to update status", err)
      toast.error(err.response?.data?.message || "Failed to update status")
    }
  }

  const upcomingAppointments = appointments.filter((a) => a.status === "scheduled")
  const pastAppointments = appointments.filter((a) => a.status === "completed" || a.status === "canceled")

  const AppointmentCard = ({ appointment }: { appointment: Appointment }) => (
    <Link
      href={`/doctor/patients/${appointment.patientId}`}
      className="flex items-center justify-between rounded-lg border p-4 transition-all hover:bg-muted/50 hover:border-primary/30 hover:shadow-sm"
    >
      <div className="flex items-center gap-4">
        <div className="flex h-12 w-12 flex-col items-center justify-center rounded-lg bg-primary/10 text-primary">
          <span className="text-xs font-medium">{appointment.date?.split("-")?.[2] || "??"}</span>
          <span className="text-[10px] uppercase">
            {new Date(appointment.date).toLocaleString("default", { month: "short" })}
          </span>
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h4 className="font-semibold">{appointment.patientName}</h4>
            <Badge variant="secondary" className={statusColors[appointment.status]}>
              {appointment.status}
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground">
            <Clock className="mr-1 inline h-3 w-3" />
            {appointment.time} ({appointment.duration} min) • {appointment.reason}
          </p>
          <p className="text-xs text-muted-foreground">
            <User className="mr-1 inline h-3 w-3" />
            {appointment.patientUpi}
          </p>
        </div>
      </div>
      <div className="flex gap-2">
        {appointment.status === "scheduled" && (
          <>
            <Button
              variant="outline"
              size="sm"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                handleStatusUpdate(appointment.id, "COMPLETED")
              }}
            >
              <CheckCircle className="mr-1 h-4 w-4" />
              Complete
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                handleStatusUpdate(appointment.id, "CANCELLED")
              }}
            >
              <XCircle className="mr-1 h-4 w-4" />
              Cancel
            </Button>
          </>
        )}
      </div>
    </Link>
  )

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Appointments</CardTitle>
          <CardDescription>Manage your patient appointments</CardDescription>
        </div>
        <Button asChild>
          <Link href="/doctor/appointments/new">
            <Plus className="mr-2 h-4 w-4" />
            New Appointment
          </Link>
        </Button>
      </CardHeader>
      <CardContent>
        <Tabs value={selectedTab} onValueChange={setSelectedTab}>
          <TabsList className="mb-4">
            <TabsTrigger value="upcoming">Upcoming ({upcomingAppointments.length})</TabsTrigger>
            <TabsTrigger value="past">Past ({pastAppointments.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="upcoming" className="space-y-4">
            {isLoading ? (
              <div className="flex flex-col items-center justify-center py-12 text-muted-foreground bg-muted/20 rounded-xl border border-dashed">
                <Loader2 className="h-8 w-8 animate-spin mb-4" />
                <p>Loading appointments...</p>
              </div>
            ) : upcomingAppointments.length > 0 ? (
              upcomingAppointments.map((appointment) => (
                <AppointmentCard key={appointment.id} appointment={appointment} />
              ))
            ) : (
              <p className="text-center text-muted-foreground py-8">No upcoming appointments</p>
            )}
          </TabsContent>

          <TabsContent value="past" className="space-y-4">
            {isLoading ? (
              <div className="flex flex-col items-center justify-center py-12 text-muted-foreground bg-muted/20 rounded-xl border border-dashed">
                <Loader2 className="h-8 w-8 animate-spin mb-4" />
                <p>Loading appointments...</p>
              </div>
            ) : pastAppointments.length > 0 ? (
              pastAppointments.map((appointment) => (
                <AppointmentCard key={appointment.id} appointment={appointment} />
              ))
            ) : (
              <p className="text-center text-muted-foreground py-8">No past appointments</p>
            )}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
