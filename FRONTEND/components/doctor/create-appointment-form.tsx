"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { CheckCircle, Loader2 } from "lucide-react"
import api from "@/lib/api"
import { toast } from "sonner"

interface Patient {
  id: number
  name: string
  upi: string
}

export function CreateAppointmentForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const preselectedPatient = searchParams.get("patient") || ""

  const [isLoading, setIsLoading] = useState(false)
  const [isFetchingPatients, setIsFetchingPatients] = useState(true)
  const [success, setSuccess] = useState(false)
  const [patients, setPatients] = useState<Patient[]>([])
  const [formData, setFormData] = useState({
    patientId: preselectedPatient,
    date: "",
    time: "",
    duration: "30",
    reason: "",
    notes: "",
  })

  useEffect(() => {
    async function fetchPatients() {
      try {
        const res = await api.get("my-patients")
        if (res.data.success) {
          setPatients(res.data.patients)
        }
      } catch (error: any) {
        console.error("Error fetching patients:", error)
        const errorMsg = error.response?.data?.message || error.message
        toast.error(`Failed to load patients list: ${errorMsg}`)
      } finally {
        setIsFetchingPatients(false)
      }
    }
    fetchPatients()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      // Combine date and time for backend
      const dateTime = new Date(`${formData.date}T${formData.time}`).toISOString()

      const payload = {
        patientId: formData.patientId,
        dateTime: dateTime,
        duration: parseInt(formData.duration),
        reason: formData.reason,
        notes: formData.notes
      }

      const res = await api.post("appointment", payload)

      if (res.data) {
        setSuccess(true)
        toast.success("Appointment scheduled successfully")
        setTimeout(() => {
          router.push("/doctor/appointments")
        }, 2000)
      }
    } catch (error: any) {
      console.error("Failed to schedule appointment:", error)
      toast.error(error.response?.data?.message || "Failed to schedule appointment")
    } finally {
      setIsLoading(false)
    }
  }

  const updateField = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  if (success) {
    return (
      <Card>
        <CardContent className="pt-6">
          <Alert className="border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-950">
            <CheckCircle className="h-5 w-5 text-green-600" />
            <AlertDescription className="text-green-800 dark:text-green-200">
              <span className="font-semibold">Appointment scheduled successfully!</span>
              <br />
              The patient will be notified. Redirecting...
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Schedule Appointment</CardTitle>
        <CardDescription>Create a new appointment with a patient</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="patientId">Patient *</Label>
              <Select value={formData.patientId} onValueChange={(value) => updateField("patientId", value)}>
                <SelectTrigger>
                  <SelectValue placeholder={isFetchingPatients ? "Loading patients..." : "Select a patient"} />
                </SelectTrigger>
                <SelectContent>
                  {patients.length > 0 ? (
                    patients.map((patient) => (
                      <SelectItem key={patient.id} value={patient.id.toString()}>
                        {patient.name} ({patient.upi})
                      </SelectItem>
                    ))
                  ) : (
                    <SelectItem value="none" disabled>
                      {isFetchingPatients ? "Loading..." : "No assigned patients found"}
                    </SelectItem>
                  )}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="date">Date *</Label>
              <Input
                id="date"
                type="date"
                value={formData.date}
                onChange={(e) => updateField("date", e.target.value)}
                min={new Date().toISOString().split("T")[0]}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="time">Time *</Label>
              <Input
                id="time"
                type="time"
                value={formData.time}
                onChange={(e) => updateField("time", e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="duration">Duration *</Label>
              <Select value={formData.duration} onValueChange={(value) => updateField("duration", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select duration" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="15">15 minutes</SelectItem>
                  <SelectItem value="30">30 minutes</SelectItem>
                  <SelectItem value="45">45 minutes</SelectItem>
                  <SelectItem value="60">1 hour</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="reason">Reason for Visit *</Label>
              <Input
                id="reason"
                value={formData.reason}
                onChange={(e) => updateField("reason", e.target.value)}
                placeholder="e.g., Follow-up, Consultation"
                required
              />
            </div>

            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="notes">Additional Notes</Label>
              <Textarea
                id="notes"
                value={formData.notes}
                onChange={(e) => updateField("notes", e.target.value)}
                placeholder="Any special instructions or notes"
                rows={3}
              />
            </div>
          </div>

          <div className="flex gap-4">
            <Button type="submit" className="flex-1" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Scheduling...
                </>
              ) : (
                "Schedule Appointment"
              )}
            </Button>
            <Button type="button" variant="outline" onClick={() => router.back()}>
              Cancel
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
